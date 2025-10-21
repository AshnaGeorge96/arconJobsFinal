"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    name: "Amit Sharma",
    country: "India 🇮🇳",
    image: "/images/ankush-minda-uPIDtOdCINY-unsplash.jpg",
    text: "Arcon Jobs made my Poland work visa process so smooth and stress-free. The team handled everything professionally and kept me updated at each step!",
  },
  {
    name: "Julia Weber",
    country: "Germany 🇩🇪",
    image: "/images/ali-jouyandeh-9aMz3jYEBl4-unsplash.jpg",
    text: "Amazing experience! Their support in arranging my student visa and travel documents was seamless. Truly a reliable global partner.",
  },
  {
    name: "Mohammed Al Faisal",
    country: "UAE 🇦🇪",
    image: "/images/falaq-lazuardi-zaVfDlV9CkU-unsplash.jpg",
    text: "They helped us connect with skilled international talent for our business expansion in Europe. Highly professional and transparent service.",
  },
  {
    name: "Ron Kowalska",
    country: "Poland 🇵🇱",
    image: "/images/evelina-friman-XyKX2wJ1jkI-unsplash.jpg",
    text: "Arcon Jobs is a trusted name in visa consulting. Their attention to detail and client care are exceptional!",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-[#fff8fa] via-[#ffe6f0] to-[#fff9fc] py-20"
    >
      <div className="container relative z-10 text-center">
        {/* header */}
        <div className="relative mb-10 inline-block">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#811844] md:text-5xl">
            What Our Clients Say
          </h2>
          <div className="absolute -bottom-3 left-1/2 h-[3px] w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#811844] via-[#a83264] to-[#561530] shadow-[0_0_10px_rgba(129,24,68,0.4)]" />
        </div>

        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#561530]/90">
          Real stories from clients who trusted us with their international journey.
        </p>

        {/* testimonial tiles */}
        <div className="mx-auto mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group flex flex-col items-center justify-between rounded-3xl border border-[#811844]/10 bg-white/90 p-8 text-center shadow-[0_8px_25px_rgba(86,21,48,0.08)] backdrop-blur-sm hover:shadow-[0_12px_35px_rgba(86,21,48,0.15)] transition-all duration-500"
            >
              {/* avatar */}
              <motion.div
                whileHover={{ rotate: [0, -6, 6, 0], scale: 1.05 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <div className="relative flex-shrink-0 rounded-full overflow-hidden border-4 border-[#fce8f1] shadow-md w-[100px] h-[100px]">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                  {/* <Image src="/images/logo.svg" alt="logo test" width={100} height={100} /> */}

                </div>
              </motion.div>

              {/* text */}
              <p className="mt-4 text-sm italic leading-relaxed text-[#561530]/90 flex-grow">
                “{t.text}”
              </p>

              {/* name */}
              <div className="mt-6">
                <h4 className="font-semibold text-[#811844]">{t.name}</h4>
                <p className="text-sm text-[#561530]/70">{t.country}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
