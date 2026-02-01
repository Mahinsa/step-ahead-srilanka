"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "About Us" },
  { href: "/udl", label: "Universal Design for Learning" },
  { href: "/assistive-tech", label: "Assistive Technology" },
  { href: "/resources", label: "Resources" },
  { href: "/forum", label: "Community Forum" },
];

interface HeaderProps {
  openInquiryDialog: () => void;
}

export default function Header({ openInquiryDialog }: HeaderProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 lg:px-6 h-20 lg:h-24 flex justify-between items-center">
        {/* Logo Section */}
        <Link
          href="/"
          className="flex items-center gap-3 lg:gap-4 shrink-0 mr-2"
        >
          {/* Logo Image - Increased size for better visibility */}
          <div className="bg-white w-12 h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 rounded-full flex items-center justify-center overflow-hidden shadow-lg border-2 border-white shrink-0">
            <img
              src="/logo.jpeg"
              alt="Step Ahead Sri Lanka"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Text Container - Stacked vertically with tight spacing */}
          <div className="flex flex-col leading-[1.1]">
            <span className="text-lg lg:text-xl xl:text-2xl font-bold text-[#30718A] tracking-tight">
              StepAhead
            </span>
            <span className="text-lg lg:text-xl xl:text-2xl font-bold text-[#30718A] tracking-tight">
              Sri Lanka
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[14px] xl:text-[16px] 2xl:text-lg font-bold transition-colors duration-300 whitespace-nowrap ${
                  isActive
                    ? "text-[#30718A]"
                    : "text-gray-500 hover:text-[#30718A]"
                }`}
              >
                <span className="relative z-10">{link.label}</span>

                {/* Permanent Underline - Only for Active State */}
                {isActive && (
                  <motion.div
                    layoutId="header-active-line"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-[#30718A] rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openInquiryDialog}
            className="bg-[#1a5d75] hover:bg-[#154a5e] text-white px-5 xl:px-8 py-2.5 rounded-full font-bold shadow-lg transition-colors ml-2 cursor-pointer whitespace-nowrap text-sm xl:text-base"
          >
            Contact Us
          </motion.button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-[#30718A]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[280px] bg-white z-50 shadow-2xl p-8 lg:hidden flex flex-col"
            >
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="self-end mb-8 text-gray-500"
              >
                <X size={28} />
              </button>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-lg font-bold transition-all ${
                        isActive
                          ? "text-[#30718A] underline underline-offset-8 decoration-2"
                          : "text-gray-500"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openInquiryDialog();
                  }}
                  className="bg-[#1a5d75] text-white px-8 py-4 rounded-full font-bold shadow-lg mt-4 text-center"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
