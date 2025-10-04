import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function SeeRegister() {
  const { eventId } = useParams();
  const [registrations, setRegistrations] = useState([]);
  const token = JSON.parse(localStorage.getItem("token"));

  // ✅ Fetch registered users for the event
  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/eventRegiter/eventByEventId/${eventId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // ✅ Filter only non-confirmed registrations to display
        const data = Array.isArray(res.data) ? res.data : [res.data];
        const unconfirmed = data.filter(
          (r) => !r.activity || r.activity.toLowerCase() !== "confirmed"
        );
        setRegistrations(unconfirmed);
      } catch (err) {
        console.error("Error fetching registrations:", err);
      }
    };

    if (token && eventId) fetchRegistrations();
  }, [eventId, token]);

  // ❌ Reject a user (delete registration)
  const handleReject = async (userId) => {
    try {
      await axios.delete(
        `http://localhost:8080/api/eventRegiter/delete/${userId}/${eventId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setRegistrations((prev) =>
        prev.filter((reg) => reg.user.id !== userId)
      );
      alert("❌ Registration rejected");
    } catch (err) {
      console.error(err);
      alert("Failed to reject registration");
    }
  };

  // ✅ Confirm a user
  const handleConfirm = async (userId) => {
    try {
      await axios.get(
        `http://localhost:8080/api/eventRegiter/confirm/${userId}/${eventId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      // ✅ Remove confirmed user from list immediately
      setRegistrations((prev) =>
        prev.filter((reg) => reg.user.id !== userId)
      );
      alert("✅ Confirmed and email sent");
    } catch (err) {
      console.error(err);
      alert("Failed to confirm registration");
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1 className="text-2xl font-bold text-indigo-700 mb-4 text-center">
        Registered Users
      </h1>

      <div className="overflow-x-auto shadow-lg rounded-2xl border border-gray-200 bg-white">
        {registrations.length === 0 ? (
          <motion.div
            className="text-center py-10 text-lg text-red-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🚫 No unconfirmed registrations for this event!
          </motion.div>
        ) : (
          <table className="min-w-full border-collapse">
            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Image
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <AnimatePresence>
              <tbody className="divide-y divide-gray-200">
                {registrations.map((reg, index) => (
                  <motion.tr
                    key={reg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="hover:bg-indigo-50 transition"
                  >
                    <td className="px-6 py-3 text-gray-600">
                      <img
                        src={
                          reg.user?.email
                            ? `http://localhost:8080/api/user/image/${reg.user.email}`
                            : "https://via.placeholder.com/100?text=No+Image"
                        }
                        alt="Profile"
                        className="w-16 h-16 rounded-full object-cover border-2 border-blue-600 shadow"
                      />
                    </td>
                    <td className="px-6 py-3 font-medium text-gray-800">
                      {reg.user?.fullName || "Unknown"}
                    </td>
                    <td className="px-6 py-3 text-gray-600">
                      {reg.user?.email || "N/A"}
                    </td>
                    <td className="px-6 py-3 flex gap-2">
                      <button
                        onClick={() => handleConfirm(reg.user.id)}
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md hover:scale-105 transition-transform duration-200"
                      >
                        ✅ Confirm
                      </button>
                      <button
                        onClick={() => handleReject(reg.user.id)}
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md hover:scale-105 transition-transform duration-200"
                      >
                        ❌ Reject
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </AnimatePresence>
          </table>
        )}
      </div>
    </div>
  );
}

export default SeeRegister;
