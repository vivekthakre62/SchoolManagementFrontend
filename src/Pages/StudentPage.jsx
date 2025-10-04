import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Component/Navbar";
import BackgroundImage from "../images/colleges.jpeg"; // ✅ Add your background image

function StudentPage() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = JSON.parse(localStorage.getItem("token"));

  const [totalEvents, setTotalEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [attendance, setAttendance] = useState(0);

  useEffect(() => {
    // Fetch total events
    axios.get("http://localhost:8080/api/event/getAll", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => setTotalEvents(res.data))
      .catch(err => console.error(err));

    // Fetch registered events
    const fetchEvent = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/eventRegiter/all", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        setRegisteredEvents(res.data);
      } catch (err) {
        console.error("Error fetching registered events:", err);
      }
    };
    fetchEvent();

    // Fetch attendance (example, replace with your API)
    axios.get(`http://localhost:8080/api/attendance/student/${user.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => setAttendance(res.data.attendanceCount))
      .catch(err => console.error(err));

  }, [token, user.id]);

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
        <Navbar />

        <div className="flex-grow p-6 ml-64 md:ml-64">
          <h1 className="text-2xl font-bold mb-6 text-yellow-400">Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-500/80 backdrop-blur-md rounded-xl p-6 shadow-lg">
              <p className="text-white text-lg font-semibold">Student: {user.fullName}</p>
            </div>
            <div className="bg-green-500/80 backdrop-blur-md rounded-xl p-6 shadow-lg">
              <p className="text-white text-lg font-semibold">Total Events: {totalEvents.length}</p>
            </div>
            <div className="bg-orange-500/80 backdrop-blur-md rounded-xl p-6 shadow-lg">
              <p className="text-white text-lg font-semibold">Attendance: {attendance}</p>
            </div>
            <div className="bg-red-500/80 backdrop-blur-md rounded-xl p-6 shadow-lg">
              <p className="text-white text-lg font-semibold">Registered Events: {registeredEvents.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentPage;
