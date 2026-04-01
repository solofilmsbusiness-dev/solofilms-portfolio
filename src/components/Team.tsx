"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const team = [
  {
    name: "Cameron Johnson",
    role: "Founder & Creative Director",
    bio: "Visionary filmmaker and founder of Solo Films LLC. With a passion for cinematic storytelling, Cameron brings creative direction and technical mastery to every project.",
    image: "/team/cameron.jpg",
  },
  {
    name: "Production Team",
    role: "Cinematographers & Editors",
    bio: "Our skilled crew of DPs, camera operators, and editors ensures every frame is crafted to perfection. From drone shots to color grading, we deliver excellence.",
    image: "/team/crew.jpg",
  },
  {
    name: "Hoodtorials",
    role: "Education & Community",
    bio: "Our educational arm on YouTube, teaching aspiring filmmakers the real techniques behind professional video production. No fluff, just knowledge.",
    image: "/team/hoodtorials.jpg",
  },
];

export default function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="team" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">
            The People
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet the <span className="text-gold-gradient">Team</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            The creative minds behind every frame. Passionate filmmakers
            dedicated to cinematic excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden cinematic-card"
            >
              {/* Card background */}
              <div className="relative bg-surface border border-white/5 rounded-2xl overflow-hidden">
                {/* Image area */}
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute inset-0 bg-surface-light" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10" />
                  {/* Gold accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent z-20" />
                </div>

                {/* Content */}
                <div className="p-6 -mt-8 relative z-20">
                  <div className="w-14 h-14 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center mb-4">
                    <span className="text-gold font-bold text-xl">
                      {member.name[0]}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-gold text-sm mb-3">{member.role}</p>
                  <p className="text-muted text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
