import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";
import { loadModels, getDescriptorFromImage, imageFromDataUrl } from "@/lib/face";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const webcamRef = useRef<Webcam>(null);
  const [name, setName] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadModels()
      .then(() => setReady(true))
      .catch(() => toast.error("Model load failed"));
  }, []);

  const handleRegister = async () => {
    if (!name.trim()) return toast.error("Enter name");

    const shot = webcamRef.current?.getScreenshot();
    if (!shot) return toast.error("Capture failed");

    setBusy(true);

    try {
      const img = await imageFromDataUrl(shot);
      const descriptor = await getDescriptorFromImage(img);

      if (!descriptor) return toast.error("No face detected");

      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          descriptor: Array.from(descriptor),
        }),
      });

      if (!res.ok) throw new Error();

      toast.success("User registered ✅");
      setName("");

    } catch {
      toast.error("Registration failed ❌");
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

        <h1 className="text-3xl font-bold mt-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Register Face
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

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="mt-4 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white placeholder-gray-400 focus:outline-none"
          />

          <button
            onClick={handleRegister}
            disabled={!ready || busy}
            className="mt-4 w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 py-2 hover:scale-[1.02] transition"
          >
            {busy ? "Registering..." : "Register"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}