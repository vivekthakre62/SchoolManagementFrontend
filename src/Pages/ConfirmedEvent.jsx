import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Navbar from "../Component/Navbar";
import BackgroundImage from "../images/event.jpg"; // ✅ Add your background image
import ConfirmedStudent from "./ConfirmedStudent";

function ConfirmedEvent() {
  const token = JSON.parse(localStorage.getItem("token"));
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/eventRegiter/reg/${user.id}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
       
         const data = Array.isArray(response.data) ? response.data : [response.data];
      
        const confirmed = data.filter(
          (item) =>
            item.activity?.toLowerCase() === "confirmed" ||
            item.status?.toLowerCase() === "confirmed"
        );
        setEvents(confirmed);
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

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex h-screen">
        <Navbar />

        <main className="flex-grow p-6 ml-64 md:ml-64">
          <h2 className="text-2xl font-bold mb-6 text-yellow-400">🎉 Registered Events</h2>

          {loading ? (
            <p className="text-gray-400">Loading events...</p>
          ) : events.length === 0 ? (
            <h1 className="text-gray-400">No Events Added.</h1>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((event, i) => (
                <motion.div
                  key={event.id}
                  className="bg-gray-800/70 backdrop-blur-md p-4 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-700"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-xl font-semibold text-yellow-300">{event.event.title}</h3>
                  <p className="text-gray-400">📅 {event.event.date} | ⏰ {event.event.time}</p>
                  <p className="text-gray-400">📍 {event.event.location}</p>
                  <p className="text-gray-300 mt-2">{event.event.description}</p>
                  <h1 className="text-green-600 mt-3">Confirmed</h1>
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ConfirmedEvent;
