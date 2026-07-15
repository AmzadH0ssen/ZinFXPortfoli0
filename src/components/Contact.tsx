"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, MessageSquare, CheckCircle2 } from "lucide-react";
import { useApp } from "@/lib/store";

export default function Contact() {
  const { addInquiry } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    addInquiry({
      id: `inq_${Date.now()}`,
      name,
      email,
      message,
      date: new Date().toISOString().split("T")[0],
      read: false,
    });

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-zinfx-mint text-sm mb-4">
              <Mail size={14} />
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinfx-white mb-4">
              Let&apos;s Create Something{" "}
              <span className="gradient-text">Amazing</span>
            </h2>
            <p className="text-zinfx-white/50 mb-8 leading-relaxed">
              Have a project in mind? I&apos;d love to hear about it. Fill out the form and
              I&apos;ll get back to you within 24 hours with a detailed proposal.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { label: "Email", value: "amzad@zinfx.com" },
                { label: "Location", value: "Bangladesh" },
                { label: "Response Time", value: "Within 24 Hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-zinfx-medium/40 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-zinfx-mint" />
                  </div>
                  <div>
                    <p className="text-xs text-zinfx-white/40">{item.label}</p>
                    <p className="text-sm text-zinfx-white/80">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {["Behance", "Dribbble", "LinkedIn"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="px-4 py-2 rounded-lg glass text-sm text-zinfx-white/60 hover:text-zinfx-mint hover:border-zinfx-mint/30 border border-transparent transition-all"
                >
                  {platform}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-zinfx-mint/10 border border-zinfx-mint/30"
                >
                  <CheckCircle2 size={20} className="text-zinfx-mint flex-shrink-0" />
                  <p className="text-sm text-zinfx-mint">
                    Message sent successfully! I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              )}

              <div>
                <label className="flex items-center gap-2 text-sm text-zinfx-white/60 mb-2">
                  <User size={14} />
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white placeholder:text-zinfx-white/30 focus:border-zinfx-mint/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-zinfx-white/60 mb-2">
                  <Mail size={14} />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white placeholder:text-zinfx-white/30 focus:border-zinfx-mint/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-zinfx-white/60 mb-2">
                  <MessageSquare size={14} />
                  Your Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white placeholder:text-zinfx-white/30 focus:border-zinfx-mint/50 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all hover:shadow-[0_0_30px_rgba(142,182,155,0.3)]"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
