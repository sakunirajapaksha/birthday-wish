
"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LockKeyhole,
  Unlock,
  Heart,
  Sparkles,
  RotateCcw,
} from "lucide-react";

/* ==================== SECRET MESSAGE COMPONENT ==================== */

export default function SecretMessage() {
  const [secretCode, setSecretCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const correctCode = "SUDUU";

  /* ==================== CHECK SECRET CODE ==================== */
  const handleUnlock = () => {
    if (secretCode.trim().toUpperCase() === correctCode) {
      setUnlocked(true);
      setError(false);

      // Wait until the video appears, then play it
      setTimeout(() => {
        videoRef.current?.play().catch((err) => {
          console.log("Video playback needs user interaction:", err);
        });
      }, 500);
    } else {
      setError(true);
    }
  };

  /* ==================== RESET PUZZLE ==================== */
  const resetPuzzle = () => {
    videoRef.current?.pause();

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }

    setSecretCode("");
    setUnlocked(false);
    setError(false);
  };

  return (
    <section className="mx-auto mt-10 w-full max-w-3xl rounded-[35px] border-4 border-white bg-gradient-to-br from-[#EAF5FF] to-[#FFF0D9] p-6 shadow-xl sm:p-10">

      {/* ==================== SECTION HEADER ==================== */}
      <div className="mb-8 text-center">
        <motion.div
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-4 inline-flex rounded-full bg-white p-5 text-blue-500 shadow-md"
        >
          <LockKeyhole size={32} />
        </motion.div>

        <h2 className="text-3xl font-black text-slate-800">
          A Secret For You 🔐
        </h2>

        <p className="mt-2 text-slate-500">
          Only someone who knows Booboo's heart can unlock this message.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="space-y-6 text-center"
          >
            {/* ==================== PUZZLE CLUE ==================== */}
            <div className="rounded-2xl border-2 border-dashed border-blue-200 bg-white/80 p-6">
              <Sparkles className="mx-auto mb-3 text-yellow-400" size={28} />

              <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
                Your Secret Clue
              </p>

              <p className="mt-3 text-xl font-bold text-slate-700">
                Who is the girl behind all these beautiful memories?
              </p>

              <p className="mt-3 text-sm text-slate-500">
                Hint: Her name starts with S... 💙
              </p>
            </div>

            {/* ==================== SECRET CODE INPUT ==================== */}
            <div>
              <input
                type="text"
                value={secretCode}
                onChange={(event) => {
                  setSecretCode(event.target.value);
                  setError(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleUnlock();
                }}
                placeholder="Enter the secret name..."
                className="w-full rounded-2xl border-2 border-white bg-white px-5 py-4 text-center text-lg font-bold uppercase tracking-widest text-slate-700 outline-none transition placeholder:normal-case placeholder:tracking-normal focus:border-blue-300"
              />

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 font-semibold text-pink-500"
                >
                  Not quite! Try again, Sudu Mahaththaya! 🥺❤️
                </motion.p>
              )}
            </div>

            {/* ==================== UNLOCK BUTTON ==================== */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleUnlock}
              disabled={!secretCode.trim()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-800 py-4 font-bold text-white shadow-lg transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Unlock size={20} />
              Unlock My Secret Message
            </motion.button>
          </motion.div>
        ) : (
          /* ==================== UNLOCKED SECRET VIDEO ==================== */
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border-2 border-pink-100 bg-white/90 p-5 text-center shadow-inner sm:p-7"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="mb-5 inline-flex rounded-full bg-pink-100 p-4 text-pink-500"
            >
              <Heart size={32} fill="currentColor" />
            </motion.div>

            <h3 className="mb-5 text-2xl font-black text-slate-800">
              A Special Message For You! ❤️
            </h3>

            {/* ==================== SECRET VIDEO PLAYER ==================== */}
            <video
              ref={videoRef}
              src="/videos/secret-message.mp4"
              controls
              playsInline
              preload="metadata"
              className="w-full rounded-2xl shadow-lg"
            />

            <p className="mt-5 font-semibold text-pink-500">
              Forever yours, Your Suduu 🧸❤️
            </p>

            <button
              onClick={resetPuzzle}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-50 px-5 py-3 font-bold text-blue-600 transition hover:bg-blue-100"
            >
              <RotateCcw size={17} />
              Lock Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
