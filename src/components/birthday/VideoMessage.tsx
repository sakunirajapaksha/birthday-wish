"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Pause, Heart, Sparkles, Volume2 } from "lucide-react";

export default function VideoMessage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /* ==================== PLAY / PAUSE VIDEO ==================== */
  const toggleVideo = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Video playback failed:", error);
      }
    } else {
      video.pause();
    }
  };

  return (
    <section className="mx-auto mt-10 w-full max-w-3xl rounded-[35px] border-4 border-white bg-gradient-to-br from-[#EAF5FF] to-[#FFF0D9] p-6 shadow-xl sm:p-10">

      {/* ==================== VIDEO HEADER ==================== */}
      <div className="mb-8 text-center">
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-4 inline-flex rounded-full bg-white p-5 text-pink-400 shadow-md"
        >
          <Heart size={32} fill="currentColor" />
        </motion.div>

        <h2 className="text-3xl font-black text-slate-800">
          A Little Surprise For You 🎬
        </h2>

        <p className="mt-3 text-slate-500">
          A special message made with all my love. 💙
        </p>
      </div>

      {/* ==================== VIDEO PLAYER ==================== */}
      <div className="relative overflow-hidden rounded-[25px] border-4 border-white bg-slate-900 shadow-2xl">

        <video
          ref={videoRef}
          src="/videos/birthday-message.mp4"
          controls
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="max-h-[650px] w-full object-contain"
        />

        {/* CUSTOM PLAY BUTTON */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleVideo}
              aria-label="Play birthday video"
              className="absolute inset-0 flex items-center justify-center bg-black/20"
            >
              <motion.div
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-pink-400 text-white shadow-xl"
              >
                <Play size={35} fill="currentColor" />
              </motion.div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ==================== VIDEO FOOTER ==================== */}
      <div className="mt-6 rounded-2xl border border-white bg-white/70 p-5 text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-pink-500">
          <Sparkles size={18} />
          <span className="font-bold">Made Just For You</span>
          <Sparkles size={18} />
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          Every picture holds a memory, every moment tells a story,
          and every second reminds me how lucky I am to have you.
        </p>

        <p className="mt-4 font-black text-pink-500">
          I love you, always. ❤️
        </p>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
          <Volume2 size={15} />
          Turn up your volume for the full experience.
        </div>
      </div>
    </section>
  );
}