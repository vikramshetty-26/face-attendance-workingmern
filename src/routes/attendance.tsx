import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import {
  loadModels,
  getDescriptorFromImage,
  imageFromDataUrl,
  euclideanDistance,
} from "@/lib/face";

export const Route = createFileRoute("/attendance")({
  component: AttendancePage,
});

const MATCH_THRESHOLD = 0.5;

function AttendancePage() {
  const webcamRef = useRef<Webcam>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadModels().then(() => setReady(true));
  }, []);

  const handleMark = async () => {
    const shot = webcamRef.current?.getScreenshot();
    if (!shot) return toast.error("Capture failed");

    setBusy(true);

    try {
      const img = await imageFromDataUrl(shot);
      const descriptor = await getDescriptorFromImage(img);

      const res = await fetch("http://127.0.0.1:5000/users");
      const users = await res.json();

      let best: any = null;

      for (const u of users) {
        const dist = euclideanDistance(descriptor, u.descriptor);
        if (!best || dist < best.dist) {
          best = { ...u, dist };
        }
      }

      if (!best || best.dist > MATCH_THRESHOLD) {
        return toast.error("No match found ❌");
      }

      const mark = await fetch("http://127.0.0.1:5000/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: best._id,
          name: best.name,
        }),
      });

      const data = await mark.json();

      if (data.message === "Already marked today") {
        toast("Already marked today");
      } else {
        toast.success(`Marked: ${best.name} ✅`);
      }

    } catch {
      toast.error("Error marking attendance");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-xl mx-auto">

        <Link to="/" className="text-gray-400 hover:underline">
          ← Home
        </Link>

        <h1 className="text-3xl font-bold mt-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          Mark Attendance
        </h1>

        <motion.div
          className="mt-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-5 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="rounded-xl"
          />

          <button
            onClick={handleMark}
            disabled={!ready || busy}
            className="mt-4 w-full rounded-xl bg-gradient-to-r from-green-500 to-teal-600 py-2 hover:scale-[1.02] transition"
          >
            {busy ? "Scanning..." : "Scan & Mark"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}