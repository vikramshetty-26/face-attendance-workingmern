import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const [users, setUsers] = useState(0);
  const [attendance, setAttendance] = useState(0);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.length));

    fetch("http://127.0.0.1:5000/attendance")
      .then((res) => res.json())
      .then((data) => {
        setAttendance(data.length);

        // group by date
        const map: any = {};
        data.forEach((r: any) => {
          map[r.marked_date] = (map[r.marked_date] || 0) + 1;
        });

        const chart = Object.keys(map).map((date) => ({
          date,
          count: map[date],
        }));

        setChartData(chart);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-5xl mx-auto">

        <Link to="/" className="text-gray-400 hover:underline">
          ← Home
        </Link>

        <h1 className="text-3xl font-bold mt-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Dashboard
        </h1>

        {/* STATS */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <motion.div
            className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-lg">Total Users</h2>
            <p className="text-3xl font-bold text-blue-400">{users}</p>
          </motion.div>

          <motion.div
            className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-lg">Total Attendance</h2>
            <p className="text-3xl font-bold text-green-400">{attendance}</p>
          </motion.div>

        </div>

        {/* CHART */}
        <motion.div
          className="mt-10 bg-white/5 border border-white/10 rounded-xl p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="mb-4 text-lg font-semibold">
            Attendance Trend
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="count"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

      </div>
    </div>
  );
}