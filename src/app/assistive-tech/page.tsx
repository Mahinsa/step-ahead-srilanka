"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  BookOpen,
  Quote,
  FileText,
  Info,
  Target,
  Layout,
  Clock,
  PenTool,
  Divide,
  ExternalLink,
  FileImage,
  Eye,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import InquiryDialog from "../components/InquiryDialog";
import HeroSectionAT from "../components/HeroSectionAT";
import AnimatedSection from "@/app/components/AnimatedSection";
import AnimatedHeading from "../components/AnimatedHeading";

const ImageDownloadCard = ({
  src,
  alt,
  downloadPath,
}: {
  src: string;
  alt: string;
  downloadPath: string;
}) => (
  <div className="relative group overflow-hidden rounded-xl border border-gray-200 shadow-lg mt-8 mb-4 bg-white p-4 w-fit mx-auto">
    <div className="relative rounded-lg overflow-hidden flex max-w-[250px] md:max-w-[300px]">
      <img src={src} alt={alt} className="w-full h-auto object-contain" />

      {/* Dimming overlay and permanent download button */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <a
          href={downloadPath}
          download
          /* Adjusted padding and text size to fit the smaller 1/4 image scale */
          className="bg-white text-[#30718A] px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform whitespace-nowrap"
        >
          <Download size={16} /> Download
        </a>
      </div>
    </div>
  </div>
);

const ImageDownloadCardFor5P = ({
  src,
  alt,
  downloadPath,
}: {
  src: string;
  alt: string;
  downloadPath: string;
}) => (
  <div className="relative group overflow-hidden rounded-xl border border-gray-200 shadow-lg mt-8 mb-4 bg-white p-4 w-fit mx-auto">
    <div className="relative rounded-lg overflow-hidden flex max-w-[400px] md:max-w-[450px]">
      <img src={src} alt={alt} className="w-full h-auto object-contain" />
    </div>
  </div>
);

const ImageDownloadCardCalmStrategies = ({
  src,
  alt,
  downloadPath,
}: {
  src: string;
  alt: string;
  downloadPath: string;
}) => (
  <div className="relative overflow-hidden rounded-xl border border-gray-200 shadow-lg bg-white p-4 h-full">
    <div className="relative rounded-lg overflow-hidden h-64 md:h-96 w-full">
      <img src={src} alt={alt} className="w-full h-full object-cover" />

      {/* Permanent Dimming overlay (No group-hover needed) */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <a
          href={downloadPath}
          download
          className="bg-white text-[#30718A] px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform whitespace-nowrap"
        >
          <Download size={16} /> Download
        </a>
      </div>
    </div>
  </div>
);

export default function AssistiveTechPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const openInquiryDialog = () => setIsDialogOpen(true);
  const closeInquiryDialog = () => setIsDialogOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header openInquiryDialog={openInquiryDialog} />

      <main className="flex-grow">
        <HeroSectionAT openInquiryDialog={openInquiryDialog} />

        {/* 1. INTRODUCTION SECTION */}
        <AnimatedSection id="about" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <AnimatedHeading className="text-3xl text-center font-bold text-[#30718A] mb-8 uppercase tracking-widest">
              Assistive Technology (AT)
            </AnimatedHeading>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700 text-justify">
              <p>
                Assistive Technology (AT) in education refers to the range of
                tools, devices, and strategies that enhance access,
                participation, and learning outcomes for students with
                neurodiverse profiles. AT plays a vital role in reducing
                learning barriers and enabling all learners to engage with the
                curriculum in ways that reflect their individual strengths and
                needs. The World Health Organization (WHO) and UNICEF (2022)
                highlight that access to assistive technology for children with
                disabilities is often the first step toward inclusive childhood
                development, as these tools foster autonomy, communication, and
                meaningful participation in everyday learning.
              </p>
              <p>
                Expanding on this, UNICEF (2022) and other global frameworks
                categorize assistive technologies into three broad types as
                low-tech, mid-tech, and high-tech.
              </p>
              {/* Tech Tools Section */}
              <div className="mt-20">
                <div className="text-center mb-10">
                  <h3 className="text-3xl font-bold text-[#30718A] leading-tight">
                    Assistive Technology Tools
                  </h3>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-10">
                  {[
                    {
                      title: "Low-tech tools",
                      icon: "📋",
                      desc: "Communication books, symbol charts, visual schedules, and graphic organizers are low-cost, easy to use, and require minimal maintenance.",
                    },
                    {
                      title: "Mid-tech tools",
                      icon: "📟",
                      desc: "Includes adaptive keyboards, talking calculators, and simple battery-operated communication aids that may involve limited electronic components.",
                    },
                    {
                      title: "High-tech tools",
                      icon: "💻",
                      desc: "Advanced digital systems such as tablets, speech-generating devices, or eye-gaze technologies that often require specialized training and resources.",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -5 }}
                      className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center  mb-10"
                    >
                      <span className="text-4xl mb-4 block">{item.icon}</span>
                      <h4 className="font-bold text-xl text-gray-900">
                        {item.title}
                      </h4>

                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <p>
                While high-tech innovations can provide sophisticated support,
                research suggests that low- and mid-tech AT tools are the most
                practical, cost-effective, and sustainable options for Sri
                Lankan classrooms. These tools can be created or adapted using
                locally available materials and integrated seamlessly into
                everyday teaching and assessment practices.
              </p>
              <p className="mb-15">
                Globally and regionally, access to assistive technology is
                guided by the 5Ps Framework developed by the World Health
                Organization; People, Policy, Products, Provision, and
                Personnel. This framework provides a holistic approach to
                building inclusive education systems. For Sri Lanka, the 5Ps
                model offers a roadmap to strengthen AT access through improved
                teacher training, policy implementation, and the local
                development of affordable assistive products that meet diverse
                learner needs across both rural and urban settings.
              </p>
              <ImageDownloadCardFor5P
                src="/at/5p.png"
                alt="5P"
                downloadPath="/udl/SBAimage.png"
              />
            </div>
          </div>
        </AnimatedSection>

        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-6">
            {/* Main Section Header */}
            <div className="mb-16">
              <h2 className="text-4xl text-center font-extrabold text-[#30718A] tracking-tight mb-6">
                How AT Supports Learning in the Classroom
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                AT is more than just a tool, it is a bridge to independence. By
                providing tailored support, AT empowers students to overcome
                barriers and reach their full academic potential.
              </p>
            </div>

            {/* --- POINT FORM: BENEFITS (GRID LAYOUT) --- */}
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
              {[
                {
                  title: "Organizing Schoolwork",
                  desc: "Helps students stay on top of assignments and deadlines through structured digital systems.",
                  icon: <Layout className="w-6 h-6" />,
                },
                {
                  title: "Time Management",
                  desc: "Enables students to plan study sessions and break large projects into achievable steps.",
                  icon: <Clock className="w-6 h-6" />,
                },
                {
                  title: "Note-Taking & Writing",
                  desc: "Word prediction and speech-to-text tools allow students to communicate ideas clearly and efficiently.",
                  icon: <PenTool className="w-6 h-6" />,
                },
                {
                  title: "Improving Focus",
                  desc: "Minimizes distractions to help students concentrate on reading, writing, and core tasks.",
                  icon: <Target className="w-6 h-6" />,
                },
                {
                  title: "Reading Support",
                  desc: "Text-to-speech programs improve comprehension and engagement for students with reading challenges.",
                  icon: <BookOpen className="w-6 h-6" />,
                },
                {
                  title: "Memory & Study Aids",
                  desc: "Organizes and highlights key information to support exam preparation and retention.",
                  icon: <FileText className="w-6 h-6" />,
                },
                {
                  title: "Math Assistance",
                  desc: "Visualizes and solves complex mathematical problems with greater independence.",
                  icon: <Divide className="w-6 h-6" />,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:bg-[#4a90a4]/5 hover:border-[#4a90a4]/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-5 text-[#30718A] group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- POINT FORM: CHALLENGES (MODERN HORIZONTAL LIST) --- */}
        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-4xl text-center font-extrabold text-[#30718A] tracking-tight mb-6">
                Addressing Practical Challenges
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
              {[
                {
                  title: "AT “Burnout”",
                  desc: " Occurs when students are overwhelmed by technology. Consistent guidance is required to ensure tools adapt to their unique needs.",
                  icon: <Layout className="w-6 h-6" />,
                },
                {
                  title: "Accessibility Limits",
                  desc: "While tablets and Chromebooks are powerful, they may not meet the deep accessibility requirements of every individual learner.",
                  icon: <Clock className="w-6 h-6" />,
                },
                {
                  title: "Generic Implementation",
                  desc: "A “one-size-fits-all” approach lacks the personalized instruction necessary to make AT truly effective for specific needs.",
                  icon: <PenTool className="w-6 h-6" />,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:bg-[#4a90a4]/5 hover:border-[#4a90a4]/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-5 text-[#30718A] group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white mb-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <div className="mb-16">
                <h2 className="text-4xl text-center font-extrabold text-[#30718A] tracking-tight mb-6">
                  AT Tools for Classroom
                </h2>
              </div>
              <p className="mb-15 mt-15 text-justify">
                Within this section of StepAhead, you will find information and
                infographics on a range of Low-Tech and Mid-Tech AT tools, along
                with step-by-step visual guides showing how each can be used in
                the classroom. These resources aim to empower teachers to make
                small, practical changes that lead to meaningful improvements in
                student participation, confidence, and learning outcomes.
              </p>

              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>📘</span>
                Communication Books
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Allow students to express their needs, thoughts, and choices
                using pictures, symbols, or words, supporting those with limited
                verbal communication.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/communication books.png"
                  alt="Communication Books"
                  downloadPath="/udl/communication books.png"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>🗓️</span>
                Visual Schedule
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Displays daily activities or steps in a task through pictures or
                text, helping students understand routines and transitions more
                easily.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/visual schedule.png"
                  alt="Visual Schedule"
                  downloadPath="/udl/visual schedule.png"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>🧩</span>
                Graphic Organizers
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Provide visual frameworks for organizing ideas and information,
                improving understanding, planning, and writing skills.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/graphic organizers.png"
                  alt="graphic organizers"
                  downloadPath="/udl/graphic organizers.png"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>⏰</span>
                Timers
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Help students manage time and stay focused by showing how long
                they have for a task or break.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/timers.jpeg"
                  alt="timers"
                  downloadPath="/udl/timers.jpeg"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>🎧</span>
                Noise-Cancelling Headphones
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Reduce background noise and distractions, helping students
                concentrate and stay calm in noisy environments.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/headphones.png"
                  alt="headphones"
                  downloadPath="/udl/headphones.png"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>🗣️</span>
                Speech-to-Text
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Converts spoken words into written text, reducing the need for
                handwriting and supporting students with difficulties in writing
                or typing.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/speechtotext.png"
                  alt="speechtotext"
                  downloadPath="/udl/speechtotext.png"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>⌨️</span>
                Adaptive Keyboards
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Feature customized layouts, larger keys, or alternative input
                methods to make typing easier for students with physical or
                motor challenges.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/keyboards.png"
                  alt="keyboards"
                  downloadPath="/udl/keyboards.png"
                />
              </div>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>✍️</span>
                Word Prediction and Writing Support Tools
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Suggest words as students type and offer spelling or grammar
                support, helping improve writing fluency and accuracy.
              </p>
              <div className="max-w-3xl mx-auto">
                <ImageDownloadCard
                  src="/at/wordprediction.jpeg"
                  alt="wordprediction"
                  downloadPath="/udl/wordprediction.jpeg"
                />
              </div>
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700 mt-16">
              <h2 className="text-2xl font-bold text-[#30718A] mb-6">
                Strategies for Self-Regulation
              </h2>
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span>🪀</span>
                Fidget Tools
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Fidget tools are small, handheld objects that help students
                focus, manage sensory needs, and release excess energy in
                appropriate ways. Examples include stress balls, fidget
                spinners, tangles, putty, textured keychains, and stretchy
                bands. When used thoughtfully, fidget tools can improve
                attention, reduce anxiety, and support students who struggle
                with sitting still or maintaining focus such as those with ADHD
                or sensory processing differences.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Teachers can guide effective use by introducing fidget tools
                intentionally, setting boundaries for when and how they’re used,
                and choosing tools that are quiet and non-distracting. The goal
                is to support self-regulation and concentration without
                interrupting classroom learning.
              </p>

              {/* JPEG Preview Section*/}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mt-20 mb-20"
              >
                {/* Modern Browser Frame */}
                <div className="relative max-w-3xl mx-auto">
                  <div className="bg-gray-800 rounded-t-xl p-3 flex items-center gap-2 shadow-2xl">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                  </div>

                  <div className="bg-white border-x border-b border-gray-200 rounded-b-xl overflow-hidden shadow-2xl h-[600px] relative group">
                    {/* Fallback & Loading State */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-50 -z-10">
                      <div className="text-center">
                        <FileText
                          className="mx-auto mb-2 text-gray-300 animate-pulse"
                          size={48}
                        />
                        <p className="text-gray-400 text-sm">
                          Loading Image...
                        </p>
                      </div>
                    </div>

                    {/* Changed iframe to img for better JPEG handling */}
                    <div className="w-full h-full overflow-y-auto bg-gray-100">
                      <img
                        src="/at/cftools.jpeg"
                        alt="Common Fidget Tools Preview"
                        className="w-full h-auto min-h-full object-top object-contain"
                      />
                    </div>

                    {/* Modern Overlay Action Button */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href="/at/cftools.jpeg"
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#30718A] hover:bg-[#255a6e] text-white px-8 py-3 rounded-full font-bold shadow-xl flex items-center gap-2"
                      >
                        <ExternalLink size={18} /> View Full Image
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-20 bg-gradient-to-br from-[#f0f7f9] to-white p-1 rounded-xl border border-[#4a90a4]/10 shadow-xl overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row items-stretch">
                  {/* Left: Content Side */}
                  <div className="flex-1 m-8">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="bg-[#30718A] p-2 rounded-lg text-white">
                        <FileImage size={20} />
                      </div>
                      <span className="text-sm font-bold text-[#30718A] uppercase tracking-wider">
                        Teacher Resource
                      </span>
                    </div>

                    <h3 className="text-3xl font-bold text-[#30718A] mb-6 leading-tight">
                      Social Story
                    </h3>

                    <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                      Using Fidget Tools Responsibly To help students understand
                      how and when to use fidget tools, StepAhead Sri Lanka
                      offers a short social story. This story models positive
                      and appropriate ways to use fidget tools to support focus,
                      calmness, and learning success.
                    </p>
                    <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                      Students and teachers can read this story together to
                      build awareness and encourage responsible use of fidget
                      tools in classrooms.
                    </p>

                    <div className="flex flex-row items-stretch gap-4">
                      <a
                        href="/at/social-story.pdf"
                        download
                        className="flex items-center justify-center gap-2 bg-[#30718A] hover:bg-[#255a6e] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-[#30718A]/20 active:scale-95 whitespace-nowrap"
                      >
                        <Download size={15} /> Download Social Story
                      </a>
                      <button
                        onClick={() =>
                          window.open("/at/social-story.pdf", "_blank")
                        }
                        className="flex items-center justify-center gap-2 bg-white border-2 border-[#30718A] text-[#30718A] hover:bg-[#30718A]/5 px-8 py-4 rounded-xl font-bold transition-all whitespace-nowrap cursor-pointer"
                      >
                        <Eye size={15} /> Preview Full Size
                      </button>
                    </div>
                  </div>

                  {/* Right: Modern Image Preview Side */}
                  <div className="flex-1 min-h-[400px] relative group  bg-gray-100">
                    <img
                      src="/at/social-story.jpeg"
                      alt="Social Story Preview"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-95"
                    />
                  </div>
                </div>
              </motion.div>

              <h2 className="text-xl font-bold mt-16 mb-8 flex items-center gap-3">
                <span>🌈</span>
                Calming Strategies
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Calming strategies are techniques that help students manage
                stress, emotions, and sensory overload. These strategies teach
                self-awareness and emotional control, empowering students to
                respond to challenges in positive ways.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Common calming strategies include:
              </p>
              <div className="max-w-5xl mx-auto text-justify">
                <h2 className="text-lg  mb-8 flex items-center gap-3">
                  Butterfly Breathing – Imagining or tracing a butterfly’s wings
                  while slowly inhale and exhale to feel calm and centered.
                </h2>
                <h2 className="text-lg  mb-8 flex items-center gap-3">
                  Rainbow Breathing – Imagining or tracing a rainbow in the air
                  while inhaling and exhaling to promote calmness.
                </h2>
                <h2 className="text-lg  mb-8 flex items-center gap-3">
                  Five-Finger Breathing – Tracing each finger with the opposite
                  hand while breathing in and out to focus and ground attention.
                </h2>
              </div>
              <div className="mb-8 flex flex-row items-stretch justify-center gap-6">
                <div className="flex-1 min-w-0">
                  <ImageDownloadCardCalmStrategies
                    src="/at/butterfly.jpeg"
                    alt="butterfly"
                    downloadPath="/at/butterfly.jpeg"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <ImageDownloadCardCalmStrategies
                    src="/at/rainbow.jpeg"
                    alt="rainbow"
                    downloadPath="/at/rainbow.jpeg"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <ImageDownloadCardCalmStrategies
                    src="/at/5fingers.jpeg"
                    alt="fivefingers"
                    downloadPath="/at/5fingers.jpeg"
                  />
                </div>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Progressive Muscle Relaxation – Tensing and relaxing muscles to
                release physical stress.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Mindful Listening or Visualization – Focusing on sounds or
                mental images of calm places to settle the mind.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                Five Senses Calm Down – Noticing and naming things you can see,
                hear, smell, taste, and touch to feel calm and present in the
                moment.
              </p>
              <div className="mb-8 flex flex-row items-stretch justify-center gap-6">
                <div className="flex-1 min-w-0"></div>
                <div className="flex-1 min-w-0">
                  <ImageDownloadCardCalmStrategies
                    src="/at/5senses.jpeg"
                    alt="butterfly"
                    downloadPath="/at/5senses.jpeg"
                  />
                </div>
                <div className="flex-1 min-w-0"></div>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed text-justify">
                By incorporating these practices into the classroom routine,
                teachers can create a supportive, emotionally safe environment
                that encourages self-regulation, focus, and a positive mindset
                for all learners.
              </p>
            </div>
          </div>
        </section>

        {/* CASE STUDY: SAHAN (ASSISTIVE TECHNOLOGY) */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl text-center font-bold text-[#30718A] mb-8">
              Integrating AT Tools into Sri Lankan Classrooms through Case
              Studies
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed text-justify">
              <p>
                Following the introduction to various AT tools, this section
                presents illustrative case studies that demonstrate how these
                tools can make a meaningful difference in supporting
                neurodiverse learners in Sri Lankan classrooms. While these are
                not real classroom cases, they are based on realistic and
                culturally relevant scenarios that reflect common teaching
                contexts across the country. Each story shows how low-tech and
                mid-tech AT tools can be integrated into everyday lessons to
                enhance participation, communication, and assessment.
              </p>
              <p>
                The case studies are designed to help teachers bridge theory
                with practice, offering practical examples of how assistive
                strategies can be adapted within local classrooms to create more
                inclusive and empowering learning environments for all students.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mt-15">
              {/* Header with Student Profile */}
              <div className="bg-[#4a90a4] p-8 text-white">
                <h2 className="text-4xl font-bold">Sahan’s Story</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <div>
                    <strong>Age:</strong> 10 years
                  </div>
                  <div>
                    <strong>Grade:</strong> 5
                  </div>
                  <div>
                    <strong>School:</strong> Govt School, Kurunegala
                  </div>
                  <div>
                    <strong>Need:</strong> ADHD
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-10">
                {/* Classroom Challenge */}
                <div>
                  <h4 className="text-xl font-bold text-red-600 mb-3 flex items-center gap-2 underline decoration-2 underline-offset-4">
                    Classroom Story
                  </h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    Sahan was an intelligent and curious student who struggled
                    with attention and task organization rather than
                    comprehension. Recognizing this, his teacher, Ms. Perera,
                    implemented structured visual and practical supports to
                    enhance his focus and independence. She introduced a
                    color-coded visual schedule with icons to outline daily
                    activities, enabling Sahan to monitor his progress
                    throughout the day. For independent tasks, she provided
                    laminated step-by-step cards and used a timer app to manage
                    work and break intervals effectively. During assessments,
                    Sahan was encouraged to use alternative methods such as
                    science posters and voice-recorded explanations, supported
                    by graphic organizers for idea planning. These tailored
                    strategies significantly improved his engagement,
                    confidence, and ability to demonstrate understanding,
                    highlighting the impact of visual aids and flexible
                    assessment methods in supporting diverse learning needs.
                  </p>
                </div>

                {/* AT in Action */}
                <div>
                  <h4 className="text-xl font-bold text-[#30718A] mb-6">
                    Assistive Technology in Action
                  </h4>
                  <div className="space-y-6">
                    {/* Strategy 1 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        1. Visual Structure & Routine (Low-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Ms. Perera created a visual daily schedule on colored
                          chart paper with hand-drawn icons for each subject.
                        </li>
                        <li>
                          Sahan moved a small clip along the schedule to track
                          progress, providing a clear sense of routine and
                          predictability.
                        </li>
                      </ul>
                    </div>

                    {/* Strategy 2 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#4a90a4]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        2. Task Management & Focus (Mid-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Laminated task cards broke activities into smaller
                          steps, allowing him to focus on one part at a time.
                        </li>
                        <li>
                          A simple timer app on a classroom tablet reminded him
                          when to pause or take necessary movement breaks.
                        </li>
                      </ul>
                    </div>

                    {/* Strategy 3 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        3. Alternative Assessment (Mid-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Sahan used a voice recording app to give oral
                          explanations instead of lengthy written reports.
                        </li>
                        <li>
                          Graphic organizers helped him plan and visualize his
                          science posters before presenting them.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Outcome */}
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="text-xl font-bold text-green-700 mb-2">
                    Outcome
                  </h4>
                  <ul className="list-disc ml-5 space-y-2 text-gray-700">
                    <li>
                      Within weeks, Sahan’s attention improved and he began
                      completing work more confidently.
                    </li>
                    <li>
                      The combination of structure and aids allowed him to show
                      creativity without being limited by fatigue.
                    </li>
                    <li>
                      His energy became an asset in the classroom rather than a
                      distraction.
                    </li>
                  </ul>
                </div>

                {/* Teacher Reflection */}
                <div className="relative p-8 bg-gray-900 rounded-2xl text-white">
                  <Quote
                    className="absolute top-4 left-4 opacity-20"
                    size={40}
                  />
                  <p className="text-lg italic relative z-10">
                    “When I started viewing assistive tools as supports, not
                    shortcuts, Sahan’s learning came alive. His energy became an
                    asset rather than a problem.”
                  </p>
                  <p className="mt-4 font-bold text-[#4a90a4]">
                    — Ms. Perera, Grade 5 Teacher
                  </p>
                </div>

                {/* Key Takeaways for Teachers */}
                <div className="bg-[#f0f7f9] p-6 rounded-xl">
                  <h4 className="font-bold text-[#30718A] mb-4 flex items-center gap-2">
                    <Info size={20} /> Key Takeaways for Teachers
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-sm text-gray-700">
                    <li>
                      <strong>Chunking:</strong> Break tasks into smaller,
                      manageable parts using visual cues.
                    </li>
                    <li>
                      <strong>Self-Regulation:</strong> Provide movement breaks
                      or sensory options to manage energy.
                    </li>
                    <li>
                      <strong>Predictability:</strong> Use clear routines to
                      reduce anxiety and distraction.
                    </li>
                    <li>
                      <strong>Flexibility:</strong> Offer creative formats like
                      posters, oral responses, or models.
                    </li>
                    <li>
                      <strong>Supportive AT:</strong> Use timers and recorders
                      to bypass barriers like inattention.
                    </li>
                  </ul>
                </div>

                <div className="max-w-4xl mx-auto">
                  <ImageDownloadCard
                    src="/at/case-study1.png"
                    alt="Sahan Case Study Infographic"
                    downloadPath="/at/case-study1.png"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CASE STUDY: NIRMAL (ASSISTIVE TECHNOLOGY) */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              {/* Header with Student Profile */}
              <div className="bg-[#4a90a4] p-8 text-white">
                <h2 className="text-4xl font-bold">Nirmal’s Story</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <div>
                    <strong>Age:</strong> 8 years
                  </div>
                  <div>
                    <strong>Grade:</strong> 3
                  </div>
                  <div>
                    <strong>School:</strong> Primary Govt School, Matara
                  </div>
                  <div>
                    <strong>Need:</strong> Autism (ASD)
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-10">
                {/* Classroom Challenge */}
                <div>
                  <h4 className="text-xl font-bold text-red-600 mb-3 flex items-center gap-2 underline decoration-2 underline-offset-4">
                    Classroom Story
                  </h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    Nirmal was a quiet, observant student who communicated
                    minimally during lessons. Noticing his strong visual
                    learning style, his teacher, Ms. Fernando, introduced visual
                    communication supports to enhance participation. She
                    developed a personalized communication book with picture
                    cards for common needs and a photo-based classroom schedule
                    to make routines predictable. During storytelling, Nirmal
                    used visual cue cards and a drawing app to create and
                    sequence stories, demonstrating comprehension through visual
                    expression and brief verbal explanations. Over time, these
                    strategies reduced his anxiety and fostered greater
                    confidence and interaction. The use of visual tools
                    empowered Nirmal to communicate effectively and showcase his
                    understanding beyond spoken language.
                  </p>
                </div>

                {/* AT in Action */}
                <div>
                  <h4 className="text-xl font-bold text-[#30718A] mb-6">
                    Assistive Technology in Action
                  </h4>
                  <div className="space-y-6">
                    {/* Strategy 1 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        1. Visual Communication (Low-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Ms. Fernando created a communication book using a
                          small notebook and laminated picture cards with
                          symbols like "help," "finished," and "toilet."
                        </li>
                        <li>
                          Velcro strips allowed Nirmal to point to or attach
                          relevant pictures to express his needs.
                        </li>
                      </ul>
                    </div>

                    {/* Strategy 2 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#4a90a4]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        2. Predictable Transitions (Low-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          A visual schedule was made using real photos of school
                          spaces including his desk, the playground, and the
                          library.
                        </li>
                        <li>
                          This made daily transitions predictable, reducing
                          anxiety during the school day.
                        </li>
                      </ul>
                    </div>

                    {/* Strategy 3 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        3. Visual Storytelling & Expression (Mid-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Nirmal used cue cards to sequence story events,
                          leveraging his strong pattern-recognition skills.
                        </li>
                        <li>
                          He used a basic drawing app on a school tablet to
                          create his own story sequences for assessments.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Outcome */}
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="text-xl font-bold text-green-700 mb-2">
                    Outcome
                  </h4>
                  <ul className="list-disc ml-5 space-y-2 text-gray-700">
                    <li>
                      Nirmal began using his communication book independently
                      and interacting more confidently with classmates.
                    </li>
                    <li>
                      The tools gave him both voice and choice, reducing the
                      anxiety of being called upon.
                    </li>
                    <li>
                      He successfully demonstrated rich understanding that words
                      alone could not convey.
                    </li>
                  </ul>
                </div>

                {/* Teacher Reflection */}
                <div className="relative p-8 bg-gray-900 rounded-2xl text-white">
                  <Quote
                    className="absolute top-4 left-4 opacity-20"
                    size={40}
                  />
                  <p className="text-lg italic relative z-10">
                    “Once Nirmal had pictures to support his words, he didn’t
                    need to hide behind silence. His understanding was always
                    there, he just needed a voice that suited him.”
                  </p>
                  <p className="mt-4 font-bold text-[#4a90a4]">
                    — Ms. Fernando, Grade 3 Teacher
                  </p>
                </div>

                {/* Key Takeaways for Teachers */}
                <div className="bg-[#f0f7f9] p-6 rounded-xl">
                  <h4 className="font-bold text-[#30718A] mb-4 flex items-center gap-2">
                    <Info size={20} /> Key Takeaways for Teachers
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-sm text-gray-700">
                    <li>
                      <strong>Environmental Cues:</strong> Use real pictures and
                      symbols from the child’s actual environment.
                    </li>
                    <li>
                      <strong>Hybrid Tools:</strong> Combine low-tech paper
                      visuals with simple tablet apps for expression.
                    </li>
                    <li>
                      <strong>Predictability:</strong> Keep routines visible
                      through daily visual schedules.
                    </li>
                    <li>
                      <strong>Visual Assessment:</strong> Let students
                      demonstrate learning through drawings or photo sequences.
                    </li>
                    <li>
                      <strong>Broaden "Voice":</strong> Recognize that pictures,
                      gestures, and visuals are valid forms of communication.
                    </li>
                  </ul>
                </div>

                <div className="max-w-4xl mx-auto">
                  <ImageDownloadCard
                    src="/at/case-study2.jpeg"
                    alt="Nirmal Case Study Infographic"
                    downloadPath="/at/case-study2.jpeg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CASE STUDY: AMAYA (ASSISTIVE TECHNOLOGY) */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              {/* Header with Student Profile */}
              <div className="bg-[#4a90a4] p-8 text-white">
                <h2 className="text-4xl font-bold">Amaya’s Story</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <div>
                    <strong>Age:</strong> 13 years
                  </div>
                  <div>
                    <strong>Grade:</strong> 8
                  </div>
                  <div>
                    <strong>School:</strong> Govt School, Colombo
                  </div>
                  <div>
                    <strong>Need:</strong> APD
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-10">
                {/* Classroom Challenge */}
                <div>
                  <h4 className="text-xl font-bold text-red-600 mb-3 flex items-center gap-2 underline decoration-2 underline-offset-4">
                    Classroom Story
                  </h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    Amaya was a diligent student who struggled to follow oral
                    instructions in her large, noisy classroom, leading to
                    anxiety and reduced confidence. Her teacher, Mr. Silva,
                    introduced a blend of low-cost and mid-tech strategies to
                    enhance her access to spoken information. He repositioned
                    her seating to minimize noise and provided noise-cancelling
                    headphones for focused work. Color-coded instruction cards
                    and captioned audio-visual materials supported her
                    comprehension, while a speech-to-text tool enabled her to
                    draft written work more effectively. During assessments,
                    printed instructions and quiet review time further supported
                    her needs. These interventions significantly improved
                    Amaya’s focus, confidence, and academic performance,
                    empowering her to participate more actively and communicate
                    her ideas with clarity.
                  </p>
                </div>

                {/* AT in Action */}
                <div>
                  <h4 className="text-xl font-bold text-[#30718A] mb-6">
                    Assistive Technology in Action
                  </h4>
                  <div className="space-y-6">
                    {/* Strategy 1 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        1. Environmental & Auditory Support (Low/Mid-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Strategic seating near the front of the class
                          minimized background noise and echoes.
                        </li>
                        <li>
                          She used noise-cancelling headphones during
                          independent reading and writing tasks to maintain
                          focus without auditory distractions.
                        </li>
                      </ul>
                    </div>

                    {/* Strategy 2 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#4a90a4]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        2. Multi-Modal Instructions (Low/Mid-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Mr. Silva used color-coded instruction cards: blue for
                          reading, green for writing, and yellow for listening.
                        </li>
                        <li>
                          Captioned audio clips and video summaries allowed her
                          to review lessons at her own pace through an online
                          platform.
                        </li>
                      </ul>
                    </div>

                    {/* Strategy 3 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        3. Expressive & Assessment Aids (Mid-Tech)
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Amaya used speech-to-text tools to record her initial
                          reflections before refining them into written work.
                        </li>
                        <li>
                          For exams, she received printed copies of instructions
                          to review quietly, bypassing the barrier of auditory
                          processing.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Outcome */}
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="text-xl font-bold text-green-700 mb-2">
                    Outcome
                  </h4>
                  <ul className="list-disc ml-5 space-y-2 text-gray-700">
                    <li>
                      Amaya’s confidence soared, and she even began volunteering
                      to read aloud in class.
                    </li>
                    <li>
                      The reduction of auditory stress allowed her to express
                      complex ideas more clearly.
                    </li>
                    <li>
                      Her test results improved significantly as instructions
                      became accessible rather than obstacles.
                    </li>
                  </ul>
                </div>

                {/* Teacher Reflection */}
                <div className="relative p-8 bg-gray-900 rounded-2xl text-white">
                  <Quote
                    className="absolute top-4 left-4 opacity-20"
                    size={40}
                  />
                  <p className="text-lg italic relative z-10">
                    “Once we reduced the noise and offered visual supports,
                    Amaya’s ideas shone through. She always had the ability, she
                    just needed clarity and quiet.”
                  </p>
                  <p className="mt-4 font-bold text-[#4a90a4]">
                    — Mr. Silva, Grade 8 Teacher
                  </p>
                </div>

                {/* Key Takeaways for Teachers */}
                <div className="bg-[#f0f7f9] p-6 rounded-xl">
                  <h4 className="font-bold text-[#30718A] mb-4 flex items-center gap-2">
                    <Info size={20} /> Key Takeaways for Teachers
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-sm text-gray-700">
                    <li>
                      <strong>Environmental Control:</strong> Identify and
                      reduce noise barriers through seating and headphones.
                    </li>
                    <li>
                      <strong>Visual Reinforcement:</strong> Always provide
                      visual copies of instructions and key points.
                    </li>
                    <li>
                      <strong>Digital Support:</strong> Use speech-to-text and
                      captioned clips to aid comprehension.
                    </li>
                    <li>
                      <strong>Self-Advocacy:</strong> Help students explain what
                      auditory supports help them learn best.
                    </li>
                    <li>
                      <strong>Confidence Building:</strong> Remember that
                      reducing sensory stress allows ability to shine.
                    </li>
                  </ul>
                </div>

                <div className="max-w-4xl mx-auto">
                  <ImageDownloadCard
                    src="/at/case-study3.jpeg"
                    alt="Amaya Case Study Infographic"
                    downloadPath="/at/case-study3.jpeg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white mt-16 mb-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed text-justify">
              <p>
                From handmade visual schedules and communication books to
                digital tools like speech-to-text and captioned audio, these
                examples show that effective AT does not depend on expensive
                devices but on creativity, cultural relevance, and a belief that
                every child deserves a way to succeed.
              </p>
              <p>
                AT serves as a bridge between student potential and meaningful
                participation in learning. Through the use of simple,
                affordable, and context-appropriate tools, teachers can create
                classrooms that recognize and respond to every learner’s
                strengths. The examples and case studies featured on this page
                illustrate that inclusion does not rely on advanced technology
                or large budgets, but on creativity, adaptability, and
                understanding. By integrating low and mid-tech AT strategies
                into daily teaching, Sri Lankan educators can foster more
                equitable, engaging, and accessible learning environments.
                StepAhead encourages teachers to continue exploring, adapting,
                and sharing these practices taking one step at a time toward
                inclusive education for all.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer openInquiryDialog={openInquiryDialog} />
      <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
    </div>
  );
}
