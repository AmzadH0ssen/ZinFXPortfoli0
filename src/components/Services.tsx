"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Calculator } from "lucide-react";
import { useApp } from "@/lib/store";

const estimatorOptions = [
  { id: "logo", label: "Logo Design", price: 250 },
  { id: "brandGuide", label: "Brand Guidelines", price: 200 },
  { id: "businessCard", label: "Business Card", price: 50 },
  { id: "socialMedia", label: "Social Media Kit", price: 150 },
  { id: "uiux", label: "UI/UX Design", price: 500 },
  { id: "print", label: "Print Collateral", price: 120 },
  { id: "banner", label: "Banner / Ad Design", price: 80 },
  { id: "packaging", label: "Packaging Design", price: 300 },
];

export default function Services() {
  const { services } = useApp();
  const [selectedOptions, setSelectedOptions] = useState<string[]>(["logo"]);
  const [quantity, setQuantity] = useState(1);

  const toggleOption = (id: string) => {
    setSelectedOptions((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]
    );
  };

  const estimatedPrice = useMemo(() => {
    const base = selectedOptions.reduce((sum, id) => {
      const opt = estimatorOptions.find((o) => o.id === id);
      return sum + (opt?.price || 0);
    }, 0);
    const discount = quantity >= 3 ? 0.85 : quantity >= 2 ? 0.92 : 1;
    return Math.round(base * quantity * discount);
  }, [selectedOptions, quantity]);

  return (
    <section id="services" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-zinfx-mint text-sm mb-4">
            <Sparkles size={14} />
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinfx-white mb-4">
            Services & <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-zinfx-white/50 max-w-xl mx-auto">
            Professional design packages tailored to elevate your brand. Every project is crafted with precision.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative glass rounded-2xl p-6 card-hover flex flex-col group"
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold text-zinfx-white mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-zinfx-white/50 mb-4">
                  {service.description}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold text-zinfx-mint">
                    ${service.price}
                  </span>
                  <span className="text-sm text-zinfx-white/40">/project</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-zinfx-white/70">
                    <Check
                      size={16}
                      className="text-zinfx-mint mt-0.5 flex-shrink-0"
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="block text-center py-3 rounded-xl border border-zinfx-medium text-zinfx-white/70 font-medium hover:border-zinfx-mint/50 hover:text-zinfx-mint hover:bg-zinfx-mint/5 transition-all duration-300"
              >
                Get Started
              </a>

              {i === 1 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-zinfx-mint text-zinfx-darkest text-xs font-bold whitespace-nowrap">
                  Most Popular
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Cost estimator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass rounded-2xl p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-zinfx-mint/10 border border-zinfx-mint/30 flex items-center justify-center">
                <Calculator size={20} className="text-zinfx-mint" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinfx-white">
                  Custom Cost Estimator
                </h3>
                <p className="text-sm text-zinfx-white/50">
                  Select what you need and get an instant estimate
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {estimatorOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => toggleOption(opt.id)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 text-left ${
                    selectedOptions.includes(opt.id)
                      ? "border-zinfx-mint/50 bg-zinfx-mint/5"
                      : "border-zinfx-medium/40 hover:border-zinfx-medium"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                        selectedOptions.includes(opt.id)
                          ? "border-zinfx-mint bg-zinfx-mint"
                          : "border-zinfx-medium"
                      }`}
                    >
                      {selectedOptions.includes(opt.id) && (
                        <Check size={12} className="text-zinfx-darkest" />
                      )}
                    </div>
                    <span className="text-sm text-zinfx-white/80">{opt.label}</span>
                  </div>
                  <span className="text-sm text-zinfx-white/40">${opt.price}</span>
                </button>
              ))}
            </div>

            {/* Quantity slider */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-zinfx-white/70">Number of projects</label>
                <span className="text-sm font-medium text-zinfx-mint">{quantity}</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-zinfx-white/30 mt-1">
                <span>1</span>
                <span>2 (8% off)</span>
                <span>3+ (15% off)</span>
              </div>
            </div>

            {/* Result */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-xl bg-zinfx-dark border border-zinfx-medium/40">
              <div>
                <p className="text-sm text-zinfx-white/50 mb-1">Estimated Total</p>
                <p className="text-4xl font-bold gradient-text">${estimatedPrice}</p>
              </div>
              <a
                href="#contact"
                className="mt-4 sm:mt-0 px-8 py-3 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all hover:shadow-[0_0_30px_rgba(142,182,155,0.3)]"
              >
                Get Exact Quote
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
