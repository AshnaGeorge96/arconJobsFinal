"use client";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Home,
  Plane,
  FileText,
  Landmark,
} from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Business Invitation",
    desc: "Facilitate smooth business interactions with official invitations tailored to your requirements.",
  },
  {
    icon: GraduationCap,
    title: "Student Visa",
    desc: "Navigate the complexities of obtaining student visas with our expert guidance and dedicated support.",
  },
  {
    icon: Home,
    title: "Temporary Residence Permit",
    desc: "Secure temporary residence permits efficiently with our comprehensive and reliable assistance.",
  },
  {
    icon: FileText,
    title: "Work Visa",
    desc: "Access global job opportunities with streamlined work visa solutions handled end-to-end by our experts.",
  },
  {
    icon: Plane,
    title: "Air Ticket",
    desc: "Benefit from our reliable air ticketing services, ensuring your travel plans are handled professionally.",
  },
  {
    icon: Landmark,
    title: "Schengen Visa",
    desc: "Simplify your European travel with our expert Schengen visa assistance and trusted documentation process.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 bg-gradient-to-b from-[#fff9fc] via-[#ffe6f0] to-[#fce8f2]"
    >
      {/* 🌸 Soft rose overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.9),transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 text-center">
        {/* 🏆 Section Title */}
        <div className="inline-block relative mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#811844] tracking-tight">
            What We Do For You
          </h2>
          <div className="absolute left-1/2 -bottom-3 h-[3px] w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#811844] via-[#a83264] to-[#561530] shadow-[0_0_10px_rgba(129,24,68,0.4)]" />
        </div>

        {/* 💬 Subtitle */}
        <p className="max-w-2xl mx-auto text-lg text-[#561530]/90 leading-relaxed">
          We specialize in connecting people and businesses across borders —
          providing visa, travel, and business support services with a personal touch.
        </p>

        {/* 💼 Service Cards */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 12px 45px rgba(129, 24, 68, 0.2)",
                }}
                className="group relative rounded-3xl border border-[#811844]/10 bg-white/90 p-8 shadow-[0_6px_25px_rgba(86,21,48,0.08)] transition-all duration-500 backdrop-blur-sm"
              >
                {/* 🎠 Animated Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.15 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="flex justify-center mb-4"
                >
                  <div className="bg-gradient-to-br from-[#fce8f1] to-[#f9d6e3] p-4 rounded-2xl shadow-inner group-hover:shadow-md transition-all duration-500">
                    <Icon className="w-8 h-8 text-[#811844]" />
                  </div>
                </motion.div>

                {/* 📘 Title & Description */}
                <h3 className="text-xl font-semibold text-[#561530] mb-3 group-hover:text-[#811844] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#561530]/80 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>

                {/* 🔘 Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#811844] to-[#561530] rounded-lg hover:shadow-[0_4px_20px_rgba(129,24,68,0.4)] transition-all"
                >
                  See Details
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
