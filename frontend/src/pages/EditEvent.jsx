import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const EditEvent = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [eventName, setEventName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [venue, setVenue] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [maxParticipants, setMaxParticipants] = useState("");

    useEffect(() => {

        fetchEvent();

    }, []);

    const fetchEvent = async () => {

        try {

            const response = await axios.get(
                `http://localhost:7000/api/event/${id}`
            );

            const event = response.data;

            setEventName(event.eventName);
            setDescription(event.description);
            setCategory(event.category);
            setVenue(event.venue);
            setDate(event.date);
            setTime(event.time);
            setMaxParticipants(event.maxParticipants);

        }
        catch (error) {

            console.log(error);

        }

    };

    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.put(

                `http://localhost:7000/api/event/update/${id}`,

                {
                    eventName,
                    description,
                    category,
                    venue,
                    date,
                    time,
                    maxParticipants
                }

            );

            toast.success(response.data.message);

            navigate("/my-events");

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

            <div
                className="card shadow mx-auto p-4"
                style={{ maxWidth: "700px" }}
            >

                <h2 className="text-center text-primary mb-4">
                    Edit Event
                </h2>

                <form onSubmit={handleUpdate}>

                    <div className="mb-3">

                        <label className="form-label">
                            Event Name
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={eventName}
                            onChange={(e) =>
                                setEventName(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            className="form-control"
                            rows="4"
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Category
                        </label>

                        <select
                            className="form-select"
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                            required
                        >

                            <option value="Technical">
                                Technical
                            </option>

                            <option value="Cultural">
                                Cultural
                            </option>

                            <option value="Sports">
                                Sports
                            </option>

                            <option value="Workshop">
                                Workshop
                            </option>

                        </select>

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Venue
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={venue}
                            onChange={(e) =>
                                setVenue(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={date}
                                onChange={(e) =>
                                    setDate(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Time
                            </label>

                            <input
                                type="time"
                                className="form-control"
                                value={time}
                                onChange={(e) =>
                                    setTime(e.target.value)
                                }
                                required
                            />

                        </div>

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Maximum Participants
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={maxParticipants}
                            onChange={(e) =>
                                setMaxParticipants(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="row">

                        <div className="col">

                            <button
                                className="btn btn-success w-100"
                            >
                                Update Event
                            </button>

                        </div>

                        <div className="col">

                            <button
                                type="button"
                                className="btn btn-outline-secondary w-100"
                                onClick={() =>
                                    navigate("/my-events")
                                }
                            >
                                Cancel
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default EditEvent;