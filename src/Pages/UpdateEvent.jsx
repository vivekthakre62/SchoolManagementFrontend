import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
const UpdateEvent = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: ""
  });

  const token = JSON.parse(localStorage.getItem("token"));

  // Fetch event details
  useEffect(() => {
    if (!eventId) return;
    axios
      .get(`http://localhost:8080/api/event/getOne/${eventId}`, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })
      .then((res) => setEvent(res.data))
      .catch((err) => console.error("Error fetching event:", err));
  }, [eventId,token]);

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:8080/api/event/update/${eventId}`, event, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })
      .then((res) => {
        alert("✅ Event updated successfully!");
        console.log(res.data);
      })
      .catch((err) => console.error("Error updating event:", err));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-2xl bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Update Event</h2>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="text"
            name="title"
            value={event.title}
            onChange={handleChange}
            placeholder="Title"
            className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            name="description"
            value={event.description}
            onChange={handleChange}
            placeholder="Description"
            rows={4}
            className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="date"
              name="date"
              value={event.date}
              onChange={handleChange}
              className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              name="time"
              value={event.time}
              onChange={handleChange}
              placeholder="Time"
              className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <input
            type="text"
            name="location"
            value={event.location}
            onChange={handleChange}
            placeholder="Location"
            className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition-colors"
          >
            Update Event
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateEvent;
