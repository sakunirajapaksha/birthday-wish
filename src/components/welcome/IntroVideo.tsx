
"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gift,
  Sparkles,
  Heart,
  Volume2,
  VolumeX,
} from "lucide-react";

interface IntroVideoProps {
  onComplete: () => void;
}

export default function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [giftOpened, setGiftOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  /* ==================== OPEN GIFT & PLAY VIDEO ==================== */
  const openGift = async () => {
    const video = videoRef.current;
    if (!video) return;

    setGiftOpened(true);

    try {
      video.muted = false;
      await video.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Video playback failed:", error);
      setIsPlaying(false);
    }
  };

  /* ==================== TOGGLE VIDEO SOUND ==================== */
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
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#dceeff] via-[#f5eee5] to-[#d9eaff]"
    >
      {/* ==================== BACKGROUND DECORATIONS ==================== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              y: [-10, -50, -10],
              rotate: [0, 30, -30, 0],
            }}
            transition={{
              duration: 4 + (index % 4),
              repeat: Infinity,
              delay: index * 0.2,
            }}
            className="absolute text-sky-300"
            style={{
              left: `${(index * 17) % 100}%`,
              top: `${(index * 23) % 100}%`,
            }}
          >
            <Heart
              size={12 + (index % 3) * 7}
              fill="currentColor"
            />
          </motion.div>
        ))}
      </div>

      {/* ==================== VIDEO ==================== */}
      <video
        ref={videoRef}
        src="/videos/intro-video.mp4"
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onEnded={onComplete}
        className={`absolute inset-0 h-full w-full object-contain bg-black transition-opacity duration-1000 ${
          giftOpened && isPlaying
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* ==================== GIFT BOX SCREEN ==================== */}
      <AnimatePresence>
        {!giftOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: -30 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex w-full max-w-lg flex-col items-center px-6 text-center"
          >
            {/* TOP MESSAGE */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="mb-8"
            >
              <Sparkles
                size={34}
                className="mx-auto mb-4 text-amber-400"
              />

              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                A special delivery
              </p>

              <h1 className="mt-3 text-3xl font-black text-slate-800 sm:text-4xl">
                Something For You...
              </h1>

              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                A little gift filled with lots of love. 💙
              </p>
            </motion.div>

            {/* ==================== ANIMATED GIFT BOX ==================== */}
            <motion.button
              type="button"
              onClick={openGift}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Open your birthday gift"
              className="relative flex h-64 w-64 items-center justify-center outline-none"
            >
              {/* GLOW */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.25, 0.5, 0.25],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute h-52 w-52 rounded-full bg-sky-300 blur-3xl"
              />

              {/* GIFT BODY */}
              <div className="absolute bottom-9 h-36 w-48 overflow-hidden rounded-b-2xl border-2 border-white/70 bg-gradient-to-br from-sky-300 to-blue-500 shadow-2xl">
                <div className="absolute left-1/2 h-full w-8 -translate-x-1/2 bg-[#f8dfb6]" />
                <div className="absolute left-0 right-0 top-1/2 h-7 -translate-y-1/2 bg-[#f8dfb6]" />
              </div>

              {/* GIFT LID */}
              <motion.div
                animate={{
                  rotate: [0, -2, 2, 0],
                  y: [0, -3, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-[54px] z-10 h-12 w-56 rounded-xl border-2 border-white/70 bg-gradient-to-br from-sky-400 to-blue-600 shadow-lg"
              >
                <div className="absolute left-1/2 h-full w-8 -translate-x-1/2 bg-[#f8dfb6]" />

                {/* BOW */}
                <div className="absolute -top-9 left-1/2 flex -translate-x-1/2 items-center">
                  <div className="h-10 w-12 rounded-full border-4 border-[#f8dfb6] bg-amber-100" />
                  <div className="-ml-3 h-10 w-12 rounded-full border-4 border-[#f8dfb6] bg-amber-100" />
                  <div className="absolute left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-amber-200" />
                </div>
              </motion.div>

              {/* GIFT ICON */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute bottom-20 z-20"
              >
                <Gift size={42} className="text-white drop-shadow-lg" />
              </motion.div>
            </motion.button>

            {/* TAP TEXT */}
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-2"
            >
              <p className="text-lg font-bold text-slate-700">
                Tap to Open Your Gift
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Made with all my love. 🧸❤️
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== VIDEO PLAYBACK FALLBACK ==================== */}
      {giftOpened && !isPlaying && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/95 px-6 text-center">
          <Heart size={48} className="mb-5 text-pink-400" fill="currentColor" />

          <h2 className="text-2xl font-bold text-white">
            Your Surprise Is Ready! 💙
          </h2>

          <p className="mt-3 text-sm text-white/70">
            Tap below to watch your special birthday video.
          </p>

          <button
            onClick={async () => {
              const video = videoRef.current;
              if (!video) return;

              try {
                video.muted = false;
                await video.play();
                setIsPlaying(true);
              } catch (error) {
                console.error("Video playback failed:", error);
              }
            }}
            className="mt-7 rounded-full bg-pink-400 px-8 py-4 font-bold text-white shadow-xl"
          >
            Play My Surprise ❤️
          </button>
        </div>
      )}

      {/* ==================== VIDEO CONTROLS ==================== */}
      {giftOpened && isPlaying && (
        <div className="absolute bottom-7 right-6 z-30 flex gap-3">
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
            Skip →
          </button>
        </div>
      )}
    </motion.main>
  );
}
