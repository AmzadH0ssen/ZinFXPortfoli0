"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";

const shapes = [
  { size: 80, x: "10%", y: "20%", delay: 0, type: "circle" },
  { size: 60, x: "80%", y: "15%", delay: 0.2, type: "square" },
  { size: 40, x: "70%", y: "70%", delay: 0.4, type: "triangle" },
  { size: 100, x: "15%", y: "75%", delay: 0.6, type: "circle" },
  { size: 50, x: "85%", y: "50%", delay: 0.3, type: "hexagon" },
  { size: 30, x: "50%", y: "10%", delay: 0.5, type: "square" },
  { size: 70, x: "30%", y: "60%", delay: 0.1, type: "circle" },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const yy = (e.clientY / window.innerHeight - 0.5) * 2;
    setMousePos({ x, y: yy });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(35,83,71,0.15)_0%,_transparent_70%)]" />

      {/* Floating shapes */}
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10 pointer-events-none"
          style={{
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            x: mousePos.x * (15 + i * 5),
            y: mousePos.y * (15 + i * 5),
          }}
          transition={{ type: "spring", stiffness: 30, damping: 20 }}
        >
          <motion.div
            className="w-full h-full border border-zinfx-mint/30"
            style={{
              borderRadius:
                shape.type === "circle"
                  ? "50%"
                  : shape.type === "square"
                  ? "8px"
                  : shape.type === "triangle"
                  ? "0"
                  : "4px",
              clipPath:
                shape.type === "triangle"
                  ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                  : shape.type === "hexagon"
                  ? "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)"
                  : undefined,
              background:
                shape.type === "circle"
                  ? "radial-gradient(circle, rgba(142,182,155,0.15), transparent)"
                  : "rgba(142,182,155,0.05)",
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: { duration: 20 + i * 5, repeat: Infinity, ease: "linear" },
              scale: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        </motion.div>
      ))}

      {/* Content */}
      <motion.div style={{ opacity, y }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-zinfx-mint text-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-zinfx-mint animate-pulse" />
          Available for new projects
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-6"
        >
          <span className="text-zinfx-white">Creative Design</span>
          <br />
          <span className="gradient-text">Powered by Passion</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl text-zinfx-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          <span className="text-zinfx-mint font-semibold">Amzad Hossain</span>{" "}
          brings{" "}
          <span className="text-zinfx-white/80 font-medium">1.5 years of professional experience</span>{" "}
          to every pixel. At ZinFX, we turn bold ideas into stunning visual realities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(142,182,155,0.3)]"
          >
            <Eye size={20} />
            View Work
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-zinfx-medium text-zinfx-white/80 font-medium rounded-xl hover:border-zinfx-mint/50 hover:text-zinfx-mint transition-all duration-300"
          >
            Get a Quote
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "1.5+", label: "Years Experience" },
            { value: "80+", label: "Projects Done" },
            { value: "50+", label: "Happy Clients" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-bold text-zinfx-mint">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinfx-white/40 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinfx-darkest to-transparent" />
    </section>
  );
}
