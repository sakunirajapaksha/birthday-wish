
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Star, Sparkles } from "lucide-react";

import MemoryCard from "../memories/MemoryCard";
import BirthdayReveal from "../birthday/BirthdayReveal";

interface GameScreenProps {
  onComplete: () => void;
}

export default function GameScreen({ onComplete }: GameScreenProps) {
    const [collectedStars, setCollectedStars] = useState<number[]>([]);
    const [selectedMemory, setSelectedMemory] = useState<number | null>(null);
    /* ==================== BIRTHDAY REVEAL STATE ==================== */
const [showBirthday, setShowBirthday] = useState(false);
const collectStar = (starId: number) => {
  if (collectedStars.includes(starId)) return;

  setCollectedStars((previous) => [...previous, starId]);
};

/* ==================== MEMORY DATA ==================== */
const memories = [
  {
    number: "01",
    title: "Our Beginning",
    description:
      "I never knew one person could make my world this beautiful. Every love story has a beginning, and I am so happy ours started. 💙",
    image: "/memories/memory-01.jpg",
    message: "The day my favourite story began. ❤️",
  },
  {
    number: "02",
    title: "Our Cute Moments",
    description:
      "From silly laughs to the smallest moments, every second with you becomes a beautiful memory. I wish I could save every little moment forever. 🧸",
    image: "/memories/memory-02.jpg",
    message: "My favourite memories are the ones with you. 🥰",
  },
  {
    number: "03",
    title: "Forever Us",
    description:
      "No matter where life takes us, I hope we keep choosing each other, laughing together and creating beautiful memories. You are my favourite person. ❤️",
    image: "/memories/memory-03.jpg",
    message: "My today, my tomorrow, my forever. 💍",
  },
];


/* ==================== BIRTHDAY REVEAL SCREEN ==================== */
if (showBirthday) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <BirthdayReveal onBack={() => setShowBirthday(false)} />
    </motion.div>
  );
}

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#BFE3FF] via-[#DCEEFF] to-[#FFF2D9] p-5">

      {/* ==================== GAME HEADER ==================== */}

      <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-between">
        <div>
          <p className="text-sm font-bold tracking-widest text-[#668BAA]">
            BOOBOO & DOODOO
          </p>
          <h1 className="text-2xl font-black text-[#527895]">
            The Magical Journey
          </h1>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-white bg-white/80 px-5 py-3 shadow-sm">
          <Star size={20} className="text-yellow-500" />
         <span className="font-black text-[#527895]">
  {collectedStars.length} / 5
