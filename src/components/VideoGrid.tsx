"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "Crown Heights",
    category: "Music Video",
    thumbnail: "/work/crown-heights.jpg",
  },
  {
    id: 2,
    title: "Brand Elevation",
    category: "Corporate",
    thumbnail: "/work/brand-elevation.jpg",
  },
  {
    id: 3,
    title: "Forever & Always",
    category: "Wedding",
    thumbnail: "/work/forever-always.jpg",
  },
  {
    id: 4,
    title: "Motion Reel 2026",
    category: "Animation",
    thumbnail: "/work/motion-reel.jpg",
  },
  {
    id: 5,
    title: "Neon Dreams",
    category: "Music Video",
    thumbnail: "/work/neon-dreams.jpg",
  },
  {
    id: 6,
    title: "Tech Forward",
    category: "Corporate",
    thumbnail: "/work/tech-forward.jpg",
  },
  {
    id: 7,
    title: "Golden Hour",
    category: "Wedding",
    thumbnail: "/work/golden-hour.jpg",
  },
  {
    id: 8,
    title: "Particle Flow",
    category: "Animation",
    thumbnail: "/work/particle-flow.jpg",
  },
];

const categories = ["All", "Music Video", "Corporate", "Wedding", "Animation"];

export default function VideoGrid() {
  const [activeFilter, setActiveFilter] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="py-24 md:py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Selected <span className="text-gold-gradient">Work</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto mb-10">
            A curated selection of our recent projects across music, corporate,
            weddings, and animation.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm transition-all ${
                  activeFilter === cat
                    ? "bg-gold text-black font-semibold"
                    : "bg-white/5 text-muted hover:text-gold hover:bg-gold/10 border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer cinematic-card"
            >
              {/* Placeholder */}
              <div className="absolute inset-0 bg-surface-light" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />

              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-black ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-gold text-xs uppercase tracking-wider mb-1">
                  {project.category}
                </p>
                <h3 className="text-lg font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
