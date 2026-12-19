const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        farmer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        workType: {
            type: String,
            required: true
        },

        numberOfWorkers: {
            type: Number,
            required: true,
            min: 1
        },

        acceptedWorkers: {
            type: Number,
            default: 0
        },

        paymentPerWorker: {
            type: Number,
            required: true,
            min: 1
        },

        workDate: {
            type: Date,
            required: true
        },

        startTime: {
            type: String,
            required: true
        },

        location: {
            village: { type: String, required: true },
            taluka: { type: String, required: true },
            district: { type: String, required: true }
        },

        status: {
            type: String,
            enum: ["open", "closed"],
            default: "open"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Job", jobSchema);