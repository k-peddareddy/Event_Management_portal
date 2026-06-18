const express = require("express");
const Event = require("../models/Event.model");
const Registration = require("../models/Registration.model");

const router = express.Router();


// Events Created
router.get("/events-created/:userId", async (req, res) => {

    try {

        const count = await Event.countDocuments({
            organizer: req.params.userId
        });

        res.status(200).json({
            count
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Events Registered
router.get("/events-registered/:userId", async (req, res) => {

    try {

        const count = await Registration.countDocuments({
            user: req.params.userId
        });

        res.status(200).json({
            count
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Total Participants
router.get("/total-participants/:userId", async (req, res) => {

    try {

        const events = await Event.find({
            organizer: req.params.userId
        });

        const eventIds = events.map(
            (event) => event._id
        );

        const count = await Registration.countDocuments({
            event: {
                $in: eventIds
            }
        });

        res.status(200).json({
            count
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Upcoming Events
router.get("/upcoming-events/:userId", async (req, res) => {

    try {

        const today = new Date()
            .toISOString()
            .split("T")[0];

        const count = await Event.countDocuments({

            organizer: req.params.userId,

            date: {
                $gte: today
            }

        });

        res.status(200).json({
            count
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;