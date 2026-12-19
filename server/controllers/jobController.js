const Job = require("../models/job");
const validateJob = require("../utils/validateJob");

// Create a new job
const createJob = async (req, res) => {
    if (req.user.role !== "farmer") {
        return res.status(403).json({
            message: "Only farmers can create jobs"
        });
    }

    const validationError = validateJob(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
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

    const job = await Job.create({
        farmer: req.user._id,
        title: title.trim(),
        description,
        workType,
        numberOfWorkers: Number(numberOfWorkers),
        paymentPerWorker: Number(paymentPerWorker),
        workDate: new Date(`${workDate}T00:00:00`),
        startTime,
        location
    });

    res.status(201).json({
        message: "Job created successfully",
        job
    });
};


// Get all jobs
const getJobs = async (req, res) => {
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
};


// Get all jobs created by the logged-in farmer
const getMyJobs = async (req, res) => {
    if (req.user.role !== "farmer") {
        return res.status(403).json({
            message: "Only farmers can view their jobs"
        });
    }

    const jobs = await Job.find({
        farmer: req.user._id
    })
        .populate("farmer", "name phone")
        .sort({ createdAt: -1 });

    res.json(jobs);
};


// Get a single job
const getJobById = async (req, res) => {
    const job = await Job.findById(req.params.id)
        .populate("farmer", "name phone");

    if (!job) {
        return res.status(404).json({
            message: "Job not found"
        });
    }

    res.json(job);
};


// Update a job
const updateJob = async (req, res) => {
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

    const validationError = validateJob(req.body, {
        partial: true,
        acceptedWorkers: job.acceptedWorkers
    });

    if (validationError) {
        return res.status(400).json({
            message: validationError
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
        job.title = title.trim();
    }

    if (description !== undefined) {
        job.description = description;
    }

    if (workType !== undefined) {
        job.workType = workType;
    }

    if (numberOfWorkers !== undefined) {
        job.numberOfWorkers = Number(numberOfWorkers);
    }

    if (paymentPerWorker !== undefined) {
        job.paymentPerWorker = Number(paymentPerWorker);
    }

    if (workDate !== undefined) {
        job.workDate = new Date(`${workDate}T00:00:00`);
    }

    if (startTime !== undefined) {
        job.startTime = startTime;
    }

    if (location !== undefined) {
        job.location = location;
    }

    if (status !== undefined) {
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
};


// Delete a job
const deleteJob = async (req, res) => {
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
};


module.exports = {
    createJob,
    getJobs,
    getMyJobs,
    getJobById,
    updateJob,
    deleteJob
};