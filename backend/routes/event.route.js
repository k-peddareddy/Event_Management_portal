const express = require("express");
const Event = require("../models/Event.model");

const router = express.Router();


// Create Event
router.post("/create", async (req, res) => {

    try {

        const {
            eventName,
            description,
            category,
            venue,
            date,
            time,
            maxParticipants,
            organizer
        } = req.body;

        const newEvent = new Event({
            eventName,
            description,
            category,
            venue,
            date,
            time,
            maxParticipants,
            organizer
        });

        await newEvent.save();

        res.status(201).json({
            message: "Event Created Successfully",
            event: newEvent
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Get All Events
router.get("/all", async (req, res) => {

    try {

        const events = await Event.find()
            .populate("organizer", "fullName email");

        res.status(200).json(events);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Get Events Created By a User
router.get("/user/:userId", async (req, res) => {

    try {

        const events = await Event.find({
            organizer: req.params.userId
        });

        res.status(200).json(events);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Get Event By ID
router.get("/:id", async (req, res) => {

    try {

        const event = await Event.findById(req.params.id)
            .populate("organizer", "fullName email");

        if (!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        res.status(200).json(event);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Update Event
router.put("/update/:id", async (req, res) => {

    try {

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after"
            }
        );

        res.status(200).json({
            message: "Event Updated Successfully",
            event: updatedEvent
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// Delete Event
router.delete("/delete/:id", async (req, res) => {

    try {

        await Event.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Event Deleted Successfully"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;