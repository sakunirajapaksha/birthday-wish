
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Gift, Star } from "lucide-react";
import BirthdayCountdown from "./BirthdayCountdown";
import FinalLoveAnimation from "./FinalLoveAnimation";
import PhotoGallery from "../memories/PhotoGallery";
import LoveQuiz from "../game/LoveQuiz";
import SecretMessage from "../game/SecretMessage";
import RelationshipTimeline from "../memories/RelationshipTimeline";
import VideoMessage from "./VideoMessage";


interface BirthdayRevealProps {
  onBack: () => void;
}

const confetti = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: (index % 10) * 0.2,
  duration: 3 + (index % 5),
}));

export default function BirthdayReveal({ onBack }: BirthdayRevealProps) {
    /* ==================== SECRET LETTER STATE ==================== */
const [letterOpen, setLetterOpen] = useState(false);

/* ==================== BIRTHDAY WISH STATE ==================== */
const [wishMade, setWishMade] = useState(false);
  return (
  

      <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-linear-to-b from-[#BFE3FF] via-[#E5F1FF] to-[#FFF0D9] px-5 py-12">

      {/* ==================== CONFETTI ==================== */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ y: -30, opacity: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            opacity: [0, 1, 1, 0],
            rotate: 360,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute top-0 z-0 text-xl"
          style={{ left: piece.left }}
        >
          {["🎉", "✨", "💙", "⭐", "🎊"][piece.id % 5]}
        </motion.div>
      ))}

      {/* ==================== BIRTHDAY CARD ==================== */}
      <motion.section
        initial={{ opacity: 0, scale: 0.7, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative z-10 w-full max-w-2xl rounded-[35px] border-4 border-white bg-white/85 p-7 text-center shadow-2xl backdrop-blur-md sm:p-12"
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-5 text-7xl sm:text-8xl"
        >
          🎂
        </motion.div>

        <p className="text-sm font-bold tracking-[0.3em] text-[#91AEC5]">
          A VERY SPECIAL DAY
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-4xl font-black leading-tight text-[#527895] sm:text-6xl"
        >
          Happy Birthday! 
          <span className="block mt-2">My Love ❤️</span>
        </motion.h1>

        <div className="my-7 flex items-center justify-center gap-4 text-[#82B8E5]">
          <Star fill="currentColor" />
          <Sparkles size={28} />
          <Star fill="currentColor" />
        </div>

        <p className="text-base leading-8 text-[#887C70] sm:text-lg">
          Today is all about you. I hope your day is filled with happiness,
          laughter and everything your heart wishes for.
          Thank you for being my favourite person and making my world
          a little more beautiful every day.
        </p>

        <div className="my-8 rounded-3xl bg-[#EAF5FF] p-6">
          <Gift className="mx-auto mb-3 text-[#82B8E5]" size={32} />

          <p className="text-lg font-bold leading-8 text-[#527895]">
            No matter how many birthdays come and go,
            I hope I get to celebrate many more of them with you. 💙
          </p>
        </div>

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mb-7 text-5xl"
        >
          🧸 💙 🧸
        </motion.div>

        <p className="mb-7 text-sm italic text-[#91AEC5]">
          With all my love, always and forever. 
          <Heart className="ml-1 inline text-pink-400" size={15} fill="currentColor" />
        </p>

        {/* ==================== SECRET LETTER BUTTON ==================== */}
<button
  onClick={() => setLetterOpen(true)}
  className="mb-5 w-full rounded-full border-2 border-[#82B8E5] bg-white px-8 py-4 font-bold text-[#527895] shadow-md transition hover:scale-105"
>
  💌 Open My Secret Letter
</button>

        <button
          onClick={onBack}
          className="rounded-full bg-[#82B8E5] px-9 py-4 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#659FCE]"
        >
          Relive Our Adventure ✨
        </button>
      </motion.section>


{/* ==================== BOOBOO & DOODOO CELEBRATION ==================== */}
<motion.section
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5, duration: 0.8 }}
  className="relative z-10 mx-auto mt-10 w-full max-w-2xl overflow-hidden rounded-[35px] border-4 border-white bg-white/85 p-7 text-center shadow-2xl sm:p-10"
>
  <p className="text-xs font-bold tracking-[0.3em] text-[#91AEC5]">
    A LITTLE BIRTHDAY MAGIC
  </p>

  <h2 className="mt-3 text-3xl font-black text-[#527895]">
    Make a Wish! ✨
  </h2>

  <p className="mt-3 text-sm leading-7 text-[#887C70]">
    Booboo and Doodoo have prepared a special birthday cake just for you!
  </p>

  {/* CHARACTERS */}
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 2, repeat: Infinity }}
    className="mt-7"
  >
    <img
      src="/characters/photo.png"
      alt="Booboo and Doodoo celebrating"
      className="mx-auto w-64 object-contain drop-shadow-lg sm:w-80"
    />
  </motion.div>

  {/* BIRTHDAY CAKE */}
  <motion.div
    animate={wishMade ? { scale: [1, 1.15, 1] } : { y: [0, -5, 0] }}
    transition={{ duration: 1.5, repeat: Infinity }}
    className="mt-5 text-8xl"
  >
    🎂
  </motion.div>

