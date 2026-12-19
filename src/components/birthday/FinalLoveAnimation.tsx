
"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

export default function FinalLoveAnimation() {
  return (
    <section className="relative mx-auto mt-10 w-full max-w-5xl overflow-hidden rounded-[32px] border border-sky-200 bg-gradient-to-b from-[#d9edff] via-[#eaf4ff] to-[#fff0df] p-4 shadow-2xl sm:p-7">

      {/* ==================== ANIMATION SCENE ==================== */}
      <div className="relative overflow-hidden rounded-[25px] bg-[#b9dafa]">

        <svg
          viewBox="0 0 800 440"
          className="block w-full"
          role="img"
          aria-label="Cute animated couple riding a red motorcycle"
        >
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#91c8f5" />
              <stop offset="100%" stopColor="#f8dcbf" />
            </linearGradient>

            <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#526579" />
              <stop offset="100%" stopColor="#263747" />
            </linearGradient>

            <clipPath id="sceneClip">
              <rect width="800" height="440" rx="24" />
            </clipPath>
          </defs>

          <g clipPath="url(#sceneClip)">

            {/* ==================== SKY ==================== */}
            <rect width="800" height="440" fill="url(#sky)" />

            {/* SUN */}
            <motion.circle
              cx="650"
              cy="85"
              r="43"
              fill="#fff0bd"
              animate={{ scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ transformOrigin: "650px 85px" }}
            />

            {/* CLOUDS */}
            <motion.g
              fill="#fff"
              opacity=".8"
              animate={{ x: [0, 35, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <ellipse cx="140" cy="85" rx="55" ry="17" />
              <ellipse cx="170" cy="73" rx="35" ry="22" />
              <ellipse cx="480" cy="65" rx="60" ry="15" />
              <ellipse cx="515" cy="54" rx="35" ry="21" />
            </motion.g>

            {/* ==================== MOUNTAINS ==================== */}
            <path
              d="M0 250 L130 90 L240 220 L370 80 L530 240 L650 110 L800 245 L800 350 L0 350Z"
              fill="#7999a5"
            />

            <path
              d="M130 90 L95 135 L130 125 L155 143 L170 117Z"
              fill="#f5f5ed"
            />

            <path
              d="M370 80 L325 135 L365 120 L390 140 L415 113Z"
              fill="#f5f5ed"
            />

            <path
              d="M0 270 Q120 180 240 265 T480 260 T800 250 L800 370 L0 370Z"
              fill="#537f78"
            />

            {/* ==================== MOVING TREES ==================== */}
            <motion.g
              animate={{ x: [0, -150] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[0, 150, 300, 450, 600, 750, 900].map((x, i) => (
                <g key={i} transform={`translate(${x},0)`}>
                  <rect
                    x="25"
                    y="260"
                    width="12"
                    height="100"
                    fill="#705442"
                  />
                  <path
                    d="M31 150 L-5 275 L67 275Z"
                    fill="#285d50"
                  />
                  <path
                    d="M31 190 L-12 310 L75 310Z"
                    fill="#34745c"
                  />
                </g>
              ))}
            </motion.g>

            {/* ==================== ROAD ==================== */}
            <path
              d="M0 330 Q400 280 800 330 L800 440 L0 440Z"
              fill="url(#road)"
            />

            {/* MOVING ROAD LINES */}
            <motion.g
              fill="#f8e8ba"
              animate={{ x: [0, -200] }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[0, 200, 400, 600, 800, 1000].map((x, i) => (
                <rect
                  key={i}
                  x={x}
                  y="370"
                  width="90"
                  height="7"
                  rx="4"
                />
              ))}
            </motion.g>

            {/* ==================== BIKE SHADOW ==================== */}
            <motion.ellipse
              cx="400"
              cy="366"
              rx="190"
              ry="17"
              fill="#152432"
              opacity=".35"
              animate={{ scaleX: [1, 0.9, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />

            {/* ==================== MOTORCYCLE AND COUPLE ==================== */}
            <motion.g
              animate={{
                x: [-8, 8, -8],
                y: [0, -7, 0],
                rotate: [-0.8, 0.8, -0.8],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                transformBox: "view-box",
                transformOrigin: "center",
              }}
            >

              {/* REAR WHEEL */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }}
              >
                <circle cx="285" cy="325" r="48" fill="#171b23" />
                <circle cx="285" cy="325" r="34" fill="#b8c4ce" />
                <circle cx="285" cy="325" r="25" fill="#384956" />
                <circle cx="285" cy="325" r="7" fill="#e8edf2" />
                <path
                  d="M285 291V359 M251 325H319 M261 301L309 349 M309 301L261 349"
                  stroke="#dce5eb"
                  strokeWidth="3"
                />
              </motion.g>

              {/* FRONT WHEEL */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }}
              >
                <circle cx="540" cy="325" r="48" fill="#171b23" />
                <circle cx="540" cy="325" r="34" fill="#b8c4ce" />
                <circle cx="540" cy="325" r="25" fill="#384956" />
                <circle cx="540" cy="325" r="7" fill="#e8edf2" />
                <path
                  d="M540 291V359 M506 325H574 M516 301L564 349 M564 301L516 349"
                  stroke="#dce5eb"
                  strokeWidth="3"
                />
              </motion.g>

              {/* BIKE BODY */}
              <path
                d="M285 300 L345 250 L450 252 L505 300 L455 320 L350 320Z"
                fill="#d91f35"
                stroke="#8c1024"
                strokeWidth="5"
              />

              {/* RED TANK */}
              <path
                d="M350 252 Q385 210 450 250 L445 280 L355 280Z"
                fill="#ef3046"
                stroke="#97152a"
                strokeWidth="4"
              />

              {/* BLACK LOWER BODY */}
              <path
                d="M345 280 L450 280 L475 310 L350 310Z"
                fill="#202b39"
              />

              {/* FRONT LIGHT */}
              <path
                d="M480 260 L520 275 L510 290 L475 280Z"
                fill="#fff0a8"
                stroke="#e4a94b"
                strokeWidth="3"
              />

              {/* HANDLE */}
              <path
                d="M475 255 L530 235 M470 255 L445 238"
                stroke="#252d38"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* EXHAUST */}
              <path
                d="M320 305 L265 315 L250 305"
                stroke="#9aa8b4"
                strokeWidth="10"
                strokeLinecap="round"
              />

              {/* ==================== RIDER ==================== */}
              <path
                d="M365 235 L385 170 L450 190 L470 252 L415 265Z"
                fill="#253c50"
                stroke="#172536"
                strokeWidth="4"
              />

              {/* RIDER HEAD */}
              <circle cx="395" cy="145" r="30" fill="#c98762" />

              {/* RIDER HAIR */}
              <path
                d="M366 145 Q365 105 405 110 Q440 115 427 150 L414 130 L391 135Z"
                fill="#25232b"
              />

              {/* RIDER HELMET */}
              <path
                d="M365 140 Q365 105 397 105 Q428 107 428 140 L415 146 L370 145Z"
                fill="#e52b40"
                stroke="#9d182d"
                strokeWidth="3"
              />

              {/* RIDER VISOR */}
              <path
                d="M374 140 Q400 125 423 140 L414 150 L378 150Z"
                fill="#263b50"
              />

              {/* RIDER ARMS */}
              <path
                d="M380 190 L350 240 L445 245 L425 200"
                fill="none"
                stroke="#c98762"
                strokeWidth="13"
                strokeLinecap="round"
              />

              {/* ==================== PASSENGER ==================== */}
              <path
                d="M430 185 Q470 155 500 200 L490 260 L445 255Z"
                fill="#e7a66d"
                stroke="#9d654d"
                strokeWidth="3"
              />

              {/* PASSENGER HEAD */}
              <circle cx="465" cy="145" r="28" fill="#d99873" />

              {/* PASSENGER HAIR */}
              <path
                d="M438 145 Q430 105 465 105 Q505 108 495 155 L485 135 L470 120 L450 150Z"
                fill="#34252a"
              />

              {/* HAIR FLOW */}
              <motion.path
                d="M480 125 Q525 115 520 165 Q510 180 500 185"
                fill="none"
                stroke="#34252a"
                strokeWidth="9"
                strokeLinecap="round"
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              />

              {/* PASSENGER ARM HUG */}
              <path
                d="M450 200 Q410 215 405 235"
                fill="none"
                stroke="#d99873"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* HEART */}
              <motion.path
                d="M475 205 C460 188 445 205 475 230 C505 205 490 188 475 205Z"
                fill="#ff5d79"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }}
              />

            </motion.g>

            {/* ==================== FLOATING HEARTS ==================== */}
            <motion.g
              fill="#ff5a7c"
              animate={{ y: [0, -25, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <path d="M150 180 C130 155 105 180 150 215 C195 180 170 155 150 180Z" />
            </motion.g>

            <motion.g
              fill="#ff7590"
              animate={{ y: [0, -30, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <path d="M650 210 C635 190 615 210 650 238 C685 210 665 190 650 210Z" />
            </motion.g>

            {/* SPARKLES */}
            {[220, 580, 730].map((x, i) => (
              <motion.text
                key={i}
                x={x}
                y={180 + i * 35}
                fontSize="25"
                animate={{
                  opacity: [0.2, 1, 0.2],
                  scale: [0.7, 1.3, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              >
                ✨
              </motion.text>
            ))}

          </g>
        </svg>

        {/* ANIMATION LABEL */}
        <div className="absolute bottom-3 left-0 right-0 text-center">
          <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-bold tracking-wider text-slate-700 shadow">
            OUR LITTLE ADVENTURE 💙
          </span>
        </div>
      </div>

      {/* ==================== LOVE MESSAGE ==================== */}
      <div className="relative z-10 px-2 py-8 text-center">

        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-4 flex justify-center gap-3 text-3xl"
        >
          🧸 ❤️ 🧸
        </motion.div>

        <Sparkles className="mx-auto mb-3 text-amber-500" />

        <h2 className="text-2xl font-black text-slate-800 sm:text-4xl">
          Every Road Is Beautiful
          <span className="mt-2 block text-sky-600">
            When I'm With You. 💙
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
          No matter where life takes us, I want every adventure,
          every little journey and every beautiful tomorrow
          to be with you.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 font-bold text-rose-500">
          <Heart size={18} fill="currentColor" />
          Forever Your Sudu Mahaththaya ❤️
          <Heart size={18} fill="currentColor" />
        </div>

      </div>
    </section>
  );
}
