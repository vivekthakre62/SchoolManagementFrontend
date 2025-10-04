import { useEffect, useState } from "react";
import AdminNav from "../Component/AdminNav";
import { motion } from "framer-motion";
import axios from "axios";
import Student from "../images/male0271.png"; // ✅ background image

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const token = JSON.parse(localStorage.getItem("token"));
  const [event, setEvent] = useState([]);
  const [regEvent, setRegEvent] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/user/getAllStudent", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        setStudents(res.data);
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };

    const fetchEventCount = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/event/getAll", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        setEvent(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    const fetchEvent = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/eventRegiter/all", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        setRegEvent(res.data);
      } catch (err) {
        console.error("Error fetching registrations:", err);
      }
    };

    if (token) {
      fetchStudents();
      fetchEventCount();
      fetchEvent();
    }
  }, [token]);

  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background Image */}
      <img
        src={Student}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover "
      />

      {/* Blur & Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <AdminNav />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-6 text-yellow-400"
          >
            Dashboard
          </motion.h1>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-blue-500/90 text-white p-6 rounded-lg shadow-lg transition-transform duration-300"
            >
              👩‍🎓 Students: {students.length}
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-green-500/90 text-white p-6 rounded-lg shadow-lg transition-transform duration-300"
            >
              🎉 Events: {event.length}
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-orange-500/90 text-white p-6 rounded-lg shadow-lg transition-transform duration-300"
            >
              📊 Attendance: 0
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-red-500/90 text-white p-6 rounded-lg shadow-lg transition-transform duration-300"
            >
              📝 Total Registration: {regEvent.length}
            </motion.div>
          </div>

          {/* Calendar Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/80 rounded-lg shadow-lg p-6"
          >
            <h2 className="text-xl font-bold mb-4 text-gray-800">📅 Calendar</h2>
            <p className="text-gray-600">Calendar widget will be here</p>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
