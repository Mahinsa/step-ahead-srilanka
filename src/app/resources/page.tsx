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
  <div className="mb-20">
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
      {
        name: "Novak Education",
        author: "Katie Novak",
        type: "Website",
        url: "https://www.novakeducation.com/",
      },
      {
        name: "Five More Minutes",
        author: "Dr. Shelley Moore",
        type: "Website",
        url: "https://www.drshelleymoore.com/",
      },
      {
        name: "Building Thinking Classrooms",
        author: "Peter Liljedahl",
        type: "Article",
        url: "https://peterliljedahl.com/wp-content/uploads/Building-Thinking-Classrooms-Feb-14-20151.pdf",
      },
      {
        name: "Student Diversity: Class Strategies",
        author: "Faye Brownlie & Leyton Schnellert",
        type: "Article",
        url: "https://www.amazon.ca/Student-Diversity-2nd-Faye-Brownlie/dp/1551381982",
      },
      {
        name: "Bringing Universal Design for Learning",
        author: "Jamf",
        type: "Article",
        url: "https://www.cast.org/what-we-do/universal-design-for-learning/",
      },
      {
        name: "CAST Website",
        author: "UDL Resources and Frameworks",
        url: "https://www.virtualgraffiti.asia/datasheets/jamf/universal-design-for-learning-ebook.pdf",
      },
    ],
  },
  {
    title: "Assistive Technology (AT) Tools",
    icon: Monitor,
    links: [
      {
        name: "Assistive Technology: A Resource For School Work & Community",
        author: "Flippo et al.",
        type: "Book",
        url: "https://www.amazon.ca/Assistive-Technology-Resource-School-Community/dp/1557661898",
      },
      {
        name: "WonderTree Practice",
        author: "Pediatric Hub with AT Strategies",
        url: "https://www.wondertreepractice.ca/post/assistive-technology-tools-to-support-neurodivergent-youth-and-adults",
      },
      {
        name: "DIVERSASIA",
        author: "Website",
        url: "https://diversasia-accessible-he.eu/2021/01/",
      },
      {
        name: "LIRNEasia",
        author: "Digital Policy Research for the Asia Pacific",
        url: "https://lirneasia.net/",
      },
      {
        name: "The Use of AT in Education",
        author: "A Guide for Teachers and Schools by UNICEF",
        url: "www.unicef.org/eca/media/30671/file/Teacher's%20guide%20for%20building%20capacity%20for%20assistive%20technology.pdf",
      },
      {
        name: "Using AT to Support Children with Autism Spectrum",
        author: "Nuwanda Athawuda",
        type: "Research Article",
        url: "https://jipe.sljol.info/articles/12/files/689993f5ba260.pdf",
      },
    ],
  },
  {
    title: "Strength-Based Assessment",
    icon: BarChart3,
    links: [
      {
        name: "Softening the Edges",
        author: "Katie White",
        type: "Book",
        url: "https://www.amazon.ca/Softening-Edges-Assessment-Responsible-Engagement-ebook/dp/B06XC7K84K",
      },
      {
        name: "Restorative Assessment: Strength-Based Practices",
        author: "Laura M. Greenstein",
        type: "Book",
        url: "https://www.amazon.ca/Restorative-Assessment-Strength-Based-Practices-Learners-ebook/dp/B07C6MXJQ1",
      },
      {
        name: "Universal Assessment",
        author: "Shalini A. Abayasekara",
        type: "Research Article",
        url: "https://www.researchgate.net/publication/354003815_Universal_Assessment_Reflections_on_Equitable_Evaluations_in_a_Sri_Lankan_Higher_Education_Classroom",
      },
    ],
  },
  {
    title: "Other Resources",
    icon: MoreHorizontal,
    links: [
      {
        name: "Disability-Inclusive Education Practices in Sri Lanka",
        author: "UNICEF",
        type: "Report",
        url: "https://www.unicef.org/rosa/media/17016/file/Country%20Profile%20-%20Sri%20Lanka.pdf",
      },
      {
        name: "Getting to Know You",
        author: "Leyton Schnellert",
        type: "Article",
        url: "https://www.academia.edu/37449037/Getting_to_Know_You",
      },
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
              Deepening Knowledge of Inclusive Teaching
            </AnimatedHeading>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700 text-justify">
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
                To make navigation simple, materials are organized into four
                categories; UDL and Lesson Planning, AT Tools, Strength-Based
                Assessment Practices, and Other Resources. These classifications
                help teachers quickly locate resources that match their specific
                areas of interest or professional development goals.
              </p>
              <p>
                The recommended readings include contributions from
                international leaders in inclusive education such as Katie
                Novak, Shelley Moore, and Peter Liljedahl as well as Sri Lankan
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

      <Footer openInquiryDialog={openInquiryDialog} />
      <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
    </div>
  );
}
