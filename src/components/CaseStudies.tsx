"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const caseStudies = [
  {
    id: 1,
    title: "Music Videos",
    subtitle: "Visual Storytelling for Artists",
    description:
      "High-energy, cinematic music videos that amplify your artistry. From concept to final cut, we deliver visuals that match the power of your sound.",
    stats: ["50+ Videos", "10M+ Views", "Top Artists"],
    image: "/cases/music-video.jpg",
    accent: "from-amber-500/20 to-transparent",
  },
  {
    id: 2,
    title: "Corporate Content",
    subtitle: "Brand Films & Commercial Production",
    description:
      "Professional video content that elevates your brand. Corporate films, product showcases, and commercial campaigns crafted with cinematic precision.",
    stats: ["30+ Brands", "4K/6K", "Fast Turnaround"],
    image: "/cases/corporate.jpg",
    accent: "from-blue-500/20 to-transparent",
  },
  {
    id: 3,
    title: "Wedding Films",
    subtitle: "Timeless Love Stories",
    description:
      "Your love story deserves a cinematic masterpiece. We capture every emotion, every moment, and craft a film you'll treasure forever.",
    stats: ["100+ Weddings", "Same-Day Edits", "Drone Coverage"],
    image: "/cases/wedding.jpg",
    accent: "from-rose-500/20 to-transparent",
  },
  {
    id: 4,
    title: "Animation & Motion",
    subtitle: "Bringing Ideas to Life",
    description:
      "Custom animations, motion graphics, and visual effects that transform concepts into captivating visual experiences.",
    stats: ["2D & 3D", "VFX", "Motion Design"],
    image: "/cases/animation.jpg",
    accent: "from-purple-500/20 to-transparent",
  },
];

function CaseCard({
  study,
  index,
}: {
  study: (typeof caseStudies)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-2xl bg-surface border border-white/5 cinematic-card"
    >
      {/* Image area */}
      <div className="relative h-64 md:h-72 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-b ${study.accent} z-10`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-gold/5 group-hover:bg-gold/10 transition-colors z-10" />
        {/* Placeholder visual */}
        <div className="absolute inset-0 bg-surface-light flex items-center justify-center">
          <div className="text-6xl opacity-10">
            {index === 0
              ? "🎬"
              : index === 1
                ? "🏢"
                : index === 2
                  ? "💍"
                  : "✨"}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <p className="text-gold text-xs uppercase tracking-[0.2em] mb-2">
          {study.subtitle}
        </p>
        <h3 className="text-2xl font-bold mb-3">{study.title}</h3>
        <p className="text-muted text-sm leading-relaxed mb-6">
          {study.description}
        </p>

        {/* Stats */}
        <div className="flex gap-4 flex-wrap">
          {study.stats.map((stat) => (
            <span
              key={stat}
              className="text-xs px-3 py-1.5 rounded-full bg-gold/10 text-gold border border-gold/20"
            >
              {stat}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function CaseStudies() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">
            What We Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gold-gradient">Services</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            From concept to delivery, we handle every aspect of production with
            cinematic precision and creative excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((study, i) => (
            <CaseCard key={study.id} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
