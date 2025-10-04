import axios from "axios";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AdminNav from "../Component/AdminNav";

function ConfirmedStudent() {
  const [confirmedUsers, setConfirmedUsers] = useState([]);
  const token = JSON.parse(localStorage.getItem("token"));

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/eventRegiter/all`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        // ✅ Filter confirmed registrations
          console.log("my data",res.data);
        const data = Array.isArray(res.data) ? res.data : [res.data];
      
        const confirmed = data.filter(
          (item) =>
            item.activity?.toLowerCase() === "confirmed" ||
            item.status?.toLowerCase() === "confirmed"
        );
        setConfirmedUsers(confirmed);
      })
      .catch((err) => console.error("Error fetching confirmed users:", err));
  }, [token]);

  return (
    <div className="flex bg-gray-900 min-h-screen">
      <AdminNav />
      <div className="flex-1 p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
        <h1 className="text-2xl font-bold text-indigo-700 mb-6 text-center">
          ✅ Confirmed Students
        </h1>

        <div className="overflow-x-auto shadow-lg rounded-2xl border border-gray-200 bg-white">
          {confirmedUsers.length === 0 ? (
            <motion.div
              className="text-center py-10 text-lg text-red-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              🚫 No confirmed registrations found!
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
                    Event Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">
                    Status
                  </th>
                </tr>
              </thead>

              <AnimatePresence>
                <tbody className="divide-y divide-gray-200">
                  {confirmedUsers.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-indigo-50 transition"
                    >
                      <td className="px-6 py-3 text-gray-600">
                        <img
                          src={`http://localhost:8080/api/user/image/${item.user.email}`}
                          alt="Profile"
                          className="w-16 h-16 rounded-full object-cover border-2 border-blue-600 shadow"
                        />
                      </td>

                      <td className="px-6 py-3 font-medium text-gray-800">
                        {item.user.fullName}
                      </td>

                      <td className="px-6 py-3 text-gray-600">
                        {item.user.email}
                      </td>

                      <td className="px-6 py-3 text-gray-600">
  {item.event?.title || "N/A"}
</td>


                      <td className="px-6 py-3 text-green-600 font-semibold">
                        {item.activity}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </AnimatePresence>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ConfirmedStudent;
