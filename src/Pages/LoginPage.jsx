import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import male from "../images/male0060.png";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        alert(data.message);

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", JSON.stringify(data.token));

        if (data.user.role === "ADMIN") {
          navigate("/dashboard");
        } else {
          navigate("/student");
        }
      } else {
        alert("Invalid credentials or role mismatch");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="h-full w-full relative overflow-hidden" >
      {/* Background Image covering full page */}
      <img
        src={male}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover blur-sm"
      />

      {/* Blur & Dark Overlay */}
      {/* <div className="absolute inset-0 bg-black/70 "></div> */}

      {/* Full-page centered form */}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className=" text-white rounded-2xl p-10 shadow-2xl w-full max-w-lg"
        >
          <h2 className="text-3xl font-bold text-center mb-6 text-yellow-400">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-1 text-sm">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg  border bg-inherit border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-inherit border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-inherit border border-gray-600 text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required
              >
                <option value="">Select Role</option>
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-500 text-black font-bold py-3 rounded-lg hover:bg-yellow-400 transition"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
