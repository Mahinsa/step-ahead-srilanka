import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Step Ahead Sri Lanka",
  description:
    "Empowering Sri Lankan educators to build neurodiverse-friendly classrooms through Universal Design for Learning.",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
