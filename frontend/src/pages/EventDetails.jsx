import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const EventDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [event, setEvent] = useState(null);

    useEffect(() => {

        fetchEvent();

    }, []);

    const fetchEvent = async () => {

        try {

            const response = await axios.get(
                `http://localhost:7000/api/event/${id}`
            );

            setEvent(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const handleRegister = async () => {

        try {
    
            const user = JSON.parse(
                localStorage.getItem("user")
            );
    
            const response = await axios.post(
                "http://localhost:7000/api/registration/register",
                {
                    userId: user._id,
                    eventId: event._id
                }
            );
    
            toast.success(response.data.message);
    
        }
        catch (error) {
    
            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );
    
        }
    
    };
    if (!event) {

        return (
            <div className="container mt-5">
                <h2 className="text-center">
                    Loading...
                </h2>
            </div>
        );

    }

    const loggedInUser = JSON.parse(
        localStorage.getItem("user")
    );

    const isOwner =
        loggedInUser?._id === event?.organizer?._id;

    return (

        <div className="container mt-5">

            <div
                className="card shadow mx-auto p-4"
                style={{ maxWidth: "700px" }}
            >

                <h2 className="text-primary mb-3">
                    {event.eventName}
                </h2>

                <span
                    className="badge bg-primary mb-4"
                    style={{ width: "fit-content" }}
                >
                    {event.category}
                </span>

                <p>
                    <strong>Description:</strong>
                </p>

                <p className="text-muted">
                    {event.description}
                </p>

                <hr />

                <p>
                    <strong>Venue:</strong> {event.venue}
                </p>

                <p>
                    <strong>Date:</strong> {event.date}
                </p>

                <p>
                    <strong>Time:</strong> {event.time}
                </p>

                <p>
                    <strong>Maximum Participants:</strong>{" "}
                    {event.maxParticipants}
                </p>

                <p>
                    <strong>Organizer:</strong>{" "}
                    {event.organizer?.fullName}
                </p>

                <div className="row mt-4">

                    {
                        !isOwner && (

                            <div className="col">

                                <button
                                    className="btn btn-primary w-100"
                                    onClick={() =>
                                        navigate(`/register-event/${event._id}`)
                                    }
                                >
                                    Register
                                </button>

                            </div>

                        )
                    }

                    <div className="col">

                        <button
                            className="btn btn-outline-secondary w-100"
                            onClick={() => navigate("/events")}
                        >
                            Back
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default EventDetails;