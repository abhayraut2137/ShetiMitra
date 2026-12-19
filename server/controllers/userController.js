const User = require("../models/user");

// Update labourer availability
const updateAvailability = async (req, res) => {
    try {
        if (req.user.role !== "labourer") {
            return res.status(403).json({
                message: "Only labourers can update availability"
            });
        }

        const { availability } = req.body;

        if (typeof availability !== "boolean") {
            return res.status(400).json({
                message: "Availability must be true or false"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { availability },
            { new: true }
        ).select("-password");

        res.json({
            message: "Availability updated successfully",
            availability: user.availability
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { updateAvailability };