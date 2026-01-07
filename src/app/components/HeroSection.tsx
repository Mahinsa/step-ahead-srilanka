"use client";

import { motion } from "framer-motion";

interface HeroProps {
  openInquiryDialog: () => void;
}

const HeroSection = ({ openInquiryDialog }: HeroProps) => {
  return (
    <section className="relative w-full h-[85vh] overflow-hidden bg-black">
      {/* Full width Background */}
      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        src="/hero1.png"
        alt="Inclusion"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              A Step for <span className="text-[#4a90a4]">Inclusion.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Empowering Sri Lankan educators to build neurodiverse-friendly
              classrooms through Universal Design for Learning.
            </p>
            <div className="flex gap-4">
              <button
                onClick={openInquiryDialog}
                className="bg-[#30718A] hover:bg-[#255a6e] text-white px-8 py-3 rounded-lg font-bold transition-all cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
