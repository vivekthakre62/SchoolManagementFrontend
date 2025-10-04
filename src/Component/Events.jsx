import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import BackgroundImage from "../images/event.jpg"; // ✅ Add your background image

function Events() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = JSON.parse(localStorage.getItem("token"));

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const handleClick = async (eventId) => {
    try {
      const response = await axios.post(
        `http://localhost:8080/api/eventRegiter/register`,
        {
          userId: user.id,
          eventId: eventId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setMessage("✅ Event registered successfully!");
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Failed to register event. Please try again.");
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/event/getAll`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        setEvents(response.data);
      } catch (err) {
        console.error("You are not authorized to access this page", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [token]);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15 } }),
  };

  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background Image */}
      <img
        src={BackgroundImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Blur & Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 "></div>

      {/* Content */}
      <div className="relative z-10 flex h-screen">
        <Navbar />

        <main className="flex-grow p-6 ml-64 md:ml-64">
          {message && (
            <p className="mb-4 p-2 bg-gray-800 rounded text-green-400">{message}</p>
          )}

          <h2 className="text-2xl font-bold mb-6 text-yellow-400">🎉 Upcoming Events</h2>

          {loading ? (
            <p className="text-gray-400">Loading events...</p>
          ) : events.length === 0 ? (
            <h1 className="text-gray-400">No Events Added.</h1>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((event, i) => (
                <motion.div
                  key={event.id}
                  className="bg-gray-800/80 backdrop-blur-md p-4 rounded-2xl shadow-md hover:shadow-xl transition"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-xl font-semibold text-yellow-300">{event.title}</h3>
                  <p className="text-gray-400">📅 {event.date} | ⏰ {event.time}</p>
                  <p className="text-gray-400">📍 {event.location}</p>
                  <p className="text-gray-300 mt-2">{event.description}</p>
                  <button
                    className="bg-blue-600 border rounded-md text-white px-4 py-2 mt-3 hover:bg-blue-700 transition"
                    onClick={() => handleClick(event.id)}
                  >
                    Register
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Events;
