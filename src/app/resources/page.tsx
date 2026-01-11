"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Monitor,
  BarChart3,
  MoreHorizontal,
  ExternalLink,
  LucideIcon,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import InquiryDialog from "../components/InquiryDialog";
import AnimatedSection from "@/app/components/AnimatedSection";
import AnimatedHeading from "../components/AnimatedHeading";
import HeroSectionResources from "../components/HeroSectionResources";

interface ResourceLink {
  name: string;
  author: string;
  type?: string;
  url?: string;
}

interface ResourceSectionProps {
  title: string;
  icon: LucideIcon;
  links: ResourceLink[];
}

const ResourceSection = ({
  title,
  icon: Icon,
  links,
}: ResourceSectionProps) => (
  <div className="mb-16">
    {/* Modern "Read" Style Header */}
    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
      <div className="p-2 bg-[#30718A]/10 rounded-lg">
        <Icon className="text-[#30718A]" size={24} />
      </div>
      <h2 className="text-3xl font-serif font-semibold text-gray-800">
        {title}
      </h2>
    </div>

    {/* Two-Column Grid for Links */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
      {links.map((item, index) => (
        <div key={index} className="group">
          <a
            href={item.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#30718A] hover:text-[#255a6e] font-bold text-lg leading-tight transition-colors flex items-start gap-2 underline underline-offset-4 decoration-1 decoration-[#30718A]/30 hover:decoration-[#30718A]"
          >
            {item.name}
            <ExternalLink
              size={14}
              className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </a>
          {item.author && (
            <p className="text-gray-600 text-sm mt-1 font-medium">
              ({item.type ? `${item.type} by ` : ""}
              {item.author})
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
);

const resourceData: {
  title: string;
  icon: LucideIcon;
  links: ResourceLink[];
}[] = [
  {
    title: "UDL and Lesson Planning",
    icon: BookOpen,
    links: [
      { name: "Novak Education", author: "Katie Novak" },
      { name: "Five More Minutes", author: "Dr. Shelley Moore" },
      { name: "Building Thinking Classrooms", author: "Peter Liljedahl" },
      {
        name: "Student Diversity: Teaching Strategies",
        author: "Faye Brownlie & Leyton Schnellert",
        type: "Article",
      },
      { name: "Bring UDL to Life with Jamf", author: "CAST / Jamf resources" },
      { name: "CAST Website", author: "UDL resources and frameworks" },
    ],
  },
  {
    title: "Assistive Technology (AT) Tools",
    icon: Monitor,
    links: [
      { name: "Assistive Technology: A Resource", author: "Flippo et al." },
      { name: "WonderTree Practice", author: "Assistive tech strategies" },
      { name: "DIVERASIA", author: "Case examples and guidelines" },
      { name: "LIRNEasia", author: "Reports on technology access" },
      { name: "The Use of AT in Education", author: "UNICEF report" },
      { name: "Support Children with Autism", author: "Nuwanda Athawuda" },
    ],
  },
  {
    title: "Strength-Based Assessment",
    icon: BarChart3,
    links: [
      { name: "Softening the Edges", author: "Katie White" },
      { name: "Restorative Assessment", author: "Laura M. Greenstein" },
      { name: "Universal Assessment", author: "Shalini A. Abayasekara" },
    ],
  },
  {
    title: "Other Resources",
    icon: MoreHorizontal,
    links: [
      {
        name: "UNICEF Country Report – Sri Lanka",
        author: "Inclusive education insights",
      },
      { name: "Getting to Know You", author: "Leyton Schnellert" },
    ],
  },
];

export default function ResourcesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const openInquiryDialog = () => setIsDialogOpen(true);
  const closeInquiryDialog = () => setIsDialogOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header openInquiryDialog={openInquiryDialog} />

      <main className="flex-grow">
        <HeroSectionResources openInquiryDialog={openInquiryDialog} />

        {/* 1. INTRODUCTION SECTION */}
        <AnimatedSection id="about" className="mt-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <AnimatedHeading className="text-3xl text-center font-bold text-[#30718A] mb-8 uppercase tracking-widest">
              Deepening Knowledge for Inclusive Teaching
            </AnimatedHeading>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <p>
                This section of StepAhead is designed for teachers who wish to
                deepen their understanding of Universal Design for Learning
                (UDL) and Assistive Technology (AT), and to explore how these
                approaches can be effectively applied in Sri Lankan classrooms
                to support neurodiverse learners. The resources provided here
                include a curated selection of books, research articles, and
                online platforms that bridge global best practices with local
                relevance. Each source has been carefully chosen to offer
                teachers both theoretical insight and practical classroom
                strategies that align with inclusive education principles.
              </p>
              <p>
                To make navigation simple, materials are organized into clear
                categories such as UDL and Lesson Planning, Assistive Technology
                Tools, Strength-Based Assessment Practices, and Research and
                Policy. These classifications help teachers quickly locate
                resources that match their specific areas of interest or
                professional development goals.
              </p>
              <p>
                The recommended readings include contributions from
                international leaders in inclusive education—such as Katie
                Novak, Shelley Moore, and Peter Liljedahl—as well as Sri Lankan
                and regional research that reflects local experiences,
                challenges, and innovations. By engaging with these resources,
                teachers can build on their existing knowledge, discover new
                ideas, and continue developing inclusive, strength-based
                teaching practices that respond to the diverse needs of their
                students.
              </p>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-20 bg-white">
              {resourceData.map((section, idx) => (
                <ResourceSection
                  key={idx}
                  title={section.title}
                  icon={section.icon}
                  links={section.links}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>
      </main>

      <Footer />
      <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
    </div>
  );
}
