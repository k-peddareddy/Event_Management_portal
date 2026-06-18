const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User.model");

const router = express.Router();


// Get Profile
router.get("/:id", async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Update Profile
router.put("/update/:id", async (req, res) => {

    try {

        const {
            fullName,
            phone,
            gender,
            address,
            dateOfBirth,
            profilePic
        } = req.body;

        const updatedUser = await User.findByIdAndUpdate(

            req.params.id,

            {
                fullName,
                phone,
                gender,
                address,
                dateOfBirth,
                profilePic
            },

            {
                returnDocument: "after"
            }

        );

        res.status(200).json({
            message: "Profile Updated Successfully",
            user: updatedUser
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Change Password
router.put("/change-password/:id", async (req, res) => {

    try {

        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {

            return res.status(400).json({
                message: "Current password is incorrect"
            });

        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({
            message: "Password changed successfully"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;