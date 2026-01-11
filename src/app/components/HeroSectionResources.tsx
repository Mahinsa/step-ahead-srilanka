"use client";

import { motion } from "framer-motion";

interface HeroProps {
  openInquiryDialog: () => void;
}

const HeroSectionResources = ({ openInquiryDialog }: HeroProps) => {
  return (
    /* Reduced height to 50vh to match the banner style in the image */
    <section className="relative w-full h-[35vh] min-h-[320px] overflow-hidden bg-black flex items-center justify-center">
      {/* Background Image with slight zoom effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/resources/cover.jpeg"
          alt="Inclusion Background"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Centered Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            Resources
          </h1>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSectionResources;
