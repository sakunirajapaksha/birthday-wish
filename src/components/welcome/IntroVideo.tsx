"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Play, Heart } from "lucide-react";

interface IntroVideoProps {
  onComplete: () => void;
}

export default function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  /* ==================== START VIDEO ==================== */
  const startVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.muted = isMuted;
      await video.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Intro video playback failed:", error);
    }
  };

  /* ==================== TOGGLE SOUND ==================== */
  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* ==================== VIDEO BACKGROUND ==================== */}
      <video
        ref={videoRef}
        src="/videos/intro-video.mp4"
        playsInline
        preload="auto"
        muted
        onPlay={() => setIsPlaying(true)}
        onEnded={onComplete}
        className="absolute inset-0 h-full w-full object-contain"
      />

      {/* ==================== DARK OVERLAY ==================== */}
      <div className="pointer-events-none absolute inset-0 bg-black/25" />

      {/* ==================== START SCREEN ==================== */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart size={55} fill="currentColor" className="mb-6 text-pink-400" />
            </motion.div>

            <h1 className="text-3xl font-black text-white sm:text-5xl">
              A Little Surprise For You...
            </h1>

            <p className="mt-4 text-white/80">
              Made with all my love, just for you. 💙
            </p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={startVideo}
              className="mt-9 flex items-center gap-3 rounded-full bg-pink-400 px-9 py-5 font-bold text-white shadow-xl"
            >
              <Play size={22} fill="currentColor" />
              Play Your Surprise
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== VIDEO CONTROLS ==================== */}
      {isPlaying && (
        <div className="absolute bottom-7 right-6 z-20 flex gap-3">
          <button
            onClick={toggleSound}
            aria-label={isMuted ? "Turn sound on" : "Mute video"}
            className="rounded-full bg-white/20 p-4 text-white backdrop-blur-md"
          >
            {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
          </button>

          <button
            onClick={onComplete}
            className="rounded-full bg-white/20 px-5 py-3 font-bold text-white backdrop-blur-md"
          >
            Skip Intro →
          </button>
        </div>
      )}
    </motion.main>
  );
}