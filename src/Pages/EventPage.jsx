import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AdminNav from "../Component/AdminNav";
import BackgroundImage from "../images/event.jpg"; // ✅ Add your background image

function EventPage() {
  const navigate = useNavigate();
  const token = JSON.parse(localStorage.getItem("token"));
  const user = JSON.parse(localStorage.getItem("user"));
  const [events, setEvents] = useState([]);

  // Fetch events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/event/get/${user.email}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setEvents(response.data);
      } catch (err) {
        console.log("You are not authorized to access this page", err);
      }
    };
    fetchEvents();
  }, [token, user.email]);

  const handleRegister = (eventId) => {
    navigate(`/seeRegister/${eventId}`);
  };

  const handleDelete = async (eventId) => {
    try {
      await axios.delete(`http://localhost:8080/api/event/delete/${eventId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEvents(events.filter((e) => e.id !== eventId));
    } catch (err) {
      console.error("Error deleting event:", err);
    }
  };

  const handleUpdate = (eventId) => {
    navigate(`/updateEvent/${eventId}`);
  };

  // Framer motion animation
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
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
        {/* Sidebar */}
        <div className="fixed left-0 top-0 h-screen">
          <AdminNav />
        </div>

        {/* Main Content */}
        <main className="flex-grow ml-64 p-6 overflow-auto">
          <h2 className="text-3xl font-bold mb-6 text-center text-yellow-400">
            🎉 Upcoming Events
          </h2>

          {events.length === 0 ? (
            <p className="text-gray-400 text-center">No events added yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, i) => (
                <motion.div
                  key={event.id}
                  className="bg-gray-800/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-700 hover:shadow-2xl transition"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-xl font-semibold text-yellow-300">
                    {event.title}
                  </h3>
                  <p className="text-gray-400">
                    📅 {event.date} | ⏰ {event.time}
                  </p>
                  <p className="text-gray-400">📍 {event.location}</p>
                  <p className="text-gray-300 mt-2 line-clamp-3">
                    {event.description}
                  </p>

                  <div className="mt-4 flex gap-2 flex-wrap">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleUpdate(event.id)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                    >
                      ✏️ Update
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(event.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      🗑️ Delete
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleRegister(event.id)}
                      className="px-3 py-1 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition"
                    >
                      👁️ Registrations
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Add Event Button */}
          <div className="mt-8 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-600 transition"
              onClick={() => navigate("/addevent")}
            >
              ➕ Add Event
            </motion.button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default EventPage;
