const validateJob = (data, options = {}) => {
    const {
        partial = false,
        acceptedWorkers = 0
    } = options;

    const requiredFields = [
        "title",
        "description",
        "workType",
        "numberOfWorkers",
        "paymentPerWorker",
        "workDate",
        "startTime",
        "location"
    ];

    if (!partial) {
        for (const field of requiredFields) {
            if (
                data[field] === undefined ||
                data[field] === null ||
                data[field] === ""
            ) {
                return `${field} is required`;
            }
        }
    }

    const textFields = [
        "title",
        "description",
        "workType",
        "startTime"
    ];

    for (const field of textFields) {
        if (data[field] !== undefined) {
            if (
                typeof data[field] !== "string" ||
                !data[field].trim()
            ) {
                return `${field} must be a valid non-empty string`;
            }
        }
    }

    if (data.numberOfWorkers !== undefined) {
        const workers = Number(data.numberOfWorkers);

        if (!Number.isInteger(workers) || workers <= 0) {
            return "Number of workers must be a positive integer";
        }

        if (workers < acceptedWorkers) {
            return "Number of workers cannot be less than already accepted workers";
        }
    }

    if (data.paymentPerWorker !== undefined) {
        const payment = Number(data.paymentPerWorker);

        if (!Number.isFinite(payment) || payment <= 0) {
            return "Payment must be a positive number";
        }
    }

    if (data.workDate !== undefined) {
        const date = data.workDate;

        if (
            typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date)
        ) {
            return "Please provide a valid work date";
        }

        const parsedDate = new Date(`${date}T00:00:00`);

        if (
            Number.isNaN(parsedDate.getTime()) ||
            parsedDate.getFullYear() !== Number(date.slice(0, 4)) ||
            parsedDate.getMonth() + 1 !== Number(date.slice(5, 7)) ||
            parsedDate.getDate() !== Number(date.slice(8, 10))
        ) {
            return "Please provide a valid work date";
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (parsedDate < today) {
            return "Work date cannot be in the past";
        }
    }

    if (data.location !== undefined) {
        const { village, taluka, district } = data.location || {};

        if (
            typeof village !== "string" || !village.trim() ||
            typeof taluka !== "string" || !taluka.trim() ||
            typeof district !== "string" || !district.trim()
        ) {
            return "Village, taluka, and district are required";
        }
    }

    if (data.status !== undefined) {
        if (!["open", "closed"].includes(data.status)) {
            return "Invalid job status";
        }
    }

    return null;
};

module.exports = validateJob;