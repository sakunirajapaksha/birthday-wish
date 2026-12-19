
"use client";

import { motion } from "framer-motion";
import { Heart, Lock, Sparkles } from "lucide-react";

interface MemoryCardProps {
  number: string;
  title: string;
  description: string;
  image: string;
  unlocked: boolean;
  onClick: () => void;
}

export default function MemoryCard({
  number,
  title,
  description,
  image,
  unlocked,
  onClick,
}: MemoryCardProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={!unlocked}
      whileHover={unlocked ? { y: -7, scale: 1.02 } : {}}
      whileTap={unlocked ? { scale: 0.97 } : {}}
      className={`relative w-full overflow-hidden rounded-3xl border bg-white text-left shadow-lg transition ${
        unlocked
          ? "border-white cursor-pointer"
          : "border-slate-200 cursor-not-allowed opacity-70"
      }`}
    >
      <div className="relative h-52 overflow-hidden bg-[#E8F3FC]">
        {image ? (
          <img
            src={image}
            alt={title}
            className={`h-full w-full object-cover ${
              unlocked ? "" : "blur-md"
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl">
            🧸
          </div>
        )}

        <div className="absolute right-4 top-4 rounded-full bg-white/90 p-3">
          {unlocked ? (
            <Heart size={20} className="text-pink-400" fill="currentColor" />
          ) : (
            <Lock size={20} className="text-slate-500" />
          )}
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs font-bold tracking-widest text-[#91AEC5]">
          MEMORY {number}
        </p>

        <h3 className="mt-2 text-xl font-black text-[#527895]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#958777]">
          {unlocked ? description : "Collect all 5 magical stars to unlock this memory."}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#82B8E5]">
          {unlocked ? (
            <>
              <Sparkles size={16} />
              Discover Memory
            </>
          ) : (
            <>
              <Lock size={16} />
              Locked
            </>
          )}
        </div>
      </div>
    </motion.button>
  );
}
