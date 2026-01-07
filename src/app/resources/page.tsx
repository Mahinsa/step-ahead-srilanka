// Example for app/udl/page.tsx
"use client";
import { motion } from "framer-motion";
import AnimatedSection from "@/app/components/AnimatedSection";

export default function UDLPage() {
  return (
    <main className="min-h-screen pt-10">
      <AnimatedSection className="py-20 text-center">
        <h1 className="text-4xl font-bold text-[#30718A]">
          Universal Design for Learning
        </h1>
        <p className="mt-4 text-gray-600">
          Coming Soon: Culturally relevant UDL strategies for Sri Lanka.
        </p>
      </AnimatedSection>
    </main>
  );
}
