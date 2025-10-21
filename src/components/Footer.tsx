"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-gradient-to-b from-[#5a0f2f] via-[#811844] to-[#561530] pt-16 pb-10 text-white">
      <div className="container grid gap-12 md:grid-cols-4">
        {/* Brand / Logo */}
        <div>
          <Link href="/" className="p-2 bg-white rounded-xl shadow-md inline-block">
            <Image
              src="/images/logo.png"
              alt="Arcon Jobs Logo"
              width={180}
              height={180}
              className="object-contain brightness-125"
            />
          </Link>
          <p className="text-white/85 text-sm leading-relaxed">
            Empowering global connections through business, careers, and growth
            across borders since 2019.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="#about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition">
                Services
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white transition">
                Login
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-white transition">
                Register
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-1 text-[#f7bfd8]" />
              <span>aleja Wolności 77b, 42-202 Częstochowa, Poland</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-[#f7bfd8]" />
              <a href="tel:+48XXXXXXXXX" className="hover:text-white transition">
                +48 XXX XXX XXX
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-[#f7bfd8]" />
              <a
                href="mailto:info@arconjobs.com"
                className="hover:text-white transition"
              >
                info@arconjobs.com
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex gap-4">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.15, y: -2 }}
                className="rounded-full bg-white/15 p-3 border border-white/20 shadow hover:bg-white/25 transition"
              >
                <Icon size={20} className="text-white" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 border-t border-white/20 pt-6 text-center">
        <p className="text-sm text-white/75">
          © {new Date().getFullYear()} Arcon Jobs. All rights reserved.  
          Designed with ❤️ in Poland.
        </p>
      </div>
    </footer>
  );
}
