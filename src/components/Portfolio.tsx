"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Filter } from "lucide-react";
import { useApp } from "@/lib/store";
import BeforeAfterSlider from "./BeforeAfterSlider";

const categories = ["All", "Logo & Branding", "Social Media", "UI/UX", "Print Design"];

export default function Portfolio() {
  const { portfolio } = useApp();
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? portfolio
      : portfolio.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-zinfx-mint text-sm mb-4">
            <Filter size={14} />
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinfx-white mb-4">
            Portfolio <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-zinfx-white/50 max-w-xl mx-auto">
            A curated selection of projects spanning branding, UI/UX, social media, and print design.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-zinfx-mint text-zinfx-darkest shadow-[0_0_20px_rgba(142,182,155,0.2)]"
                  : "glass text-zinfx-white/60 hover:text-zinfx-mint hover:border-zinfx-mint/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-xl overflow-hidden glass card-hover cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-zinfx-darkest/90 via-zinfx-darkest/40 to-transparent transition-opacity duration-400 ${
                    hoveredId === item.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <motion.div
                      initial={false}
                      animate={
                        hoveredId === item.id
                          ? { y: 0, opacity: 1 }
                          : { y: 20, opacity: 0 }
                      }
                      transition={{ duration: 0.3 }}
                    >
                      <span className="inline-block px-3 py-1 rounded-full bg-zinfx-mint/20 border border-zinfx-mint/30 text-zinfx-mint text-xs font-medium mb-3">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-zinfx-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinfx-white/60 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-zinfx-mint text-sm font-medium">
                        View Project
                        <ExternalLink size={14} />
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Featured badge */}
                {item.featured && (
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-zinfx-mint text-zinfx-darkest text-xs font-bold">
                    Featured
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Before / After section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-zinfx-white mb-4">
            Before & <span className="gradient-text">After</span>
          </h3>
          <p className="text-center text-zinfx-white/50 max-w-xl mx-auto mb-12">
            Drag the slider to see the transformation. Real results from real projects.
          </p>

          <div className="max-w-3xl mx-auto">
            <BeforeAfterSlider
              beforeImage="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop"
              afterImage="https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&h=600&fit=crop"
              beforeLabel="Original"
              afterLabel="Redesigned"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
