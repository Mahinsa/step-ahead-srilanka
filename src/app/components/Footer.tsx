"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const navLinks = [
  { href: "/", label: "About Us" },
  { href: "/udl", label: "Universal Design for Learning" },
  { href: "/assistive-tech", label: "Assistive Techology" },
  { href: "/resources", label: "Resources" },
  { href: "/community", label: "Community" },
];

interface HeaderProps {
  openInquiryDialog: () => void;
}

const Footer = ({ openInquiryDialog }: HeaderProps) => {
  return (
    <motion.footer
      className="bg-[#1D3557] text-gray-300 py-12 lg:py-16 font-sans border-t border-white/5"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-20">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-12 items-start"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Left Column: Brand & Description */}
          <motion.div
            className="md:col-span-5 flex flex-col items-start"
            variants={fadeIn}
          >
            <div className="flex items-center space-x-4 mb-6">
              {/* Perfect Circle Logo Container */}
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center overflow-hidden shadow-xl border-2 border-white/20">
                <Image
                  src="/logo.jpeg"
                  alt="Step Ahead Sri Lanka"
                  width={80}
                  height={80}
                  className="object-cover h-full w-full"
                />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                StepAhead Sri Lanka
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed text-base max-w-md">
              Empowering Sri Lankan educators with tools and knowledge for
              inclusive classrooms based on Universal Design for Learning and
              Assistive Technology.
            </p>
          </motion.div>

          {/* Middle Column: Navigation */}
          <motion.div
            className="md:col-span-3 flex flex-col items-start"
            variants={fadeIn}
          >
            <h4 className="text-white text-lg font-bold mb-6 relative">
              Navigate
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#4a90a4]"></span>
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Centered Connect & Action */}
          <motion.div
            className="md:col-span-4 flex flex-col items-center"
            variants={fadeIn}
          >
            <div className="w-full max-w-[200px] flex flex-col items-center">
              <h4 className="text-white text-lg font-bold mb-6 text-center">
                Connect
              </h4>
              <div className="flex justify-center space-x-6 mb-8 w-full">
                {[
                  { Icon: FaFacebookF, label: "Facebook" },
                  { Icon: FaInstagram, label: "Instagram" },
                  { Icon: FaLinkedinIn, label: "LinkedIn" },
                ].map((item) => (
                  <motion.a
                    key={item.label}
                    href="#"
                    className="text-gray-300 hover:text-white transition-all duration-300"
                    whileHover={{ y: -5, scale: 1.1 }}
                  >
                    <item.Icon size={24} />
                  </motion.a>
                ))}
              </div>
              <motion.button
                className="bg-white text-[#1D3557] px-8 py-3 rounded-lg font-bold shadow-xl hover:bg-gray-100 transition-all w-full cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openInquiryDialog}
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar: Contacts & Copyright */}
        <motion.div
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6"
          variants={fadeIn}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <a
              href="mailto:info@ahead-sl.org"
              className="flex items-center text-gray-400 hover:text-white transition text-sm"
            >
              <FaEnvelope className="text-[#4a90a4] mr-3" />
              info@ahead-sl.org
            </a>
            <a
              href="tel:+94112XXXXXX"
              className="flex items-center text-gray-400 hover:text-white transition text-sm"
            >
              <FaPhoneAlt className="text-[#4a90a4] mr-3" />
              +94 11 2XXXX XXX
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs text-gray-500 uppercase tracking-widest">
              © {new Date().getFullYear()} Step Ahead Sri Lanka. All Rights
              Reserved.
            </p>
            <p className="text-xs text-gray-600 mt-1">Colombo, Sri Lanka.</p>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
