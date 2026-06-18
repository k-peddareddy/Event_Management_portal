const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            default: ""
        },

        gender: {
            type: String,
            default: ""
        },

        address: {
            type: String,
            default: ""
        },

        dateOfBirth: {
            type: String,
            default: ""
        },

        profilePic: {
            type: String,
            default: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);