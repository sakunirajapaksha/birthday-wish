
"use client";

import { useState } from "react";
import WelcomeScreen from "../components/welcome/WelcomeScreen";
import GameScreen from "../components/game/GameScreen";
import MusicPlayer from "../components/music/MusicPlayer";
import FloatingHearts from "../components/effects/FloatingHearts";
import { AnimatePresence, motion } from "framer-motion";
import IntroVideo from "../components/welcome/IntroVideo";

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);
  /* ==================== INTRO VIDEO STATE ==================== */
const [introCompleted, setIntroCompleted] = useState(false);

  return (
    <>
      {/* ==================== GLOBAL FLOATING HEARTS ==================== */}
      <FloatingHearts />

      {/* ==================== INTRO VIDEO SCREEN ==================== */}
{!introCompleted && (
  <IntroVideo onComplete={() => setIntroCompleted(true)} />
)}

{/* ==================== MAIN SCREEN WITH SMOOTH TRANSITIONS ==================== */}
{introCompleted && (
  <AnimatePresence mode="wait">
  {!gameStarted ? (
    <motion.div
      key="welcome"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <WelcomeScreen onStart={() => setGameStarted(true)} />
    </motion.div>
  ) : (
    <motion.div
      key="game"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
    >
      <GameScreen
        onComplete={() => alert("Next adventure unlocked! 💙")}
      />
    </motion.div>
  )}
  </AnimatePresence>
)}


      

      {/* ==================== GLOBAL MUSIC PLAYER ==================== */}
      <MusicPlayer />
    </>
  );
}
