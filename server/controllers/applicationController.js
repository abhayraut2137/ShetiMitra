const Application = require("../models/application");
const Job = require("../models/job");

// Labourer applies for a job
const applyForJob = async (req, res) => {
    try {
        if (req.user.role !== "labourer") {
            return res.status(403).json({
                message: "Only labourers can apply for jobs"
            });
        }
        if (req.user.availability === false) {
            return res.status(400).json({
                message: "You are currently unavailable and cannot apply for jobs"
            });
        }

        const job = await Job.findById(req.params.jobId);

        if (!job || job.status !== "open") {
            return res.status(404).json({
                message: "Job not found or closed"
            });
        }
        if (job.farmer.toString() === req.user._id.toString()) {
            return res.status(403).json({
                message: "Farmers cannot apply for their own jobs"
            });
        }
        // Prevent applying for multiple jobs on the same date
        const existingApplications = await Application.find({
            labourer: req.user._id,
            status: { $in: ["pending", "accepted"] }
        }).populate("job", "workDate");

        const getIndianDate = (date) => {
            return new Date(date).toLocaleDateString("en-CA", {
                timeZone: "Asia/Kolkata"
            });
        };

        const requestedDate = getIndianDate(job.workDate);

        const alreadyAppliedSameDay = existingApplications.some((application) => {
            if (!application.job) {
                return false;
            }

        const appliedDate = getIndianDate(application.job.workDate);

        return (
            appliedDate === requestedDate &&
            application.job._id.toString() !== job._id.toString()
            );
        });
        if (alreadyAppliedSameDay) {
            return res.status(400).json({
                message: "You have already applied for another job on this date"
            });
        }

        if (job.acceptedWorkers >= job.numberOfWorkers) {
            return res.status(400).json({
                message: "All worker positions are filled"
            });
        }

        const existingApplication = await Application.findOne({
            job: job._id,
            labourer: req.user._id
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job"
            });
        }

        const application = await Application.create({
            job: job._id,
            labourer: req.user._id
        });

        res.status(201).json({
            message: "Application submitted successfully",
            application
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Farmer views applications for their job
const getJobApplications = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        if (
            req.user.role !== "farmer" ||
            job.farmer.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You cannot view these applications"
            });
        }

        const applications = await Application.find({
            job: job._id
        }).populate("labourer", "name phone location");

        res.json(applications);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Farmer accepts or rejects an application
const updateApplicationStatus = async (req, res) => {
    try {
        if (req.user.role !== "farmer") {
            return res.status(403).json({
                message: "Only farmers can manage applications"
            });
        }

        const { status } = req.body;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        const application = await Application.findById(req.params.id)
            .populate("job");

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        const job = application.job;

        if (job.farmer.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot manage this application"
            });
        }

        if (application.status !== "pending") {
            return res.status(400).json({
                message: "This application has already been processed"
            });
        }

        if (status === "accepted") {
            if (job.status !== "open") {
                return res.status(400).json({
                    message: "This job is already closed"
                });
            }
            const updatedJob = await Job.findOneAndUpdate(
                {
                    _id: job._id,
                    status: "open",
                    $expr: {
                        $lt: ["$acceptedWorkers", "$numberOfWorkers"]
                    }
                },
                {
                    $inc: { acceptedWorkers: 1 }
                },
                { new: true }
            );

            if (!updatedJob) {
                return res.status(400).json({
                    message: "No worker positions available"
                });
            }

            if (updatedJob.acceptedWorkers >= updatedJob.numberOfWorkers) {
                updatedJob.status = "closed";
                await updatedJob.save();
            }
        }

        application.status = status;
        await application.save();

        res.json({
            message: `Application ${status} successfully`,
            application
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Labourer withdraws their application
const withdrawApplication = async (req, res) => {
    try {
        if (req.user.role !== "labourer") {
            return res.status(403).json({
                message: "Only labourers can withdraw applications"
            });
        }

        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        if (application.labourer.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot withdraw this application"
            });
        }

        if (application.status !== "pending") {
            return res.status(400).json({
                message: "Only pending applications can be withdrawn"
            });
        }

        application.status = "withdrawn";
        await application.save();

        res.json({
            message: "Application withdrawn successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// Get all applications submitted by the logged-in labourer
const getMyApplications = async (req, res) => {
    try {
        if (req.user.role !== "labourer") {
            return res.status(403).json({
                message: "Only labourers can view their applications"
            });
        }

        const applications = await Application.find({
            labourer: req.user._id
        })
            .populate({
                path: "job",
                populate: {
                    path: "farmer",
                    select: "name phone"
                }
            })
            .sort({ createdAt: -1 });

        res.json({
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    applyForJob,
    getJobApplications,
    updateApplicationStatus,
    withdrawApplication,
    getMyApplications
};