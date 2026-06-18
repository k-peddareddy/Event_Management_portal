const express = require("express");
const Registration = require("../models/Registration.model");

const router = express.Router();


// Register for Event
router.post("/register", async (req, res) => {

    try {

        const {
            userId,
            eventId,
            name,
            email,
            mobile
        } = req.body;

        const existingRegistration =
            await Registration.findOne({
                user: userId,
                event: eventId
            });

        if (existingRegistration) {

            return res.status(400).json({
                message: "Already registered for this event"
            });

        }

        const registration = new Registration({

            user: userId,
            event: eventId,
            name,
            email,
            mobile

        });

        await registration.save();

        res.status(201).json({
            message: "Registered Successfully"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Get all events registered by a user
router.get("/user/:userId", async (req, res) => {

    try {

        const registrations = await Registration.find({
            user: req.params.userId
        }).populate("event");

        res.status(200).json(registrations);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Get all registrations for a particular event
router.get("/event/:eventId", async (req, res) => {

    try {

        const registrations = await Registration.find({
            event: req.params.eventId
        });

        res.status(200).json(registrations);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
// Cancel Registration
router.delete("/delete/:id", async (req, res) => {

    try {

        await Registration.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({

            message:
                "Registration Cancelled Successfully"

        });

    }
    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});
module.exports = router;