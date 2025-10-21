"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function RegistrationForm({
  title,
  fields,
  accent = "#811844",
}: {
  title: string;
  fields: { label: string; name: string; type?: string }[];
  accent?: string;
}) {
  const [form, setForm] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#fff8fa] via-[#ffe6f0] to-[#fff9fc] flex items-center justify-center py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg rounded-3xl border border-[#811844]/15 bg-white/90 backdrop-blur-xl p-10 shadow-[0_10px_40px_rgba(86,21,48,0.1)]"
      >
        <h1
          className="text-4xl font-extrabold text-center mb-8"
          style={{ color: accent }}
        >
          {title}
        </h1>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-green-100 text-green-800 rounded-xl text-center"
          >
            🎉 Registration submitted successfully!
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {fields.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative"
              >
                <input
                  type={f.type || "text"}
                  name={f.name}
                  value={form[f.name] || ""}
                  onChange={handleChange}
                  required
                  className="peer w-full rounded-xl border border-[#811844]/20 bg-transparent p-4 text-[#561530] placeholder-transparent focus:border-[#811844] focus:ring-2 focus:ring-[#811844]/50 focus:outline-none"
                  placeholder={f.label}
                />
                <label
                  htmlFor={f.name}
                  className="absolute left-4 top-3.5 text-[#561530]/70 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#811844]"
                >
                  {f.label}
                </label>
              </motion.div>
            ))}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full rounded-full bg-[#811844] py-3 text-white font-semibold hover:bg-[#561530] transition-all shadow-md hover:shadow-lg"
            >
              Register Now
            </motion.button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
