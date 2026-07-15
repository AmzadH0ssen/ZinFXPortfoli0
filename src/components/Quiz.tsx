"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";

interface QuizQuestion {
  question: string;
  options: { label: string; style: string; icon: string }[];
}

const questions: QuizQuestion[] = [
  {
    question: "How would you describe your ideal brand vibe?",
    options: [
      { label: "Clean & Minimalist", style: "minimalist", icon: "◻" },
      { label: "Bold & Energetic", style: "bold", icon: "◆" },
      { label: "Elegant & Luxurious", style: "luxury", icon: "◇" },
      { label: "Fun & Playful", style: "playful", icon: "◎" },
    ],
  },
  {
    question: "Which color palette speaks to you?",
    options: [
      { label: "Monochrome & Neutral", style: "minimalist", icon: "⬤" },
      { label: "Vibrant & Contrasting", style: "bold", icon: "⬤" },
      { label: "Gold & Deep Tones", style: "luxury", icon: "⬤" },
      { label: "Pastel & Soft", style: "playful", icon: "⬤" },
    ],
  },
  {
    question: "Pick a typography style you love:",
    options: [
      { label: "Thin Sans-Serif", style: "minimalist", icon: "Aa" },
      { label: "Heavy Display Font", style: "bold", icon: "Aa" },
      { label: "Classic Serif", style: "luxury", icon: "Aa" },
      { label: "Rounded & Friendly", style: "playful", icon: "Aa" },
    ],
  },
  {
    question: "Which brand identity resonates most with you?",
    options: [
      { label: "Apple / Muji", style: "minimalist", icon: "▣" },
      { label: "Red Bull / Nike", style: "bold", icon: "▣" },
      { label: "Chanel / Rolex", style: "luxury", icon: "▣" },
      { label: "Innocent / Slack", style: "playful", icon: "▣" },
    ],
  },
];

const results: Record<string, { title: string; description: string; keywords: string[] }> = {
  minimalist: {
    title: "Minimalist Modern",
    description:
      "Your brand thrives on simplicity, whitespace, and purposeful design. Clean lines and restrained palettes let your message shine.",
    keywords: ["Clean", "Sophisticated", "Timeless", "Focused"],
  },
  bold: {
    title: "Bold & Dynamic",
    description:
      "Your brand is unapologetic and powerful. High contrast, strong typography, and impactful visuals command attention.",
    keywords: ["Powerful", "Energetic", "Confident", "Memorable"],
  },
  luxury: {
    title: "Elegant Luxury",
    description:
      "Your brand exudes refinement and exclusivity. Rich textures, serif typography, and a muted palette communicate prestige.",
    keywords: ["Refined", "Exclusive", "Premium", "Classic"],
  },
  playful: {
    title: "Fun & Creative",
    description:
      "Your brand radiates warmth and approachability. Rounded shapes, friendly colors, and whimsical elements connect with people.",
    keywords: ["Friendly", "Approachable", "Creative", "Joyful"],
  },
};

export default function Quiz({ onComplete }: { onComplete?: (result: string) => void }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [direction, setDirection] = useState(1);

  const handleAnswer = (style: string) => {
    const updated = [...answers, style];
    setAnswers(updated);

    if (current < questions.length - 1) {
      setDirection(1);
      setCurrent(current + 1);
    } else {
      const counts: Record<string, number> = {};
      updated.forEach((s) => {
        counts[s] = (counts[s] || 0) + 1;
      });
      const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setResult(winner);
      onComplete?.(results[winner].title);
    }
  };

  const reset = () => {
    setCurrent(0);
    setAnswers([]);
    setResult(null);
  };

  const goBack = () => {
    if (current > 0) {
      setDirection(-1);
      setAnswers((prev) => prev.slice(0, -1));
      setCurrent(current - 1);
    }
  };

  const r = result ? results[result] : null;

  return (
    <section id="quiz" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-zinfx-mint text-sm mb-4">
            <Sparkles size={14} />
            Brand Quiz
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinfx-white mb-4">
            Discover Your <span className="gradient-text">Brand Style</span>
          </h2>
          <p className="text-zinfx-white/50 max-w-xl mx-auto">
            Answer 4 quick questions to uncover your ideal brand identity. Your results will be sent with your inquiry.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 md:p-10"
        >
          {!result ? (
            <>
              {/* Progress */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm text-zinfx-white/40">
                  Question {current + 1} of {questions.length}
                </span>
                <div className="flex gap-1.5">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i <= current ? "bg-zinfx-mint w-8" : "bg-zinfx-medium w-4"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  initial={{ x: direction * 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction * -50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-semibold text-zinfx-white mb-6">
                    {questions[current].question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {questions[current].options.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => handleAnswer(opt.style)}
                        className="flex items-center gap-4 p-4 rounded-xl border border-zinfx-medium/40 hover:border-zinfx-mint/50 hover:bg-zinfx-mint/5 text-left transition-all duration-300 group"
                      >
                        <span className="text-2xl text-zinfx-mint/60 group-hover:text-zinfx-mint transition-colors">
                          {opt.icon}
                        </span>
                        <span className="text-sm text-zinfx-white/80 group-hover:text-zinfx-white transition-colors">
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {current > 0 && (
                <button
                  onClick={goBack}
                  className="mt-6 flex items-center gap-2 text-sm text-zinfx-white/40 hover:text-zinfx-mint transition-colors"
                >
                  <ArrowLeft size={14} />
                  Previous
                </button>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-zinfx-mint/10 border border-zinfx-mint/30 flex items-center justify-center mx-auto mb-6">
                <Sparkles size={28} className="text-zinfx-mint" />
              </div>
              <h3 className="text-2xl font-bold gradient-text mb-3">{r?.title}</h3>
              <p className="text-zinfx-white/60 max-w-md mx-auto mb-6">{r?.description}</p>

              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {r?.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-4 py-1.5 rounded-full glass text-zinfx-mint text-sm"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all"
                >
                  Send My Results
                  <ArrowRight size={16} />
                </a>
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm text-zinfx-white/50 hover:text-zinfx-mint transition-colors"
                >
                  <RotateCcw size={14} />
                  Retake Quiz
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