</span>
        </div>
      </div>

      {/* ==================== GAME WORLD ==================== */}

      <section className="relative mx-auto mt-8 flex min-h-[480px] max-w-5xl items-center justify-center overflow-hidden rounded-[35px] border-4 border-white/80 bg-gradient-to-b from-[#B8DFFB] to-[#E9F4D9] shadow-xl">

        {/* Floating Clouds */}

        <motion.div
          animate={{ x: [0, 25, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute left-[10%] top-12 text-6xl"
        >
          ☁️
        </motion.div>

        <motion.div
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute right-[12%] top-20 text-5xl"
        >
          ☁️
        </motion.div>

        {/* Grass */}

        <div className="absolute bottom-0 h-28 w-full rounded-b-[30px] bg-[#B9D9A2]" />

        {/* Character */}

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative z-10 flex flex-col items-center"
        >
          <img
            src="/characters/booboo-doodoo.webp"
            alt="Booboo and Doodoo"
            className="w-64 object-contain drop-shadow-xl sm:w-80"
          />

          <div className="mt-3 rounded-full bg-white/90 px-6 py-2 shadow-md">
            <p className="text-sm font-bold text-[#668BAA]">
              Our adventure begins! 💙
            </p>
          </div>
        </motion.div>

        


        
{/* ==================== COLLECTIBLE STARS ==================== */}

{[
  { id: 1, position: "left-[12%] bottom-28" },
  { id: 2, position: "left-[32%] bottom-40" },
  { id: 3, position: "right-[32%] bottom-32" },
  { id: 4, position: "right-[12%] bottom-44" },
  { id: 5, position: "left-[48%] bottom-20" },
].map((star) => {
  const isCollected = collectedStars.includes(star.id);

  return (
   
<motion.button
  key={star.id}
  onClick={() => collectStar(star.id)}
  disabled={isCollected}
  whileHover={!isCollected ? { scale: 1.3 } : {}}
  whileTap={!isCollected ? { scale: 0.8 } : {}}
  animate={
    isCollected
      ? { scale: 0, opacity: 0, rotate: 180 }
      : { y: [0, -12, 0], rotate: [0, 12, -12, 0] }
  }
  transition={
    isCollected
      ? { duration: 0.3, repeat: 0 }
      : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
  }
  className={`absolute z-20 ${star.position} text-4xl cursor-pointer`}
>
  ⭐
</motion.button>

  );
})}

  </section>



{/* ==================== CUTE STAR COLLECTION INSTRUCTION ==================== */}
<motion.div
  initial={{ opacity: 0, y: 15, scale: 0.9 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.7 }}
  className="absolute left-1/2 top-5 z-20 w-[85%] max-w-xs -translate-x-1/2 rounded-2xl border border-white/90 bg-white/85 px-4 py-3 text-center shadow-lg backdrop-blur-md"
>
  <motion.div
    animate={{ rotate: [0, -10, 10, 0] }}
    transition={{ duration: 2, repeat: Infinity }}
    className="absolute -right-2 -top-3 text-2xl"
  >
    ✨
  </motion.div>

  <p className="text-sm font-black text-[#527895]">
    Psst... A Little Mission! 💌
  </p>

  <p className="mt-1 text-xs leading-5 text-[#887C70]">
    Want to move forward?
    <br />
    Tap the <span className="font-bold text-amber-500">5 magical stars ⭐</span>
    {" "}to unlock your next surprise!
  </p>
</motion.div>

{/* ==================== ALL STARS COLLECTED ==================== */}

{collectedStars.length === 5 && (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="mx-auto mt-6 max-w-5xl rounded-2xl border border-white bg-white/90 p-6 text-center shadow-lg"
  >
    <h2 className="text-2xl font-black text-[#527895]">
      Amazing! You collected all 5 stars! ⭐
    </h2>

    <p className="mt-2 text-[#887C70]">
      A special memory is waiting for you! 💙
    </p>
  </motion.div>
)}


{/* ==================== MEMORY UNLOCK SECTION ==================== */}

{collectedStars.length === 5 && (
  <section className="mx-auto mt-10 max-w-5xl">
    <div className="mb-6 text-center">
      <p className="text-sm font-bold tracking-widest text-[#91AEC5]">
        YOUR LITTLE TREASURE BOX
      </p>

      <h2 className="mt-2 text-3xl font-black text-[#527895]">
        Our Beautiful Memories 💙
      </h2>

      <p className="mt-3 text-[#887C70]">
        Three little memories, one big love story.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-3">
      {memories.map((memory, index) => (
        <MemoryCard
          key={memory.number}
          number={memory.number}
          title={memory.title}
          description={memory.description}
          image={memory.image}
          unlocked={true}
          onClick={() => setSelectedMemory(index)}
        />
      ))}
    </div>
  </section>
)}


{/* ==================== BIRTHDAY SURPRISE BUTTON ==================== */}
{collectedStars.length === 5 && (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="mx-auto mt-10 max-w-5xl rounded-[30px] border-2 border-white bg-white/70 p-8 text-center shadow-xl backdrop-blur-sm"
  >
    <motion.div
      animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="text-6xl"
    >
      🎁
    </motion.div>

    <h2 className="mt-5 text-3xl font-black text-[#527895]">
      One Last Surprise Awaits! 💙
    </h2>

    <p className="mx-auto mt-3 max-w-xl leading-7 text-[#887C70]">
      You've collected all the stars and discovered our memories.
      But there's one more special gift waiting just for you...
    </p>

    <button
      onClick={() => setShowBirthday(true)}
      className="mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#82B8E5] to-[#659FCE] px-9 py-4 font-bold text-white shadow-lg transition hover:scale-105"
    >
      Open Your Birthday Surprise
      <span className="text-xl">🎂</span>
    </button>
  </motion.div>
)}




      {/* ==================== GAME INSTRUCTIONS ==================== */}

      <div className="mx-auto mt-7 max-w-5xl text-center">
        <h2 className="text-2xl font-black text-[#527895]">
          A Little Adventure Awaits! ✨
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#887C70]">
          Collect magical stars and discover the beautiful memories
          hidden in our little world.
        </p>

        <button
          onClick={onComplete}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#82B8E5] px-9 py-4 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#659FCE]"
        >
          Start Exploring <Heart size={18} fill="white" />
        </button>
      </div>




{/* ==================== MEMORY POPUP ==================== */}
{selectedMemory !== null && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#36536B]/70 p-5 backdrop-blur-md">
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[30px] bg-[#FFF9EF] p-6 shadow-2xl sm:p-8"
    >
      <button
        onClick={() => setSelectedMemory(null)}
        className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#887C70] shadow"
      >
        ✕
      </button>

      <div className="text-center">
        <div className="text-4xl">💌</div>

        <p className="mt-3 text-xs font-bold tracking-[0.25em] text-[#91AEC5]">
          MEMORY {memories[selectedMemory].number}
        </p>

        <h2 className="mt-2 text-3xl font-black text-[#527895]">
          {memories[selectedMemory].title}
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg"
      >
        {memories[selectedMemory].image ? (
          <img
            src={memories[selectedMemory].image}
            alt={memories[selectedMemory].title}
            className="max-h-80 w-full object-cover"
          />
        ) : (
          <div className="flex h-64 items-center justify-center bg-[#E8F3FC] text-7xl">
            🧸
          </div>
        )}
      </motion.div>

      <div className="mt-6 text-center">
        <p className="text-base leading-8 text-[#887C70]">
          {memories[selectedMemory].description}
        </p>

        <div className="mt-5 text-3xl">🧸 💙 🧸</div>

        <p className="mt-3 text-sm font-semibold italic text-[#91AEC5]">
  {memories[selectedMemory].message}
</p>
      </div>

      <button
        onClick={() => setSelectedMemory(null)}
        className="mt-7 w-full rounded-full bg-[#82B8E5] px-8 py-4 font-bold text-white shadow-lg transition hover:scale-[1.02] hover:bg-[#659FCE]"
      >
        Back to Our Memories 💙
      </button>
    </motion.div>
  </div>
)}



    </main>
  );
}
