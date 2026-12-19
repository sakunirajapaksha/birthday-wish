
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, Gift, RotateCcw, X } from "lucide-react";

/* ==================== SURPRISE CARD DATA ==================== */
const surpriseItems = [
  {
    id: "gift",
    title: "A Special Gift!",
    emoji: "🎁",
    message: "A little gift filled with all my love, just for you!",
    image: "/memories/gift.jpg",
    color: "from-sky-200 to-blue-300",
  },
  {
    id: "kiss",
    title: "A Sweet Kiss!",
    emoji: "💋",
    message: "Sending you a million kisses! Mwahhh! ❤️",
    color: "from-pink-200 to-rose-300",
  },
  {
    id: "highfive",
    title: "High Five!",
    emoji: "🖐️",
    message: "You're my favourite teammate. High five, my love!",
    color: "from-amber-100 to-yellow-300",
  },
  {
    id: "hug",
    title: "A Big Hug!",
    emoji: "🤗",
    message: "Come here! Sending you the biggest warmest hug ever!",
    color: "from-purple-200 to-indigo-300",
  },
];

/* ==================== SHUFFLE CARDS ==================== */
function shuffleCards() {
  return [...surpriseItems].sort(() => Math.random() - 0.5);
}

export default function RelationshipTimeline() {
  const [cards, setCards] = useState(shuffleCards);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const selectedItem = cards.find(
    (item) => item.id === selectedCard
  );

  const resetGame = () => {
    setCards(shuffleCards());
    setSelectedCard(null);
  };

  return (
    <section className="mx-auto mt-10 w-full max-w-4xl rounded-[35px] border-4 border-white bg-gradient-to-br from-[#EAF5FF] to-[#FFF0D9] p-6 shadow-xl sm:p-10">

      {/* ==================== HEADER ==================== */}
      <div className="mb-10 text-center">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-4 inline-flex rounded-full bg-white p-5 text-pink-400 shadow-md"
        >
          <Heart size={32} fill="currentColor" />
        </motion.div>

        <h2 className="text-3xl font-black text-slate-800">
          Your Little Birthday Gift 💕
        </h2>

        <p className="mt-3 text-slate-500">
          Pick one card and discover your surprise!
        </p>

        <p className="mt-2 text-sm font-semibold text-sky-500">
          Choose carefully, my love! 🧸
        </p>
      </div>

      {/* ==================== MYSTERY CARDS ==================== */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
        {cards.map((card, index) => {
          const isSelected = selectedCard === card.id;

          return (
            <motion.button
              key={card.id}
              disabled={selectedCard !== null}
              onClick={() => setSelectedCard(card.id)}
              whileHover={!selectedCard ? { y: -8, scale: 1.04 } : {}}
              whileTap={!selectedCard ? { scale: 0.95 } : {}}
              className="relative aspect-[3/4] w-full"
            >
              <motion.div
                className="relative h-full w-full"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: isSelected ? 180 : 0 }}
                transition={{ duration: 0.7 }}
              >
                {/* CARD FRONT */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br from-sky-300 to-blue-500 shadow-lg"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Sparkles className="absolute left-4 top-4 text-white/80" size={20} />

                  <Heart
                    size={48}
                    className="mb-4 text-white"
                    fill="white"
                  />

                  <span className="text-4xl font-black text-white">
                    ?
                  </span>

                  <span className="mt-5 rounded-full bg-white/25 px-4 py-2 text-xs font-bold text-white">
                    CARD {index + 1}
                  </span>

                  <span className="absolute bottom-4 text-xs font-semibold text-white">
                    Tap to reveal 💙
                  </span>
                </div>

                {/* CARD BACK - ONLY SELECTED CARD */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br ${card.color} p-3 shadow-lg`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <span className="text-5xl">{card.emoji}</span>
                  <p className="mt-3 text-center text-sm font-black text-slate-800">
                    {card.title}
                  </p>
                </div>
              </motion.div>
            </motion.button>
          );
        })}
      </div>

      {/* ==================== SELECTED SURPRISE ==================== */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 25 }}
            className="mt-8 rounded-3xl border-2 border-white bg-white/80 p-6 text-center shadow-lg"
          >
            <div className="mb-3 text-5xl">
              {selectedItem.emoji}
            </div>

            <h3 className="text-2xl font-black text-slate-800">
              {selectedItem.title}
            </h3>

            <p className="mt-3 leading-relaxed text-slate-600">
              {selectedItem.message}
            </p>

            {/* GIFT PHOTO */}
            {selectedItem.id === "gift" && (
              <img
                src={selectedItem.image}
                alt="Your special birthday gift"
                className="mx-auto mt-5 max-h-72 w-full max-w-sm rounded-2xl object-cover shadow-md"
              />
            )}

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={resetGame}
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 font-bold text-white shadow-md transition hover:bg-sky-600"
              >
                <RotateCcw size={17} />
                Pick Again
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== FOOTER ==================== */}
      <p className="mt-8 text-center text-sm font-medium text-slate-400">
        Made with endless love, just for you. 💙
      </p>

    </section>
  );
}