{/* ==================== ANIMATED BIRTHDAY CANDLES ==================== */}
<div className="mt-3 flex items-center justify-center gap-5">
  {[1, 2, 3].map((candle) => (
    <div key={candle} className="relative flex flex-col items-center">

      {/* FLAME */}
      {!wishMade && (
        <motion.span
          animate={{
            scale: [1, 1.2, 0.9, 1],
            opacity: [1, 0.8, 1],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            delay: candle * 0.15,
          }}
          className="mb-1 text-2xl"
        >
          🔥
        </motion.span>
      )}

      {/* CANDLE BODY */}
      <motion.div
        animate={
          wishMade
            ? { scaleY: 0.85, opacity: 0.65 }
            : { scaleY: 1, opacity: 1 }
        }
        className="h-12 w-3 rounded-t-full rounded-b-sm bg-gradient-to-b from-[#F9B7C9] to-[#E88BAA] shadow-sm"
      />

      {/* SMOKE */}
      {wishMade && (
        <motion.span
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.8, 0], y: -35, scale: 1.5 }}
          transition={{
            duration: 1.5,
            delay: candle * 0.2,
          }}
          className="absolute -top-8 text-xl text-slate-400"
        >
          〰️
        </motion.span>
      )}
    </div>
  ))}
</div>


  <h3 className="mt-5 text-xl font-black text-[#527895]">
    {wishMade ? "Your Wish Has Been Sent! 💙" : "Close Your Eyes & Make a Wish!"}
  </h3>

  <p className="mt-3 text-sm text-[#887C70]">
    {wishMade
      ? "May all your dreams come true. Booboo & Doodoo love you! 🧸"
      : "Make a beautiful wish and let the birthday magic begin."}
  </p>

  {/* MAKE A WISH BUTTON */}
  {!wishMade && (
    <motion.button
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      onClick={() => setWishMade(true)}
      className="mt-7 rounded-full bg-gradient-to-r from-[#82B8E5] to-[#659FCE] px-10 py-4 font-bold text-white shadow-lg"
    >
      Make a Wish 💫
    </motion.button>
  )}

  {wishMade && (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-7 text-4xl"
    >
      🎊 🎉 🧸 💙 🎉 🎊
    </motion.div>
  )}
</motion.section>

{/* ==================== BIRTHDAY COUNTDOWN ==================== */}
<BirthdayCountdown />

{/* ==================== PERSONALIZED PHOTO GALLERY ==================== */}
<PhotoGallery />




{/* ==================== SECRET MESSAGE DECODER ==================== */}
<SecretMessage />

{/* ==================== INTERACTIVE LOVE QUIZ ==================== */}
<LoveQuiz />

{/* ==================== RELATIONSHIP TIMELINE ==================== */}
<RelationshipTimeline />

{/* ==================== FINAL LOVE ANIMATION ==================== */}
<FinalLoveAnimation />

{/* ==================== SECRET LOVE LETTER POPUP ==================== */}
{letterOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#36536B]/75 p-4 backdrop-blur-md">

    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[30px] border-4 border-white bg-[#FFF9EF] p-7 shadow-2xl sm:p-10"
    >

      {/* CLOSE BUTTON */}
      <button
        onClick={() => setLetterOpen(false)}
        className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#887C70] shadow"
      >
        ✕
      </button>

      {/* ENVELOPE ANIMATION */}
      <motion.div
        initial={{ rotateY: 0, scale: 0.5 }}
        animate={{ rotateY: 360, scale: 1 }}
        transition={{ duration: 1 }}
        className="mb-5 text-center text-7xl"
      >
        💌
      </motion.div>

      <p className="text-center text-xs font-bold tracking-[0.3em] text-[#91AEC5]">
        A LETTER FROM YOUR Suduu
      </p>

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-center text-3xl font-black text-[#527895]"
      >
        To My Favourite Person ❤️
      </motion.h2>

      {/* LOVE LETTER CONTENT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-7 space-y-5 text-sm leading-8 text-[#887C70] sm:text-base"
      >
        <p>
          Happy Birthday, my love! 🎂💙
        </p>

        <p>
          I wish I could put into words how much you mean to me.
          You are not just my boyfriend; you are my favourite person,
          my happiness, my comfort and my sweetest blessing.
        </p>

        <p>
          Thank you for every laugh, every hug, every little moment
          and every memory we've created together. Even the simplest
          days become special when I'm with you.
        </p>

        <p>
          I know we won't always have perfect days, but I promise
          to keep choosing you, supporting you and loving you
          through every chapter of life.
        </p>

        <p>
          My biggest wish is to see you achieve all your dreams,
          smile without worries and always remember how special
          you are to me.
        </p>

        <p>
          If I could make one birthday wish for myself, it would be
          to celebrate many more birthdays by your side.
        </p>
      </motion.div>

      {/* SIGNATURE */}
      <div className="mt-8 border-t border-[#E8DCCB] pt-6 text-center">
        <p className="font-bold text-[#527895]">
          I love you more than words can explain. ❤️
        </p>

        <p className="mt-4 text-sm italic text-[#91AEC5]">
          Forever your girl,
        </p>

        <h3 className="mt-2 text-2xl font-black text-[#527895]">
          Your Suduu 🧸💙
        </h3>
      </div>

      <div className="mt-6 text-center text-3xl">
        🧸 💙 🧸
      </div>

      <button
        onClick={() => setLetterOpen(false)}
        className="mt-7 w-full rounded-full bg-[#82B8E5] px-8 py-4 font-bold text-white shadow-lg transition hover:scale-105"
      >
        Sending You All My Love ❤️
      </button>

    </motion.div>


    
  </div>
)}


    </main>
    
  );
}
