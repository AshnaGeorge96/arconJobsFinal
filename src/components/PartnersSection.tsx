"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const partners = [
  { name: "Google", logo: "/images/Google-Logo.wine.svg" },
  { name: "Microsoft", logo: "/images/Microsoft-Logo.wine.svg" },
  { name: "Amazon", logo: "/images/Amazon_(company)-Logo.wine.svg" },
  { name: "Airbnb", logo: "/images/Airbnb-Logo.wine.svg" },
  { name: "Siemens", logo: "/images/Siemens-Logo.wine.svg" },
  { name: "Volkswagen", logo: "/images/Volkswagen_Group-Logo.wine.svg" },
];

export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="relative py-20 bg-gradient-to-b from-[#fff9fc] via-[#fff4f7] to-[#ffe6f0] overflow-hidden"
    >
      {/* 🌸 Subtle shine background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 text-center">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-[#811844]"
        >
          Trusted by Our Global Partners
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-lg text-[#561530]/90 max-w-2xl mx-auto"
        >
          We collaborate with forward-thinking organizations across Europe and beyond,
          empowering growth through trusted partnerships.
        </motion.p>

        {/* Logos Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-10 items-center justify-center">
          {partners.map((partner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_8px_25px_rgba(86,21,48,0.08)] border border-[#811844]/10 hover:shadow-[0_8px_25px_rgba(129,24,68,0.25)] transition-all duration-300"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={100}
                height={50}
                className="object-contain opacity-80 hover:opacity-100 transition"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
