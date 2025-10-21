"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, Globe2, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#fff9fc] text-[#561530]">
      {/* 🌍 HERO */}
      <section className="relative mt-16 flex h-[90vh] items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80"
            alt="Global collaboration"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        <div className="container relative z-10 grid items-center gap-10 px-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Connecting Businesses, Talent & Opportunities Globally
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-200 md:text-xl">
              Arcon Jobs — your trusted partner for recruitment, visa
              consulting, and international business expansion.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#services"
                className="rounded-full bg-[#811844] px-6 py-3 font-semibold text-white transition hover:bg-[#561530]"
              >
                Explore Services
              </Link>
              <Link
                href="#contact"
                className="rounded-full border border-white/80 px-6 py-3 text-white transition hover:bg-white hover:text-[#811844]"
              >
                Talk to Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 💼 ABOUT */}
      <section
        id="about"
        className="relative bg-gradient-to-b from-[#fff9fc] via-[#ffe6f0] to-[#fff8fa] py-20"
      >
        <div className="container grid items-center gap-12 text-center md:grid-cols-2 md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-4xl font-bold text-[#811844]">
              Arcon: Empowering Global Growth
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-[#561530]/90">
              Since 2019, Arcon has helped companies and professionals navigate
              global hiring, visa processes, and business setup — building
              bridges between Europe, Asia, and the Middle East.
            </p>
            <Link
              href="/register"
              className="inline-block rounded-full bg-[#811844] px-6 py-3 font-semibold text-white transition hover:bg-[#561530]"
            >
              Join the Network
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80"
              alt="Office collaboration"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>
        </div>
      </section>

      {/* 🚀 SERVICES */}
      <section
        id="services"
        className="bg-gradient-to-r from-[#fce8f1] via-[#fff8fa] to-[#fce8f1] py-20"
      >
        <div className="container text-center">
          <h2 className="mb-12 text-4xl font-bold text-[#811844]">
            Our Core Services
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: <Briefcase size={40} />,
                title: "Global Recruitment",
                desc: "Connecting businesses with world-class professionals across Europe and Asia.",
              },
              {
                icon: <Globe2 size={40} />,
                title: "Visa & Mobility Solutions",
                desc: "Simplifying visa, relocation, and documentation processes for seamless transitions.",
              },
              {
                icon: <Users size={40} />,
                title: "Business Partnerships",
                desc: "Collaborating with enterprises for cross-border expansion and investment opportunities.",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-[#811844]/10 bg-white p-8 shadow-[0_8px_25px_rgba(86,21,48,0.1)] transition hover:shadow-[0_10px_30px_rgba(86,21,48,0.2)]"
              >
                <div className="mb-6 flex justify-center text-[#811844]">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-[#811844]">
                  {service.title}
                </h3>
                <p className="text-[#561530]/80">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌟 CALL TO ACTION */}
      <section className="relative bg-gradient-to-b from-[#811844] to-[#561530] py-24 text-center text-white">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-4xl font-bold"
          >
            Ready to Build Your Global Future?
          </motion.h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90">
            Join our growing network of professionals and partners driving
            business success across borders.
          </p>
          <Link
            href="/register"
            className="rounded-full bg-white px-8 py-3 font-semibold text-[#811844] transition hover:bg-[#fce8f1]"
          >
            Get Started
          </Link>
        </div>
      </section>
    </main>
  );
}
