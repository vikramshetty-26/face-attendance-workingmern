import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Calendar } from "lucide-react";

export const Route = createFileRoute("/records")({
  component: RecordsPage,
});

type Row = {
  _id: string;
  name: string;
  marked_date: string;
  created_at: string;
};

function RecordsPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/attendance")
      .then((res) => res.json())
      .then((data) => {
        setRows(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center">
          <Link to="/" className="text-sm text-gray-400 hover:underline">
            ← Home
          </Link>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mt-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Attendance Records
        </h1>

        {/* Card */}
        <motion.div
          className="mt-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >

          {loading ? (
            <div className="p-6 text-gray-400 text-sm">Loading...</div>
          ) : rows.length === 0 ? (
            <div className="p-6 text-gray-400 text-sm">
              No attendance records yet.
            </div>
          ) : (
            <table className="w-full text-sm text-gray-200">
              <thead className="bg-white/10 text-gray-300">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Time</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r) => {
                  const time = new Date(r.created_at).toLocaleTimeString();

                  return (
                    <tr
                      key={r._id}
                      className="border-t border-white/10 hover:bg-white/5 transition"
                    >
                      <td className="px-4 py-3 flex items-center gap-2">
                        <Users size={16} className="text-blue-400" />
                        {r.name}
                      </td>

                      <td className="px-4 py-3 flex items-center gap-2">
                        <Calendar size={16} className="text-purple-400" />
                        {r.marked_date}
                      </td>

                      <td className="px-4 py-3">{time}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </motion.div>
      </div>
    </div>
  );
}