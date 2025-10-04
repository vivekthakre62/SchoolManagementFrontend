import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import AdminNav from "../Component/AdminNav";
import BackgroundImage from "../images/college.jpeg"; // ✅ Add your background image

function ShowStudent() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [registeredEventsMap, setRegisteredEventsMap] = useState({});
  const token = JSON.parse(localStorage.getItem("token"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all students
        const studentsRes = await axios.get("http://localhost:8080/api/user/getAll", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStudents(studentsRes.data);

        // Fetch registered events for all students
        const eventsMap = {};
        for (const student of studentsRes.data) {
          try {
            const res = await axios.get(
              `http://localhost:8080/api/eventRegiter/regsize/${student.email}`,
              { headers: { Authorization: `Bearer ${token}` } }
            );
            eventsMap[student.email] = res.data; // Number of events
          } catch (err) {
            console.error(`Error fetching events for ${student.email}:`, err);
            eventsMap[student.email] = 0;
          }
        }
        setRegisteredEventsMap(eventsMap);

      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-100">
        <p className="text-lg animate-pulse">Loading students...</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background Image */}
      <img
        src={BackgroundImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Blur & Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="fixed left-0 top-0 h-screen">
          <AdminNav />
        </div>

        {/* Main Content */}
        <div className="flex-grow ml-64 p-6 overflow-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-400 py-6">
            All Students
          </h2>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-8">
            {students.map((student, index) => (
              <motion.div
                key={student.email}
                className="bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 border border-gray-700"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Profile Image */}
                <motion.img
                  src={
                    student?.fileName
                      ? `http://localhost:8080/api/user/image/${student.email}`
                      : "https://via.placeholder.com/100?text=No+Image"
                  }
                  alt={student.fullName}
                  className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-blue-600 shadow mb-4"
                  whileHover={{ rotate: 3 }}
                />

                {/* Student Info */}
                <div className="w-full">
                  <h3 className="text-lg md:text-xl font-semibold text-yellow-400 truncate">
                    {student.fullName}
                  </h3>
                  <p className="text-sm text-gray-300 break-words">{student.email}</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Registered Events: {registeredEventsMap[student.email] || 0}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowStudent;
