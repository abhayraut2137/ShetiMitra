const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true
        },

        labourer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: ["pending", "accepted", "rejected", "withdrawn"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

// Prevent the same labourer from applying twice for the same job
applicationSchema.index(
    { job: 1, labourer: 1 },
    { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);