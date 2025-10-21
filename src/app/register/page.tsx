"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Briefcase, Handshake, UserPlus } from "lucide-react";

export default function RegisterPage() {
  const cards = [
    {
      icon: <Briefcase size={40} />,
      title: "Client Registration",
      desc: "Register your company to access top global talent, recruitment, and visa solutions.",
      link: "/register/client",
      color: "from-[#811844] to-[#561530]",
    },
    {
      icon: <Handshake size={40} />,
      title: "Partner Registration",
      desc: "Collaborate with us as a business partner and expand your reach across Europe and Asia.",
      link: "/register/partner",
      color: "from-[#a83264] to-[#811844]",
    },
    {
      icon: <UserPlus size={40} />,
      title: "Candidate Registration",
      desc: "Join our international network and explore job opportunities and visa programs abroad.",
      link: "/register/candidate",
      color: "from-[#561530] to-[#a83264]",
    },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#fff8fa] via-[#ffe6f0] to-[#fff9fc] py-20">
      <div className="container text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-[#811844]"
        >
          Register with Arcon
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-lg text-[#561530]/90 max-w-2xl mx-auto"
        >
          Choose your category and become a part of our global network of clients, partners, and candidates.
        </motion.p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl shadow-[0_8px_25px_rgba(86,21,48,0.1)] border border-[#811844]/10 bg-white hover:shadow-[0_10px_35px_rgba(86,21,48,0.2)] hover:-translate-y-2 transition-transform"
            >
              <div
                className={`h-40 flex items-center justify-center rounded-t-2xl bg-gradient-to-r ${card.color} text-white`}
              >
                {card.icon}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#811844] mb-3">{card.title}</h3>
                <p className="text-[#561530]/80 mb-6">{card.desc}</p>
                <Link
                  href={card.link}
                  className="inline-block rounded-full bg-[#811844] px-6 py-2 text-white font-medium hover:bg-[#561530] transition"
                >
                  Register Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
