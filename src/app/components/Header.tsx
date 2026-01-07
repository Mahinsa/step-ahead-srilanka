"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "About Us" },
  { href: "/udl", label: "UDL" },
  { href: "/assistive-tech", label: "Assistive Technology" },
  { href: "/resources", label: "Resources" },
  { href: "/community", label: "Community" },
];

// 1. Define the props interface
interface HeaderProps {
  openInquiryDialog: () => void;
}

export default function Header({ openInquiryDialog }: HeaderProps) {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-6 h-24 flex justify-between items-center">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-4">
          <div className="bg-white p-1 rounded-full shadow-sm border border-gray-100 overflow-hidden w-16 h-16 flex items-center justify-center">
            <img
              src="/step-ahead-logo.svg"
              alt="Ahead Sri Lanka Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-2xl font-bold text-[#30718A] tracking-tight">
            StepAhead Sri Lanka
          </span>
        </Link>

        {/* Navigation Section */}
        <nav
          className="hidden lg:flex items-center gap-10"
          onMouseLeave={() => setHoveredPath(null)}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const isHovered = hoveredPath === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredPath(link.href)}
                className={`relative py-2 text-lg font-bold transition-colors duration-300 ${
                  isActive
                    ? "text-[#30718A]"
                    : "text-gray-500 hover:text-[#30718A]"
                }`}
              >
                {link.label}

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      layoutId="hover-underline"
                      className="absolute bottom-0 left-0 w-full h-1 bg-[#30718A] rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </AnimatePresence>
              </Link>
            );
          })}

          {/* 2. Attached the openInquiryDialog function to the onClick event */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openInquiryDialog}
            className="bg-[#1a5d75] hover:bg-[#154a5e] text-white px-8 py-3 rounded-full font-bold shadow-lg transition-colors ml-4 cursor-pointer"
          >
            Contact Us
          </motion.button>
        </nav>
      </div>
    </header>
  );
}
