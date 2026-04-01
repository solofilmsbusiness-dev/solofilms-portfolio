"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    name: "Marcus Williams",
    role: "Recording Artist",
    quote:
      "Solo Films turned my vision into a cinematic masterpiece. The music video exceeded every expectation — the lighting, the angles, the edit. Cameron is a genius behind the camera.",
  },
  {
    name: "Sarah Chen",
    role: "Marketing Director, TechStart Inc.",
    quote:
      "Our brand film from Solo Films generated more engagement than anything we've produced before. Professional, creative, and delivered on time. They understand corporate storytelling.",
  },
  {
    name: "David & Angela Torres",
    role: "Wedding Clients",
    quote:
      "We cry every time we watch our wedding film. Solo Films captured moments we didn't even know happened. It's not just a video — it's a treasure we'll keep forever.",
  },
  {
    name: "Jason Park",
    role: "YouTuber & Content Creator",
    quote:
      "Hoodtorials taught me more about filmmaking in one video than a semester of film school. Cameron keeps it real and shares techniques that actually work in the field.",
  },
  {
    name: "Michelle Brooks",
    role: "Event Coordinator",
    quote:
      "From pre-production to final delivery, Solo Films was a dream to work with. They brought energy, professionalism, and a cinematic eye that elevated our entire event coverage.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 px-6 bg-surface relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Client <span className="text-gold-gradient">Stories</span>
          </h2>
        </motion.div>

        {/* Testimonial carousel */}
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Quote mark */}
              <div className="text-gold/20 text-8xl font-serif leading-none mb-4">
                &ldquo;
              </div>

              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-8 max-w-3xl mx-auto italic">
                {testimonials[current].quote}
              </p>

              <div>
                <p className="text-gold font-semibold text-lg">
                  {testimonials[current].name}
                </p>
                <p className="text-muted text-sm">
                  {testimonials[current].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-gold w-8"
                  : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
