"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinfx-medium/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-zinfx-mint/10 border border-zinfx-mint/30 flex items-center justify-center">
                <span className="text-zinfx-mint font-bold text-lg">Z</span>
              </div>
              <span className="text-xl font-bold">
                <span className="text-zinfx-mint">Zin</span>
                <span className="text-zinfx-white">FX</span>
              </span>
            </div>
            <p className="text-sm text-zinfx-white/40 leading-relaxed">
              Creative graphic design agency crafting bold visual identities
              and digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-zinfx-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Portfolio", href: "#portfolio" },
                { label: "Services", href: "#services" },
                { label: "Brand Quiz", href: "#quiz" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinfx-white/40 hover:text-zinfx-mint transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-zinfx-white mb-4">Connect</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Behance", href: "#" },
                { label: "Dribbble", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Instagram", href: "#" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-1.5 rounded-lg glass text-xs text-zinfx-white/50 hover:text-zinfx-mint hover:border-zinfx-mint/30 border border-transparent transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-zinfx-medium/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinfx-white/30">
            &copy; 2026 ZinFX. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-zinfx-white/30">
            Crafted with <Heart size={12} className="text-zinfx-mint mx-1" /> by Amzad Hossain
          </div>
          <Link
            href="/admin"
            className="text-xs text-zinfx-white/20 hover:text-zinfx-mint/50 transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
