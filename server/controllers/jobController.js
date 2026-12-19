const Job = require("../models/job");

// Create a new job
const createJob = async (req, res) => {
    try {
        if (req.user.role !== "farmer") {
            return res.status(403).json({
                message: "Only farmers can create jobs"
            });
        }

        const {
            title,
            description,
            workType,
            numberOfWorkers,
            paymentPerWorker,
            workDate,
            startTime,
            location
        } = req.body;

        if (
            !title || !description || !workType ||
            numberOfWorkers === undefined || numberOfWorkers === null ||
            paymentPerWorker === undefined || paymentPerWorker === null ||
            !workDate || !startTime || !location
        ) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Validate number of workers
        const workers = Number(numberOfWorkers);

        if (!Number.isInteger(workers) || workers < 1) {
            return res.status(400).json({
                message: "Number of workers must be a positive integer"
            });
        }

        // Validate payment
        const payment = Number(paymentPerWorker);

        if (!Number.isFinite(payment) || payment <= 0) {
            return res.status(400).json({
                message: "Payment must be a positive number"
            });
        }

        // Validate date
        if (!/^\d{4}-\d{2}-\d{2}$/.test(workDate)) {
            return res.status(400).json({
                message: "Please provide a valid work date"
            });
        }

        const parsedDate = new Date(`${workDate}T00:00:00`);

        if (
            isNaN(parsedDate.getTime()) ||
            parsedDate.getFullYear() !== Number(workDate.slice(0, 4)) ||
            parsedDate.getMonth() + 1 !== Number(workDate.slice(5, 7)) ||
            parsedDate.getDate() !== Number(workDate.slice(8, 10))
        ) {
            return res.status(400).json({
                message: "Please provide a valid work date"
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (parsedDate < today) {
            return res.status(400).json({
                message: "Work date cannot be in the past"
            });
        }

        // Validate location
        if (
            !location.village ||
            !location.taluka ||
            !location.district
        ) {
            return res.status(400).json({
                message: "Please provide village, taluka and district"
            });
        }

        const job = await Job.create({
            farmer: req.user._id,
            title: title.trim(),
            description,
            workType,
            numberOfWorkers: workers,
            paymentPerWorker: payment,
            workDate: parsedDate,
            startTime,
            location
        });

        res.status(201).json({
            message: "Job created successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get all jobs
const getJobs = async (req, res) => {
    try {
        const { village, taluka, district, date, minPayment } = req.query;

        let filter = { status: "open" };

        if (village) filter["location.village"] = village;
        if (taluka) filter["location.taluka"] = taluka;
        if (district) filter["location.district"] = district;
        if (date) filter.workDate = new Date(date);

        if (minPayment) {
            filter.paymentPerWorker = { $gte: Number(minPayment) };
        }

        const jobs = await Job.find(filter)
            .populate("farmer", "name phone")
            .sort({ workDate: 1 });

        res.json(jobs);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get a single job
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate("farmer", "name phone");

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.json(job);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Update a job
const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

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
                message: "You are not allowed to update this job"
            });
        }

        const {
            title,
            description,
            workType,
            numberOfWorkers,
            paymentPerWorker,
            workDate,
            startTime,
            location,
            status
        } = req.body;

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "Title cannot be empty"
                });
            }
            job.title = title.trim();
        }

        if (description !== undefined) {
            if (typeof description !== "string" || !description.trim()) {
                return res.status(400).json({
                    message: "Description cannot be empty"
                });
            }
            job.description = description;
        }

        if (workType !== undefined) {
            if (typeof workType !== "string" || !workType.trim()) {
                return res.status(400).json({
                    message: "Work type cannot be empty"
                });
            }
            job.workType = workType;
        }

        if (numberOfWorkers !== undefined) {
            const workers = Number(numberOfWorkers);

            if (!Number.isInteger(workers) || workers < 1) {
                return res.status(400).json({
                    message: "Number of workers must be a positive integer"
                });
            }

            if (workers < job.acceptedWorkers) {
                return res.status(400).json({
                    message: "Required workers cannot be less than accepted workers"
                });
            }

            job.numberOfWorkers = workers;
        }

        if (paymentPerWorker !== undefined) {
            const payment = Number(paymentPerWorker);

            if (!Number.isFinite(payment) || payment <= 0) {
                return res.status(400).json({
                    message: "Payment must be a positive number"
                });
            }

            job.paymentPerWorker = payment;
        }

        if (workDate !== undefined) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(workDate)) {
                return res.status(400).json({
                    message: "Please provide a valid work date"
                });
            }

            const parsedDate = new Date(`${workDate}T00:00:00`);

            if (
                isNaN(parsedDate.getTime()) ||
                parsedDate.getFullYear() !== Number(workDate.slice(0, 4)) ||
                parsedDate.getMonth() + 1 !== Number(workDate.slice(5, 7)) ||
                parsedDate.getDate() !== Number(workDate.slice(8, 10))
            ) {
                return res.status(400).json({
                    message: "Please provide a valid work date"
                });
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (parsedDate < today) {
                return res.status(400).json({
                    message: "Work date cannot be in the past"
                });
            }

            job.workDate = parsedDate;
        }

        if (startTime !== undefined) {
            if (typeof startTime !== "string" || !startTime.trim()) {
                return res.status(400).json({
                    message: "Start time cannot be empty"
                });
            }
            job.startTime = startTime;
        }

        if (location !== undefined) {
            if (
                !location ||
                typeof location.village !== "string" ||
                !location.village.trim() ||
                typeof location.taluka !== "string" ||
                !location.taluka.trim() ||
                typeof location.district !== "string" ||
                !location.district.trim()
            ) {
                return res.status(400).json({
                    message: "Please provide village, taluka and district"
                });
            }

            job.location = location;
        }

        if (status !== undefined) {
            if (!["open", "closed"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid job status"
                });
            }

            if (
                status === "open" &&
                job.acceptedWorkers >= job.numberOfWorkers
            ) {
                return res.status(400).json({
                    message: "Cannot reopen a job that has no remaining positions"
                });
            }

            job.status = status;
        }

        if (job.acceptedWorkers >= job.numberOfWorkers) {
            job.status = "closed";
        }

        await job.save();

        res.json({
            message: "Job updated successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Delete a job
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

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
                message: "You are not allowed to delete this job"
            });
        }

        await job.deleteOne();

        res.json({
            message: "Job deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob
};