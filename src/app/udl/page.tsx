"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  BookOpen,
  Users,
  Lightbulb,
  CheckCircle2,
  Quote,
  FileText,
  Info,
  ExternalLink,
  Eye,
  FileImage,
  Fullscreen,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import InquiryDialog from "../components/InquiryDialog";
import HeroSectionUDL from "../components/HeroSectionUDL";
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

const ImageDownloadCardSBA = ({
  src,
  alt,
  downloadPath,
}: {
  src: string;
  alt: string;
  downloadPath: string;
}) => (
  <div className="relative group overflow-hidden rounded-xl border border-gray-200 shadow-lg mt-8 mb-4 bg-white p-4 w-fit mx-auto">
    <div className="relative rounded-lg overflow-hidden flex max-w-[450px] md:max-w-[500px]">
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

export default function UDLPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const openInquiryDialog = () => setIsDialogOpen(true);
  const closeInquiryDialog = () => setIsDialogOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header openInquiryDialog={openInquiryDialog} />

      <main className="flex-grow">
        <HeroSectionUDL openInquiryDialog={openInquiryDialog} />

        {/* 1. INTRODUCTION SECTION */}
        <AnimatedSection id="about" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <AnimatedHeading className="text-3xl font-bold text-[#30718A] mb-8 uppercase tracking-widest">
              Universal Design for Learning (UDL)
            </AnimatedHeading>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <p>
                Universal Design for Learning (UDL) is a teaching approach that
                helps make learning accessible and meaningful for all students,
                including those with different learning needs and styles.
              </p>
              <p>
                UDL began in the 1990s through the work of the Center for
                Applied Special Technology (CAST) in the United States. It was
                inspired by the idea of universal design in
                architecture—creating spaces that everyone can use from the
                start, without needing special changes later.
              </p>
              <p>
                In the same way, UDL encourages teachers to design lessons that
                include flexibility and choice so every student can participate
                and succeed. It supports learners with different abilities,
                including students with Learning Barriers (LB) and Learning
                Barriers and Learning Difficulties (LBLD).
              </p>
              <p>
                Grounded in research on how the brain learns, the UDL framework
                is organized around three core principles that correspond to how
                we engage, process, and express learning:
              </p>
            </div>

            {/* Principles Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {[
                {
                  title: "Engagement",
                  label: "The 'Why'",
                  icon: "🌱",
                  desc: "Fostering motivation, interest, and persistence by offering choices and sparking curiosity.",
                },
                {
                  title: "Representation",
                  label: "The 'What'",
                  icon: "📘",
                  desc: "Presenting information in multiple formats like visuals, audio, or multilingual explanations (Sinhala/Tamil/English).",
                },
                {
                  title: "Action & Expression",
                  label: "The 'How'",
                  icon: "✋",
                  desc: "Allowing students to show knowledge through drawing, speaking, role-play, or technology.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center"
                >
                  <span className="text-4xl mb-4 block">{item.icon}</span>
                  <h4 className="font-bold text-xl text-gray-900">
                    {item.title}
                  </h4>
                  <p className="text-[#30718A] text-sm font-bold mb-3 uppercase tracking-tighter">
                    {item.label}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* PDF Preview Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-20"
            >
              {/* Modern PDF Browser Frame */}
              <div className="relative max-w-5xl mx-auto">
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
                        Loading Document...
                      </p>
                    </div>
                  </div>

                  {/* The Actual PDF Viewer */}
                  <iframe
                    src="/pdf/cast.pdf#toolbar=0&navpanes=0&scrollbar=0"
                    className="w-full h-full border-none"
                    title="UDL Self-Guide Preview"
                  />

                  {/* Modern Overlay Action Button (Hidden on hover) */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href="/pdf/cast.pdf"
                      target="_blank"
                      className="bg-[#30718A] hover:bg-[#255a6e] text-white px-8 py-3 rounded-full font-bold shadow-xl flex items-center gap-2"
                    >
                      <ExternalLink size={18} /> Open Full Screen
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Leaflet Download Section */}

            {/* 1.5 Leaflet Download Section - Modern Image Preview Version */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 bg-gradient-to-br from-[#f0f7f9] to-white p-1 rounded-xl border border-[#4a90a4]/10 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row items-stretch">
                {/* Left: Content Side */}
                <div className="flex-1 p-8 md:p-12">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-[#30718A] p-2 rounded-lg text-white">
                      <FileImage size={20} />
                    </div>
                    <span className="text-sm font-bold text-[#30718A] uppercase tracking-wider">
                      Teacher Resource
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold text-[#30718A] mb-6 leading-tight">
                    UDL Self-Guide Leaflet
                  </h3>

                  <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                    To help teachers apply UDL principles in real classrooms,
                    StepAhead Sri Lanka offers a one-page UDL Self-Guide
                    leaflet. This printable handout summarizes the three core
                    UDL principles with simple reminders.
                  </p>
                  <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                    Teachers can print and keep it in their lesson plan files or
                    display it in classrooms as a quick reference when planning
                    or teaching lessons.
                  </p>

                  <div className="flex flex-row items-stretch gap-4">
                    <a
                      href="/udl/guide.png"
                      download
                      className="flex items-center justify-center gap-2 bg-[#30718A] hover:bg-[#255a6e] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-[#30718A]/20 active:scale-95 whitespace-nowrap"
                    >
                      <Download size={15} /> Download Leaflet
                    </a>
                    <button
                      onClick={() => window.open("/udl/guide.png", "_blank")}
                      className="flex items-center justify-center gap-2 bg-white border-2 border-[#30718A] text-[#30718A] hover:bg-[#30718A]/5 px-8 py-4 rounded-xl font-bold transition-all whitespace-nowrap cursor-pointer"
                    >
                      <Eye size={15} /> Preview Full Size
                    </button>
                  </div>
                </div>

                {/* Right: Modern Image Preview Side */}
                <div className="flex-1 min-h-[400px] relative group  bg-gray-100">
                  <img
                    src="/udl/guide.png"
                    alt="UDL Leaflet Preview"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-95"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* 2. CASE STUDY: AHAMED */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#30718A] mb-8">
              Integrating UDL Principles into Sri Lankan Classrooms through Case
              Studies
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                The case studies presented on this platform illustrate how the
                principles of Universal Design for Learning (UDL) and Assistive
                Technology (AT) can be meaningfully applied in Sri Lankan
                classroom contexts. While these examples are not drawn from
                specific real-life classrooms, they are based on authentic and
                culturally relevant scenarios that reflect the everyday
                experiences, challenges, and opportunities faced by Sri Lankan
                teachers. Each story demonstrates how educators can adapt UDL
                principles—engagement, representation, and action and
                expression—through the use of practical, low-cost, and locally
                feasible assistive tools. These case studies are designed to
                connect theory with practice, showing how inclusive strategies
                can be implemented in both rural and urban classrooms with
                limited resources. By exploring these examples, teachers can
                envision how similar approaches can be incorporated into their
                own teaching, helping to build inclusive, strength-based
                learning environments for neurodiverse students across Sri
                Lanka.
              </p>
            </div>
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mt-15">
              {/* Header with Student Profile */}

              <div className="bg-[#4a90a4] p-8 text-white">
                <h2 className="text-4xl font-bold">Ahamed’s Story</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <div>
                    <strong>Age:</strong> 11 years
                  </div>
                  <div>
                    <strong>Grade:</strong> 6
                  </div>
                  <div>
                    <strong>School:</strong> Govt School, Galle
                  </div>
                  <div>
                    <strong>Need:</strong> Dysgraphia
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-10">
                {/* Classroom Challenge */}
                <div>
                  <h4 className="text-xl font-bold text-red-600 mb-3 flex items-center gap-2 underline decoration-2 underline-offset-4">
                    Classroom Challenge
                  </h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    Ahamed paid attention in lessons but rarely completed
                    written tasks. During Social Studies, he could explain ideas
                    verbally but became frustrated when copying long notes from
                    the board. His teacher, Ms. Lakshmi, wanted to support him
                    using UDL so he could access content, engage in learning,
                    and demonstrate understanding effectively.
                  </p>
                </div>

                {/* UDL in Action */}
                <div>
                  <h4 className="text-xl font-bold text-[#30718A] mb-6">
                    UDL in Action
                  </h4>
                  <div className="space-y-6">
                    {/* Principle 1 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        1. Multiple Means of Engagement – The “Why” of Learning
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Ms. Lakshmi connected lessons to real-life examples
                          from Ahamed’s community, like local temples, markets,
                          and schools.
                        </li>
                        <li>
                          She offered choice in activities, allowing Ahamed to
                          use visuals or oral explanations instead of writing
                          long paragraphs.
                        </li>
                        <li>
                          Group work encouraged collaboration, building
                          motivation and confidence.
                        </li>
                      </ul>
                    </div>

                    {/* Principle 2 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#4a90a4]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        2. Multiple Means of Representation – The “What” of
                        Learning
                      </h5>
                      <p className="text-sm text-gray-500 mb-2 font-medium">
                        Lessons were presented in different formats:
                      </p>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>Maps, timelines, and labelled diagrams.</li>
                        <li>Printed handouts with pictures and short notes.</li>
                        <li>
                          Sinhala and English text with colour-coded highlights.
                        </li>
                        <li>
                          Ahamed could follow discussions using cue cards with
                          symbols to organize ideas.
                        </li>
                        <li>
                          Pairing with a classmate allowed him to contribute
                          verbally while the partner wrote.
                        </li>
                      </ul>
                    </div>

                    {/* Principle 3 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        3. Multiple Means of Action and Expression – The “How”
                        of Learning
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Ahamed was allowed to show understanding in ways that
                          matched his strengths: Drawing diagrams, explaining
                          orally, or using cue cards/maps.
                        </li>
                        <li>
                          Assessments were strength-based, focusing on ideas and
                          comprehension rather than handwriting.
                        </li>
                        <li>
                          Ms. Lakshmi used flexible rubrics to recognize
                          Ahamed’s oral and visual contributions, helping him
                          demonstrate true learning potential.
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
                      Ahamed became more active in lessons and group activities.
                    </li>
                    <li>
                      He gained confidence in answering questions and presenting
                      ideas orally.
                    </li>
                    <li>
                      His understanding of Social Studies improved, and he felt
                      more positive and motivated about learning.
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
                    “Ahamed already understood the lessons — he just needed
                    multiple ways to engage, process, and show what he knows.
                    UDL and strength-based assessment helped him participate and
                    succeed in ways that suited his strengths.”
                  </p>
                  <p className="mt-4 font-bold text-[#4a90a4]">
                    — Ms. Lakshmi, Grade 6 Teacher
                  </p>
                </div>

                {/* Key Takeaways for Teachers */}
                <div className="bg-[#f0f7f9] p-6 rounded-xl">
                  <h4 className="font-bold text-[#30718A] mb-4 flex items-center gap-2">
                    <Info size={20} /> Key Takeaways for Teachers
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-sm text-gray-700">
                    <li>
                      <strong>Engagement:</strong> Connect lessons to interests;
                      provide choices.
                    </li>
                    <li>
                      <strong>Representation:</strong> Use visuals, oral text,
                      color coding, and symbols.
                    </li>
                    <li>
                      <strong>Action & Expression:</strong> Use drawings, oral
                      explanations, and models.
                    </li>
                    <li>
                      <strong>Strength-Based:</strong> Use flexible rubrics and
                      focus on what they CAN do.
                    </li>
                    <li>
                      <strong>Peer Collaboration:</strong> Encourage teamwork to
                      maximize participation.
                    </li>
                  </ul>
                </div>

                {/* Downloadable Image Card */}
                <ImageDownloadCard
                  src="/udl/ahamed.png"
                  alt="Ahamed Case Study Infographic"
                  downloadPath="/udl/ahamed.png"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. CASE STUDY: KASUN */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              {/* Header with Student Profile */}
              <div className="bg-[#30718A] p-8 text-white">
                <h2 className="text-4xl font-bold">Kasun’s Story</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <div>
                    <strong>Age:</strong> 12 years
                  </div>
                  <div>
                    <strong>Grade:</strong> 7
                  </div>
                  <div>
                    <strong>School:</strong> Monaragala District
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
                    Classroom Challenge
                  </h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    Kasun’s teacher, Mr. Silva, noticed that he often left tasks
                    incomplete, became distracted during lessons, and disrupted
                    peers unintentionally. Traditional teaching methods — long
                    explanations, copying from the board, and individual written
                    exercises — did not match his learning style. Mr. Silva
                    wanted to support Kasun using UDL so he could remain
                    engaged, access content, and demonstrate understanding in
                    ways suited to his strengths.
                  </p>
                </div>

                {/* UDL in Action */}
                <div>
                  <h4 className="text-xl font-bold text-[#30718A] mb-6">
                    UDL in Action
                  </h4>
                  <div className="space-y-6">
                    {/* Principle 1 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        1. Multiple Means of Engagement – The “Why” of Learning
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Lessons were linked to real-life activities relevant
                          to Kasun’s village (e.g., farming, local markets, and
                          community events).
                        </li>
                        <li>
                          Mr. Silva allowed choice in activities, letting Kasun
                          work on tasks he found interesting first.
                        </li>
                        <li>
                          Short movement breaks were incorporated to help Kasun
                          release energy and refocus.
                        </li>
                        <li>
                          He worked in small peer groups so he could collaborate
                          and stay motivated without being isolated.
                        </li>
                      </ul>
                    </div>

                    {/* Principle 2 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#4a90a4]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        2. Multiple Means of Representation – The “What” of
                        Learning
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Information was presented in short, clear steps with
                          visual cues (diagrams, drawings, charts).
                        </li>
                        <li>
                          Mr. Silva used bilingual explanations
                          (Sinhala/English) and repeated key points verbally.
                        </li>
                        <li>
                          Tasks were chunked into smaller parts, and Kasun was
                          encouraged to use cue cards or simple sketches to
                          organize ideas.
                        </li>
                      </ul>
                    </div>

                    {/* Principle 3 */}
                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#30718A]">
                      <h5 className="font-bold text-gray-900 mb-2">
                        3. Multiple Means of Action and Expression – The “How”
                        of Learning
                      </h5>
                      <ul className="list-disc ml-5 space-y-2 text-gray-600">
                        <li>
                          Kasun could present ideas orally, draw diagrams, or
                          act out concepts in small groups instead of completing
                          long written assignments.
                        </li>
                        <li>
                          Assessments focused on strength-based outcomes,
                          emphasizing his reasoning, creativity, and
                          participation rather than written output.
                        </li>
                        <li>
                          Mr. Silva used flexible rubrics to value effort,
                          engagement, and understanding.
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
                      Kasun became more engaged and completed tasks more
                      consistently.
                    </li>
                    <li>
                      His participation in discussions and group projects
                      increased.
                    </li>
                    <li>
                      He gained confidence and enthusiasm for learning, and his
                      classmates began appreciating his contributions in
                      creative and oral tasks.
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
                    “Kasun already had the ideas and energy to learn. By giving
                    him movement, choice, and flexible ways to show knowledge,
                    he began participating and excelling. UDL and strength-based
                    assessment helped us focus on what he can do, not what he
                    struggles with.”
                  </p>
                  <p className="mt-4 font-bold text-[#4a90a4]">
                    — Mr. Silva, Grade 7 Teacher
                  </p>
                </div>

                {/* Key Takeaways for Teachers */}
                <div className="bg-[#f0f7f9] p-6 rounded-xl">
                  <h4 className="font-bold text-[#30718A] mb-4 flex items-center gap-2">
                    <Info size={20} /> Key Takeaways for Teachers
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                    <li>
                      <strong>Engagement:</strong> Connect to local experiences;
                      allow movement.
                    </li>
                    <li>
                      <strong>Representation:</strong> Use short steps, visuals,
                      and bilingual cues.
                    </li>
                    <li>
                      <strong>Action & Expression:</strong> Use speech,
                      drawings, and acting.
                    </li>
                    <li>
                      <strong>Strength-Based:</strong> Focus on creativity, not
                      just written work.
                    </li>
                    <li>
                      <strong>Peer Support:</strong> Small-group collaboration
                      is key.
                    </li>
                  </ul>
                </div>

                {/* Downloadable Image Card */}
                <ImageDownloadCard
                  src="/udl/kasun.png"
                  alt="Kasun Case Study Infographic"
                  downloadPath="/udl/kasun.png"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. SBA SECTION */}
        <AnimatedSection className="py-20 bg-[#f9fafb]">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
              <h2 className="text-3xl font-bold text-[#30718A] mb-8">
                Strength-Based Assessment (SBA) and Its Connection to UDL
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Strength-Based Assessment (SBA) is an approach that focuses on
                  what learners can do, rather than what they struggle with.
                  Instead of only identifying difficulties, it highlights
                  students’ skills, interests, and cultural strengths as the
                  foundation for learning and growth.
                </p>
                <p>
                  Traditional or deficit-based assessments often assume that all
                  students learn and express knowledge in the same way (Kida et
                  al., 2016). This can lead to an incomplete understanding of
                  students’ true abilities—especially for learners with
                  disabilities or learning differences (Puranik, 2024). Such
                  systems often overlook the cultural and contextual factors
                  that shape how students learn (Abayasekara, 2020;
                  Kusumaningsih, 2021).
                </p>
                <p>
                  In contrast, UDL and Strength-Based Assessment share the same
                  philosophy: learning should be flexible, accessible, and
                  inclusive from the start. The UDL framework encourages
                  teachers to plan lessons and assessments that allow multiple
                  ways for students to show what they know, reducing barriers
                  and promoting fairness (Pisha & Coyne, 2001).
                </p>
                <p>
                  By using Equitable Assessment Arrangements (EAA) — such as
                  oral responses, visuals, or alternative formats — teachers can
                  give every learner the chance to meet learning outcomes in
                  ways that suit their strengths (Bessant, 2012; RMIT
                  University, n.d.). Together, UDL and SBA promote a shift from
                  seeing differences as challenges to viewing them as unique
                  opportunities for learning — ensuring that all students,
                  regardless of ability or background, can demonstrate their
                  potential.
                </p>
              </div>
              <ImageDownloadCardSBA
                src="/udl/SBAimage.png"
                alt="SBA Framework"
                downloadPath="/udl/SBAimage.png"
              />
            </div>
          </div>
        </AnimatedSection>
      </main>

      <Footer />
      <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
    </div>
  );
}
