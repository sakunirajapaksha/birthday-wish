
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Heart, Sparkles } from "lucide-react";

export default function BirthdayCountdown() {
  const birthdayDate = new Date("2026-12-21T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [birthdayStarted, setBirthdayStarted] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = birthdayDate - now;

      if (difference <= 0) {
        setBirthdayStarted(true);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [birthdayDate]);

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="mx-auto mt-10 w-full max-w-2xl rounded-[35px] border-4 border-white bg-gradient-to-br from-[#EAF5FF] to-[#FFF0D9] p-7 text-center shadow-xl sm:p-10">

      <motion.div
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mb-4 flex justify-center"
      >
        <Clock size={38} className="text-[#82B8E5]" />
      </motion.div>

      <p className="text-xs font-bold tracking-[0.3em] text-[#91AEC5]">
        THE SPECIAL DAY
      </p>

      <h2 className="mt-3 text-3xl font-black text-[#527895]">
        Birthday Countdown 🎂
      </h2>

      {birthdayStarted ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-8"
        >
          <p className="text-3xl font-black text-[#527895]">
            Happy Birthday, My Love! ❤️
          </p>
          <p className="mt-3 text-[#887C70]">
            Today is your special day! 🧸💙
          </p>
        </motion.div>
      ) : (
        <>
          <p className="mt-3 text-sm text-[#887C70]">
            Every second brings us closer to your special day.
          </p>

          <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4">
            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white bg-white/80 p-3 shadow-md sm:p-5"
              >
                <motion.p
                  key={item.value}
                  initial={{ opacity: 0.4, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-black text-[#527895] sm:text-4xl"
                >
                  {String(item.value).padStart(2, "0")}
                </motion.p>

                <p className="mt-2 text-[10px] font-bold text-[#91AEC5] sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-7 flex items-center justify-center gap-3 text-pink-400">
        <Heart size={18} fill="currentColor" />
        <Sparkles size={22} />
        <Heart size={18} fill="currentColor" />
      </div>

      <p className="mt-3 text-sm italic text-[#91AEC5]">
        Counting every moment until I celebrate you! 💙
      </p>
    </section>
  );
}
