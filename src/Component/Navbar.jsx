import React, { useState } from "react";
import { Link } from "react-router-dom";
import logoimage from "../images/schoollogo.jpeg";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const MotionLink = motion(Link);

function Navbar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  function handlerLogout() {
    localStorage.clear();
    navigate("/");
  }

  const navLinks = [
    { name: "Dashboard", path: "/student", icon: "📊" },
    { name: "Profile", path: "/profile", icon: "👤" },
    { name: "Registered", path: "/registeredEvents", icon: "📝" },
    { name: "Events", path: "/event", icon: "🎉" },
     { name: "Confirmed Events", path: "/confirmedEvent", icon: "📝" },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? "5rem" : "16rem" }}
      transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      className="fixed top-0 left-0 h-full bg-gray-900/90 backdrop-blur-xl text-white shadow-lg flex flex-col border-r border-yellow-400/40"
    >
      {/* Logo and collapse button */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <motion.img
            src={logoimage}
            alt="logo"
            className="h-12 w-12 rounded-full border-2 border-yellow-400 shadow-lg"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="text-xl font-bold text-yellow-400 tracking-wide"
              >
                My School
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
        <motion.button
          onClick={() => setCollapsed(!collapsed)}
          whileHover={{ scale: 1.2, rotate: 180 }}
          transition={{ duration: 0.3 }}
          className="text-yellow-400 font-bold text-2xl"
        >
          {collapsed ? "➡" : "⬅"}
        </motion.button>
      </div>

      {/* Nav Links */}
      <motion.div
        className="flex flex-col mt-6 gap-2 px-2"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {navLinks.map((link, i) => (
          <MotionLink
            key={i}
            to={link.path}
            whileHover={{
              scale: 1.08,
              backgroundColor: "rgba(250, 204, 21, 0.1)",
              borderRadius: "12px",
            }}
            className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-gray-700/60 transition"
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <motion.span
              className="text-xl"
              whileHover={{ rotate: [0, -15, 15, 0], transition: { duration: 0.4 } }}
            >
              {link.icon}
            </motion.span>
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-lg font-medium"
                >
                  {link.name}
                </motion.span>
              )}
            </AnimatePresence>
          </MotionLink>
        ))}
      </motion.div>

      {/* Spacer */}
      <div className="flex-grow"></div>

      {/* Logout Button */}
      <div className="p-4">
        <motion.button
          onClick={handlerLogout}
          whileHover={{
            scale: 1.1,
            backgroundColor: "#dc2626",
            boxShadow: "0px 0px 15px rgba(239, 68, 68, 0.8)",
          }}
          transition={{ duration: 0.3 }}
          className="w-full bg-red-600 hover:bg-red-500 px-4 py-2 rounded-md font-bold text-white flex items-center justify-center gap-2"
        >
          <motion.span whileHover={{ rotate: 180 }} transition={{ duration: 0.4 }}>
            ⏻
          </motion.span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default Navbar;
