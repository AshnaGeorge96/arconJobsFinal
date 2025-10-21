"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Target,
  Eye,
  HeartHandshake,
  Lightbulb,
  Users2,
  Globe2,
} from "lucide-react";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#fff9fc] via-[#ffe6f0] to-[#fff8fa] py-24"
    >
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-20">
        {/* ✨ Header */}
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold text-[#811844] md:text-5xl"
          >
            About <span className="text-[#561530]">Arcon</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-4 max-w-3xl text-lg text-[#561530]/90"
          >
            Your trusted partner in redefining business across Europe —
            delivering strategy, growth, and global collaboration since 2019.
          </motion.p>
        </div>

        {/* 🏢 Reinventing Business */}
        <div className="mb-24 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-4 text-3xl font-bold text-[#561530]">
              Reinventing Business with Purpose
            </h3>
            <p className="mb-4 leading-relaxed text-[#561530]/90">
              Arcon isn’t just another corporate entity — we’re a team of
              passionate individuals driven by precision and excellence. Since
              2019, we’ve mastered real estate, import/export, HR, distribution,
              and construction, giving us the vision to help businesses see the
              big picture.
            </p>
            <p className="leading-relaxed text-[#561530]/90">
              Our focus is always on you — we don’t deliver generic results; we
              deliver exceptional outcomes, driven by partnership and quality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=1200&q=80"
              alt="Arcon team working"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* 🌍 Expansion Across Europe */}
        <div className="mb-24 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 h-[400px] w-full overflow-hidden rounded-2xl shadow-lg md:order-1"
          >
            <Image
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
              alt="Arcon expansion in Europe"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h3 className="mb-4 text-3xl font-bold text-[#561530]">
              Expanding Horizons Across Europe
            </h3>
            <p className="mb-4 leading-relaxed text-[#561530]/90">
              Europe is a land of opportunity — and Arcon is here to unlock it.
              We’re expanding our operations across the continent, guiding
              businesses to navigate new markets and form lasting partnerships.
            </p>
            <p className="leading-relaxed text-[#561530]/90">
              Our mission is clear: to make cross-border trade seamless,
              strengthen global connections, and create a prosperous European
              business landscape.
            </p>
          </motion.div>
        </div>

        {/* 🤝 Building Together */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h3 className="mb-4 text-3xl font-bold text-[#561530]">
            Building Something Bigger Together
          </h3>
          <p className="mx-auto max-w-3xl leading-relaxed text-[#561530]/90">
            At Arcon, we believe teamwork drives transformation. Whether helping
            businesses grow or empowering our internal team, collaboration is
            our strength. We’re expanding across Europe and inviting like-minded
            partners to join us on this shared journey toward innovation and
            excellence.
          </p>
        </motion.div>

        {/* 🎯 Mission, Vision, Values */}
        <div className="mb-20 grid grid-cols-1 gap-10 md:grid-cols-2">
          {[
            {
              icon: <Target className="h-10 w-10 text-[#811844]" />,
              title: "Our Mission",
              text: "We empower businesses with comprehensive European solutions — from real estate to HR, trade, and development. Our goal is to simplify complexity, enabling you to focus on growth while we handle the groundwork.",
            },
            {
              icon: <Eye className="h-10 w-10 text-[#811844]" />,
              title: "Our Vision",
              text: "To be the driving force behind a more connected and prosperous Europe — where businesses expand easily, communities thrive, and innovation unites diverse markets.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 10px 35px rgba(129,24,68,0.15)",
              }}
              className="group rounded-2xl border border-[#811844]/10 bg-white/90 p-8 shadow-md backdrop-blur-md transition-all duration-500 hover:border-[#811844]/30"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#fce8f1] p-3 shadow-sm">
                {item.icon}
              </div>
              <h4 className="mb-3 text-2xl font-bold text-[#811844]">
                {item.title}
              </h4>
              <p className="leading-relaxed text-[#561530]/90">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* 💎 Core Values */}
        <div className="mb-12 text-center">
          <h4 className="mb-4 text-3xl font-bold text-[#811844]">
            Our Core Values
          </h4>
          <p className="mx-auto mb-12 max-w-3xl text-[#561530]/90">
            Trust, innovation, collaboration, and growth — the four pillars that
            shape every Arcon partnership and drive our commitment to excellence
            across Europe.
          </p>
        </div>

        <div className="mb-24 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <HeartHandshake className="h-9 w-9 text-[#811844]" />,
              title: "Integrity",
              desc: "We build every partnership on honesty and transparency.",
            },
            {
              icon: <Lightbulb className="h-9 w-9 text-[#811844]" />,
              title: "Innovation",
              desc: "Constantly finding smarter ways to help businesses thrive.",
            },
            {
              icon: <Users2 className="h-9 w-9 text-[#811844]" />,
              title: "Collaboration",
              desc: "Working hand-in-hand with our partners across borders.",
            },
            {
              icon: <Globe2 className="h-9 w-9 text-[#811844]" />,
              title: "Global Growth",
              desc: "Creating an interconnected European business ecosystem.",
            },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{
                scale: 1.05,
                rotate: 1,
                boxShadow: "0 12px 35px rgba(86,21,48,0.15)",
              }}
              className="flex flex-col items-center rounded-2xl border border-[#811844]/10 bg-white/90 p-6 text-center backdrop-blur-sm transition-all duration-500 hover:border-[#811844]/40"
            >
              <div className="mb-3 rounded-xl bg-[#fce8f1] p-3">
                {value.icon}
              </div>
              <h5 className="mb-2 text-xl font-semibold text-[#811844]">
                {value.title}
              </h5>
              <p className="text-sm leading-relaxed text-[#561530]/80">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 🚀 CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-gradient-to-r from-[#811844] to-[#561530] py-16 text-center text-white shadow-lg"
        >
          <h3 className="mb-4 text-3xl font-bold">
            Ready to Expand with Arcon?
          </h3>
          <p className="mx-auto mb-8 max-w-2xl text-white/90">
            Let’s build a future where borders disappear and opportunities
            connect seamlessly across Europe.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="#contact" scroll={true}>
              <button className="rounded-full bg-white px-6 py-3 font-semibold text-[#811844] transition hover:bg-[#fce8f1]">
                Contact Us
              </button>
            </Link>
            <Link href="/register">
              <button className="rounded-full border border-white px-6 py-3 transition hover:bg-white/10">
                Partner With Us
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
