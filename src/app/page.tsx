"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import AnimatedSection from "./components/AnimatedSection";
import AnimatedHeading from "./components/AnimatedHeading";
import InquiryDialog from "./components/InquiryDialog";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { y: -10, transition: { duration: 0.3 } },
};

// Updated image paths pointing directly to your public folder
const demoWebsites = [
  { title: "Universal Design for Learning", imageUrl: "/icons/udl.jpeg" },
  { title: "Assistive Technology", imageUrl: "/icons/at.jpeg" },
  { title: "Inclusive Practices", imageUrl: "/icons/ip.jpeg" },
  { title: "Equity & Diversity", imageUrl: "/icons/e&d.jpeg" },
  { title: "Local Content", imageUrl: "/icons/lc.jpeg" },
];

export default function Page() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openInquiryDialog = () => setIsDialogOpen(true);
  const closeInquiryDialog = () => setIsDialogOpen(false);
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header openInquiryDialog={openInquiryDialog} />

      <main className="flex-grow">
        <HeroSection openInquiryDialog={openInquiryDialog} />

        {/* 1. About Us Section */}
        <AnimatedSection id="about" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <AnimatedHeading className="text-3xl font-bold text-[#30718A] mb-8 uppercase tracking-widest text-center">
              About Us
            </AnimatedHeading>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700 text-justify">
              <p>
                StepAhead Sri Lanka is a self-guided learning platform designed
                to support teachers and educators in creating inclusive
                classrooms for neurodiverse learners.
              </p>
              <p>
                Grounded in Universal Design for Learning (UDL) principles and
                Assistive Technology (AT), StepAhead Sri Lanka provides
                evidence-based, culturally relevant, and practical strategies
                that teachers can easily apply in Sri Lankan classrooms.
              </p>
              <p>
                The platform offers self-paced learning, downloadable templates,
                and printable resources to use in day-to-day teaching. These
                include UDL handouts, self-guided worksheets, and step-by-step
                templates for implementing low-tech and low-cost AT tools that
                support students’ individual learning needs.
              </p>
              <p>
                To help teachers connect theory with practice, StepAhead Sri
                Lanka features Sri Lankan classroom case studies-relatable
                examples showing how inclusive practices can be adapted to local
                contexts.
              </p>
              <p>
                This initiative represents a small but meaningful step in
                supporting Sri Lanka’s ongoing plan to achieve educational
                inclusion, first outlined in 2019.
              </p>
              <p>
                Through these features, StepAhead Sri Lanka empowers educators
                to recognise and build on every learner’s strengths-one step for
                inclusion at a time.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 2. Core Pillars Section with Image Backgrounds */}
        <AnimatedSection
          id="demowebsites"
          className="py-16 lg:py-24 bg-gray-50 border-y border-gray-100"
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <AnimatedHeading className="font-heading text-3xl lg:text-4xl font-bold text-[#1D3557] mb-3">
                Our Core Pillars
              </AnimatedHeading>
              <motion.div
                className="w-20 h-1 bg-[#4a90a4] mx-auto"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
            </div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {demoWebsites.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative h-64 rounded-2xl overflow-hidden shadow-md group cursor-pointer"
                  variants={cardVariants}
                  whileHover="hover"
                >
                  {/* Background Image from Public Folder */}
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Dark Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Title at the Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-bold text-white text-sm uppercase tracking-wider text-center">
                      {item.title}
                    </h3>
                    <motion.div className="mt-2 w-0 h-0.5 bg-[#4a90a4] mx-auto transition-all duration-300 group-hover:w-12" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>
      </main>

      <Footer openInquiryDialog={openInquiryDialog} />
      <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
    </div>
  );
}
