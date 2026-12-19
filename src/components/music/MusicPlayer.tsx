
"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, Music2 } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  /* ==================== PLAY / PAUSE MUSIC ==================== */
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Music playback failed:", error);
        setIsPlaying(false);
      }
    }
  };

  /* ==================== VOLUME CONTROL ==================== */
  const changeVolume = (newVolume: number) => {
    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/happy-birthday.mp3"
        preload="auto"
        onEnded={() => setIsPlaying(false)}
      />

      {/* ==================== MUSIC PLAYER UI ==================== */}
      <div className="fixed bottom-5 right-5 z-[100] flex items-center gap-3 rounded-full border border-white/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5FF] text-[#659FCE]">
          <Music2 size={20} />
        </div>

        <div className="hidden sm:block">
          <p className="text-xs font-black text-[#527895]">
            Happy Birthday
          </p>
          <p className="text-[10px] text-[#91AEC5]">
            A little birthday music 💙
          </p>
        </div>

        <button
          onClick={toggleMusic}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#82B8E5] text-white shadow transition hover:scale-110"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Pause size={19} /> : <Play size={19} />}
        </button>

        <Volume2 size={18} className="text-[#82B8E5] hidden sm:block" />

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => changeVolume(Number(event.target.value))}
          className="hidden w-20 cursor-pointer accent-[#82B8E5] sm:block"
          aria-label="Music volume"
        />
      </div>
    </>
  );
}
