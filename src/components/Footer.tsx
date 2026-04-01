"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                <span className="text-gold font-bold text-sm">S</span>
              </div>
              <span className="text-lg font-bold">
                <span className="text-gold-gradient">SOLO</span> FILMS
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              Cincinnati&apos;s premier video production company. Cinematic
              storytelling that moves audiences and elevates brands.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gold">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Work", href: "#work" },
                { label: "Services", href: "#services" },
                { label: "Team", href: "#team" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Hoodtorials", href: "#hoodtorials" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted text-sm hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gold">Services</h4>
            <div className="space-y-2">
              {[
                "Music Videos",
                "Corporate Content",
                "Wedding Films",
                "Animation & Motion",
              ].map((service) => (
                <p key={service} className="text-muted text-sm">
                  {service}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted text-xs">
            &copy; {new Date().getFullYear()} Solo Films LLC. All rights
            reserved.
          </p>
          <p className="text-muted/50 text-xs">Cincinnati, Ohio</p>
        </motion.div>
      </div>
    </footer>
  );
}
