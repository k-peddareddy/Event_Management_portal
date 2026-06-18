import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const MyEvents = () => {

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    useEffect(() => {

        fetchMyEvents();

    }, []);

    const fetchMyEvents = async () => {

        try {

            const response = await axios.get(
                `http://localhost:7000/api/event/user/${user._id}`
            );

            setEvents(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        try {

            const response = await axios.delete(
                `http://localhost:7000/api/event/delete/${id}`
            );

            toast.success(response.data.message);

            setEvents(
                events.filter(
                    (event) => event._id !== id
                )
            );

        }
        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <div className="container mt-5">

            <h1 className="text-center text-primary mb-5">
                My Events
            </h1>

            <div className="row">

                {
                    events.map((event) => (

                        <div
                            className="col-md-4 mb-4"
                            key={event._id}
                        >

                            <div className="card shadow h-100">

                                <div className="card-body">

                                    <h4 className="text-primary">
                                        {event.eventName}
                                    </h4>

                                    <span className="badge bg-success mb-3">
                                        {event.category}
                                    </span>

                                    <p className="text-muted">
                                        {event.description}
                                    </p>

                                    <hr />

                                    <p>
                                        <strong>Date:</strong>{" "}
                                        {event.date}
                                    </p>

                                    <div className="d-flex gap-2">

                                        <button
                                            className="btn btn-outline-primary flex-fill"
                                            onClick={() =>
                                                navigate(
                                                    `/events/${event._id}`
                                                )
                                            }
                                        >
                                            View
                                        </button>

                                        <button
                                            className="btn btn-warning flex-fill"
                                            onClick={() =>
                                                navigate(
                                                    `/edit-event/${event._id}`
                                                )
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger flex-fill"
                                            onClick={() => {

                                                if (
                                                    window.confirm(
                                                        "Are you sure you want to delete this event?"
                                                    )
                                                ) {

                                                    handleDelete(event._id);

                                                }

                                            }}
                                        >
                                            Delete
                                        </button>
                                        <button
                                            className="btn btn-info flex-fill"
                                            onClick={() =>
                                                navigate(
                                                    `/event-registrations/${event._id}`
                                                )
                                            }
                                        >
                                            Registrations
                                        </button>
                                    </div>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>

    );

};

export default MyEvents;