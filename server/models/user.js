const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["farmer", "labourer"],
            required: true
        },

        location: {
            village: String,
            taluka: String,
            district: String
        },

        availability: {
            type: Boolean,
            default: true
        },

        language: {
            type: String,
            enum: ["en", "mr"],
            default: "en"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);