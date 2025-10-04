import {
  Home,
  Users,
  BookOpen,
  ClipboardList,
  Calendar,
  Award,
  LogOutIcon,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AdminNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={18} /> },
    { name: "Students", path: "/showStudent", icon: <Users size={18} /> },
    { name: "Events", path: "/events", icon: <BookOpen size={18} /> },
    { name: "Confirmation", path: "/confirmedStudent", icon: <ClipboardList size={18} /> },
    // { name: "Marks", path: "/marks", icon: <Award size={18} /> },
    // { name: "Academic Year", path: "/academic", icon: <Calendar size={18} /> },
  ];

  function handlerLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-green-800 to-green-600 text-white flex flex-col shadow-xl">
      {/* Header */}
      <div className="p-6 text-2xl font-extrabold tracking-wide bg-green-900 flex items-center justify-center">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-green-200">
          Student Management
        </span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-6">
        <ul className="space-y-3">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={item.path}>
                  <button
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg w-full transition-all duration-300 ${
                      isActive
                        ? "bg-green-900 text-yellow-300 shadow-md"
                        : "hover:bg-green-700"
                    }`}
                  >
                    {item.icon}
                    <span className="text-md font-medium">{item.name}</span>
                  </button>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="px-3 py-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlerLogout}
          className="flex items-center justify-center space-x-2 px-4 py-3 w-full rounded-lg bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 transition-all duration-300 font-semibold shadow-lg"
        >
          <LogOutIcon size={18} />
          <span>Logout</span>
        </motion.button>
      </div>
    </aside>
  );
}

export default AdminNav;
