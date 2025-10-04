import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";

import male1 from "../images/male0001.png";

export default function LandingPage() {
  const [openPanel, setOpenPanel] = useState(null);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={male1}
          alt="Background"
          className="w-full h-full object-cover filter  scale-105"
        />
        <div className="absolute inset-0 bg-black/70" /> {/* dark overlay */}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-white px-4">
        {/* Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-10 text-yellow-400 text-center drop-shadow-lg">
          School Management System
        </h1>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <button
            onClick={() => setOpenPanel("login")}
            className="px-6 py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition w-full sm:w-auto shadow-lg"
          >
            Login
          </button>
          <button
            onClick={() => setOpenPanel("register")}
            className="px-6 py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition w-full sm:w-auto shadow-lg"
          >
            Register
          </button>
        </div>
      </div>

      {/* Shutter Animation */}
      <AnimatePresence>
        {openPanel && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 bg-gray-900 flex items-center justify-center origin-top z-50"
          >
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ delay: 0.5 }}
              className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-xl max-w-sm sm:max-w-md w-full overflow-y-auto"
            >
              {openPanel === "login" && <LoginPage />}
              {openPanel === "register" && <RegisterPage />}

              <button
                onClick={() => setOpenPanel(null)}
                className="mt-6 text-sm underline text-blue-400 hover:text-blue-600 flex items-center justify-center"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
