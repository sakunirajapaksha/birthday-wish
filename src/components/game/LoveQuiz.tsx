"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, RefreshCw } from "lucide-react";

/* ==================== QUIZ QUESTIONS ==================== */
const questions = [
  {
    question: "Who is Sudu's favourite person? 🧸",
    options: ["Her best friend", "Sudu Mahaththaya ❤️", "Her cat", "Nobody"],
    answer: 1,
    correct: "Of course! Sudu Mahaththaya is her whole world! 💙",
    wrong: "Oops! Try again, Doodoo! 🥺",
  },
  {
    question: "What makes Sudu happiest? 🥰",
    options: ["Shopping", "Sleeping", "Being with Sudu Mahaththaya", "Eating"],
    answer: 2,
    correct: "Aww! Every moment together is special! ❤️",
    wrong: "Think about your favourite person! 💕",
  },
  {
    question: "What is Sudu and Sudu Mahaththaya's favourite thing? 💗",
    options: ["Creating memories", "Arguing", "Being apart", "Watching TV"],
    answer: 0,
    correct: "Yes! More beautiful memories together! ✨",
    wrong: "Nooo! Think about your little adventures! 🧸",
  },
  {
    question: "What does Sudu wish for? 🌙",
    options: [
      "A new phone",
      "A big house",
      "More adventures together",
      "A vacation alone",
    ],
    answer: 2,
    correct: "Forever adventures with Sudu Mahaththaya! 💙",
    wrong: "Hint: It includes both of you! 🥹",
  },
  {
    question: "How long does Sudu want to love Sudu Mahaththaya? 💍",
    options: ["One day", "One year", "Forever", "One month"],
    answer: 2,
    correct: "FOREVER AND EVER! ❤️",
    wrong: "There is only one right answer! ♾️",
  },
];

export default function LoveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.answer;

  /* ==================== SELECT ANSWER ==================== */
  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === question.answer) {
      setScore((previous) => previous + 1);
    }
  };

  /* ==================== NEXT QUESTION ==================== */
  const nextQuestion = () => {
    if (currentQuestion === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    }
  };

  /* ==================== RESTART QUIZ ==================== */
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setFinished(false);
  };

  return (
    <section className="mx-auto mt-10 w-full max-w-3xl rounded-[35px] border-4 border-white bg-gradient-to-br from-[#EAF5FF] to-[#FFF0D9] p-6 shadow-xl sm:p-10">
      {/* ==================== QUIZ HEADER ==================== */}
      <div className="mb-8 text-center">
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-3 inline-flex rounded-full bg-white p-4 text-pink-400 shadow-md"
        >
          <Heart size={30} fill="currentColor" />
        </motion.div>

        <h2 className="text-3xl font-black text-slate-800">
          How Well Do You Know Sudu Mahaththaya? 💌
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Let's see how much you know about your favourite girl!
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="space-y-6"
          >
            {/* ==================== PROGRESS ==================== */}
            <div>
              <div className="mb-2 flex justify-between text-sm font-bold text-slate-500">
                <span>
                  Question {currentQuestion + 1} / {questions.length}
                </span>
                <span>Score: {score} ❤️</span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white">
                <motion.div
                  className="h-full rounded-full bg-pink-400"
                  animate={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* ==================== QUESTION ==================== */}
            <h3 className="text-center text-xl font-bold text-slate-800">
              {question.question}
            </h3>

            {/* ==================== ANSWER OPTIONS ==================== */}
            <div className="grid gap-3">
              {question.options.map((option, index) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`rounded-2xl border-2 p-4 text-left font-semibold transition ${
                    selectedAnswer === index
                      ? index === question.answer
                        ? "border-green-400 bg-green-100 text-green-700"
                        : "border-red-300 bg-red-100 text-red-600"
                      : selectedAnswer !== null && index === question.answer
                        ? "border-green-400 bg-green-100 text-green-700"
                        : "border-white bg-white/80 text-slate-700 hover:border-pink-200"
                  }`}
                >
                  <span className="mr-3">{String.fromCharCode(65 + index)}.</span>
                  {option}
                </motion.button>
              ))}
            </div>

            {/* ==================== ANSWER FEEDBACK ==================== */}
            {selectedAnswer !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl p-4 text-center font-bold ${
                  isCorrect
                    ? "bg-green-100 text-green-700"
                    : "bg-pink-100 text-pink-600"
                }`}
              >
                {isCorrect ? question.correct : question.wrong}
              </motion.div>
            )}

            {/* ==================== NEXT BUTTON ==================== */}
            {selectedAnswer !== null && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={nextQuestion}
                className="w-full rounded-2xl bg-slate-800 py-4 font-bold text-white shadow-lg transition hover:bg-slate-700"
              >
                {currentQuestion === questions.length - 1
                  ? "See My Final Score 💙"
                  : "Next Question →"}
              </motion.button>
            )}
          </motion.div>
        ) : (
          /* ==================== QUIZ RESULT ==================== */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 text-center"
          >
            <Sparkles size={45} className="mx-auto mb-4 text-yellow-400" />

            <h3 className="text-3xl font-black text-slate-800">
              Quiz Completed! 🎉
            </h3>

            <p className="mt-4 text-5xl font-black text-pink-500">
              {score} / {questions.length}
            </p>

            <p className="mt-4 text-lg font-semibold text-slate-600">
              {score === 5
                ? "Perfect! Sudu is so lucky to have you! ❤️"
                : score >= 3
                  ? "Aww! You know Sudu pretty well! 🥰"
                  : "There is still so much to learn about Sudu! 💙"}
            </p>

            <p className="mt-3 text-sm text-slate-500">
              No matter the score, you will always have her heart. 🧸
            </p>

            <button
              onClick={restartQuiz}
              className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-slate-800 px-7 py-4 font-bold text-white transition hover:bg-slate-700"
            >
              <RefreshCw size={18} />
              Play Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}