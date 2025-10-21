"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  { src: "/images/high-angle-woman-working-as-travel-agent.jpg", alt: "International Placements" },
  { src: "/images/front-view-man-working-travel-agency.jpg", alt: "Visa Consulting" },
  { src: "/images/thisisengineering-TXxiFuQLBKQ-unsplash.jpg", alt: "Business Expansion" },
  { src: "/images/scott-graham-5fNmWej4tAA-unsplash.jpg", alt: "Corporate Partnerships" },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-24 bg-gradient-to-br from-[#fff5f9] via-[#ffe4ef] to-[#f8cfe2]"
    >
      {/* 💫 decorative glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.6),transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 text-center px-6">
        {/* 🌟 Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative inline-block mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#811844] tracking-tight drop-shadow-sm">
            Our Success Journey
          </h2>
          <div className="absolute left-1/2 -bottom-3 h-[4px] w-28 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#561530] via-[#a83264] to-[#811844] shadow-[0_0_12px_rgba(129,24,68,0.5)]" />
        </motion.div>

        <p className="mx-auto max-w-2xl text-lg text-[#561530]/90 leading-relaxed mb-16">
          Celebrating our milestones of excellence — where vision, passion, and precision meet success.
        </p>

        {/* 🏅 Carousel Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-10 border border-[#811844]/10 shadow-[0_10px_40px_rgba(86,21,48,0.15)] hover:shadow-[0_12px_45px_rgba(86,21,48,0.25)] transition-all"
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay, A11y]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            className="rounded-2xl"
          >
            {slides.map((s, i) => (
              <SwiperSlide key={i}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-xl font-medium text-white opacity-0 transition hover:opacity-100">
                    {s.alt}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* 📈 Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 text-center"
        >
          {[
            { value: "97%", label: "Visa Approval Rate" },
            { value: "89%", label: "Job Placement Success" },
            { value: "50+", label: "Partner Countries" },
            { value: "12+", label: "Visa Types Managed" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-b from-white/90 to-[#fff2f6]/80 border border-[#811844]/10 rounded-2xl shadow-md p-6 hover:shadow-lg transition"
            >
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#811844] drop-shadow-sm mb-2">
                {stat.value}
              </h3>
              <p className="font-medium text-[#561530]/90">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 🌈 soft edge fade bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#ffe4ef] to-transparent" />
    </section>
  );
}
