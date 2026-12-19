
"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Stars, ArrowRight } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({
  onStart,
}: WelcomeScreenProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#DCEEFF] px-5 py-12">

      {/* ==================== BACKGROUND DECORATIONS ==================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute left-[8%] top-[12%] text-4xl text-[#A9D3F5]"
        >
          ☁
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute right-[10%] top-[20%] text-3xl text-[#E6CFAF]"
        >
          ✦
        </motion.div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[15%] left-[12%] text-3xl text-[#A9D3F5]"
        >
          ✧
        </motion.div>

        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F3E8D5]/70 blur-3xl" />

      </div>

      {/* ==================== MAIN CONTENT ==================== */}

      <motion.section
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 w-full max-w-4xl"
      >

        <div className="overflow-hidden rounded-[36px] border border-white/80 bg-[#FFF9EF]/95 shadow-[0_25px_80px_rgba(83,125,160,0.15)]">

          {/* ==================== TOP LABEL ==================== */}

          <div className="flex justify-center px-5 pt-10">
            <div className="flex items-center gap-2 rounded-full border border-[#DCEEFF] bg-white px-5 py-2 text-xs font-bold tracking-wider text-[#668BAA]">
              <Sparkles size={15} />
              A LITTLE WORLD MADE WITH LOVE
              <Sparkles size={15} />
            </div>
          </div>

          {/* ==================== CHARACTER SECTION ==================== */}

          <div className="relative mx-auto mt-8 flex min-h-[240px] items-center justify-center">

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative"
            >
              <motion.img
                src="/characters/booboo-doodoo.webp"
                alt="Booboo and Doodoo"
                className="h-auto w-[270px] object-contain sm:w-[340px]"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute right-[15%] top-5 text-3xl"
            >
              💙
            </motion.div>

            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute left-[15%] top-12 text-2xl"
            >
              ⭐
            </motion.div>

          </div>

          {/* ==================== TITLE SECTION ==================== */}

          <div className="px-6 pb-12 text-center sm:px-12">

            <p className="mb-3 text-xs font-bold uppercase tracking-[5px] text-[#91AEC5]">
              Something special is waiting
            </p>

            <h1 className="text-5xl font-black tracking-tight text-[#527895] sm:text-7xl">
              Birthday
              <span className="mt-1 block text-[#8BBBE3]">
                Quest!
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-md text-base leading-8 text-[#958777] sm:text-lg">
              A tiny adventure, a thousand memories,
              and one very special person.
              Ready to discover your surprise?
            </p>

            {/* ==================== START BUTTON ==================== */}

            <motion.button
              onClick={onStart}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#82B8E5] px-9 py-4 font-bold text-white shadow-[0_10px_25px_rgba(130,184,229,0.35)] transition-colors hover:bg-[#659FCE]"
            >
              Start Adventure
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.button>

            <div className="mt-9 flex items-center justify-center gap-2 text-xs font-semibold tracking-[3px] text-[#B9A995]">
              <Heart size={13} fill="currentColor" />
              MADE WITH LOVE
              <Heart size={13} fill="currentColor" />
            </div>

          </div>
        </div>

        {/* ==================== FOOTER ==================== */}

        <p className="mt-6 text-center text-xs font-medium tracking-widest text-[#789BB9]">
          BOOBOO & DOODOO PRESENTS ✨
        </p>

      </motion.section>
    </main>
  );
}
