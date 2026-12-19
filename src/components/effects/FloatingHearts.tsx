
"use client";

import { motion } from "framer-motion";

const floatingItems = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: (index % 10) * 0.6,
  duration: 7 + (index % 5),
  size: 18 + (index % 4) * 5,
  emoji: ["💙", "💕", "✨", "🤍", "💗"][index % 5],
}));

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[40] overflow-hidden">
      {floatingItems.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: "-110vh",
            opacity: [0, 0.9, 0.9, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: item.left,
            bottom: "-40px",
            fontSize: item.size,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
