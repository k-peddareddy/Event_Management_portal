import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Events = () => {

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    useEffect(() => {

        fetchEvents();

    }, []);

    const fetchEvents = async () => {

        try {

            const response = await axios.get(
                "http://localhost:7000/api/event/all"
            );

            setEvents(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-5">

            <h1 className="text-center mb-4 text-primary">
                All Events
            </h1>

            {/* Search + Category Filter */}
            <div className="row mb-5">

                <div className="col-md-8 mx-auto">

                    <div className="row">

                        <div className="col-md-8 mb-3">

                            <input
                                type="text"
                                className="form-control form-control-lg"
                                placeholder="Search events..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <select
                                className="form-select form-select-lg"
                                value={category}
                                onChange={(e) =>
                                    setCategory(e.target.value)
                                }
                            >

                                <option value="All">
                                    All Categories
                                </option>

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

                    </div>

                </div>

            </div>

            <div className="row">

                {
                    events

                        .filter((event) => {

                            const matchesSearch =

                                event.eventName
                                    .toLowerCase()
                                    .includes(search.toLowerCase())

                                ||

                                event.category
                                    .toLowerCase()
                                    .includes(search.toLowerCase())

                                ||

                                event.venue
                                    .toLowerCase()
                                    .includes(search.toLowerCase());

                            const matchesCategory =

                                category === "All"

                                ||

                                event.category === category;

                            return matchesSearch && matchesCategory;

                        })

                        .map((event) => (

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

                                        <div className="d-grid mt-3">

                                            <button
                                                className="btn btn-outline-primary"
                                                onClick={() =>
                                                    navigate(
                                                        `/events/${event._id}`
                                                    )
                                                }
                                            >
                                                View Details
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

export default Events;