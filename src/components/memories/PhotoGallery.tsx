
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, Camera } from "lucide-react";

const photos = [
  {
    image: "/memories/memory-01.jpg",
    title: "Our Beginning 💙",
    caption: "The beginning of my favourite story.",
  },
  {
    image: "/memories/memory-02.jpg",
    title: "Cute Moments 🧸",
    caption: "Every little moment with you is special.",
  },
  {
    image: "/memories/memory-03.jpg",
    title: "Forever Us ❤️",
    caption: "My favourite place is beside you.",
  },
];

export default function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section className="mx-auto mt-10 w-full max-w-4xl rounded-[35px] border-4 border-white bg-gradient-to-br from-[#EAF5FF] to-[#FFF0D9] p-6 shadow-xl sm:p-10">

      {/* ==================== GALLERY HEADER ==================== */}
      <div className="mb-8 text-center">
        <Camera className="mx-auto mb-3 text-[#82B8E5]" size={35} />

        <h2 className="text-3xl font-black text-[#527895]">
          Our Little Gallery 📸
        </h2>

        <p className="mt-3 text-sm text-[#887C70]">
          Little moments, endless memories. 💙
        </p>
      </div>

      {/* ==================== PHOTO GRID ==================== */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.image}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setSelectedPhoto(index)}
            className="overflow-hidden rounded-3xl border-4 border-white bg-white text-left shadow-lg"
          >
            <img
              src={photo.image}
              alt={photo.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold text-[#527895]">
                {photo.title}
              </h3>

              <p className="mt-2 text-xs text-[#91AEC5]">
                Tap to view ❤️
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* ==================== FULL SCREEN PHOTO VIEW ==================== */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#243B53]/90 p-4 backdrop-blur-md"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.7, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: 40 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border-4 border-white bg-white shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#527895] shadow-lg"
                aria-label="Close photo"
              >
                <X />
              </button>

              <img
                src={photos[selectedPhoto].image}
                alt={photos[selectedPhoto].title}
                className="max-h-[65vh] w-full object-contain"
              />

              <div className="p-6 text-center">
                <h3 className="text-2xl font-black text-[#527895]">
                  {photos[selectedPhoto].title}
                </h3>

                <p className="mt-3 text-sm text-[#887C70]">
                  {photos[selectedPhoto].caption}
                </p>

                <Heart
                  className="mx-auto mt-4 text-pink-400"
                  fill="currentColor"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
