"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const videos = [
  {
    title: "5 Beginner Mistakes with DJI Ronin",
    views: "12K views",
  },
  {
    title: "Fire Effect Tutorial — No Plugins",
    views: "8.5K views",
  },
  {
    title: "Green Screen on a Budget",
    views: "15K views",
  },
  {
    title: "Cinematic Storytelling Tips",
    views: "10K views",
  },
];

export default function Hoodtorials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="hoodtorials" className="py-24 md:py-32 px-6 relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left side — Info */}
          <div>
            <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">
              YouTube Channel
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gold-gradient">Hoodtorials</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Real filmmaking knowledge, no gatekeeping. Hoodtorials is our
              educational YouTube channel where we break down professional
              cinematography techniques, gear reviews, and editing workflows — the
              way they should be taught.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              From camera settings to color grading, from stabilization to
              storytelling — we give you the tools to level up your craft. Free
              game, always.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="px-4 py-2 rounded-lg bg-gold/10 border border-gold/20">
                <span className="text-gold font-bold text-xl">50+</span>
                <p className="text-muted text-xs">Videos</p>
              </div>
              <div className="px-4 py-2 rounded-lg bg-gold/10 border border-gold/20">
                <span className="text-gold font-bold text-xl">Growing</span>
                <p className="text-muted text-xs">Community</p>
              </div>
              <div className="px-4 py-2 rounded-lg bg-gold/10 border border-gold/20">
                <span className="text-gold font-bold text-xl">Free</span>
                <p className="text-muted text-xs">Knowledge</p>
              </div>
            </div>

            <a
              href="https://www.youtube.com/@Hoodtorials"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
                <path fill="#0a0a0a" d="M9.545 15.568V8.432L15.818 12z" />
              </svg>
              Subscribe on YouTube
            </a>
          </div>

          {/* Right side — Video list */}
          <div className="space-y-4">
            {videos.map((video, i) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="group flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/5 hover:border-gold/20 transition-all cursor-pointer cinematic-card"
              >
                {/* Thumbnail placeholder */}
                <div className="w-24 h-16 rounded-lg bg-surface-light flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-gold/80 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-black ml-0.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm group-hover:text-gold transition-colors truncate">
                    {video.title}
                  </h4>
                  <p className="text-muted text-xs mt-1">{video.views}</p>
                </div>

                <svg
                  className="w-5 h-5 text-muted group-hover:text-gold transition-colors flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
