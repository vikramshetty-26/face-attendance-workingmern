import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Camera, UserPlus, ClipboardList, Users } from "lucide-react";
import { useEffect, useState } from "react";
import Webcam from "react-webcam";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [users, setUsers] = useState(0);
  const [attendance, setAttendance] = useState(0);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/users")
      .then(res => res.json())
      .then(data => setUsers(data.length));

    fetch("http://127.0.0.1:5000/attendance")
      .then(res => res.json())
      .then(data => setAttendance(data.length));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-5xl mx-auto text-center">

        {/* Title */}
        <motion.h1
          className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Face Attendance System
        </motion.h1>

        <p className="text-gray-400 mt-2">
          Smart AI-based attendance tracking 🚀
        </p>

        {/* 📊 STATS */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <Users className="mx-auto mb-2 text-blue-400" />
            <p className="text-lg font-semibold">{users}</p>
            <p className="text-sm text-gray-400">Registered Users</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <ClipboardList className="mx-auto mb-2 text-purple-400" />
            <p className="text-lg font-semibold">{attendance}</p>
            <p className="text-sm text-gray-400">Total Attendance</p>
          </div>
        </div>

        {/* 🎥 LIVE CAMERA */}
        <motion.div
          className="mt-8 rounded-2xl overflow-hidden border border-white/10 shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Webcam screenshotFormat="image/jpeg" />
        </motion.div>

        {/* ACTION CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <motion.div whileHover={{ scale: 1.05 }}>
            <Link to="/register">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer">
                <UserPlus className="mx-auto mb-3 text-blue-400" size={40} />
                <h2 className="font-semibold">Register Face</h2>
              </div>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Link to="/attendance">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer">
                <Camera className="mx-auto mb-3 text-green-400" size={40} />
                <h2 className="font-semibold">Mark Attendance</h2>
              </div>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Link to="/records">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer">
                <ClipboardList className="mx-auto mb-3 text-purple-400" size={40} />
                <h2 className="font-semibold">View Records</h2>
              </div>
            </Link>
          </motion.div>
          <Link to="/dashboard">
  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
    <h2>Dashboard</h2>
  </div>
</Link>

        </div>
      </div>
    </div>
  );
}