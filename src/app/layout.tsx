import type { Metadata } from "next";
import { Outfit, Orbitron } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Samudrala Hari Saran | Java Full Stack Developer & Cybersecurity Enthusiast",
  description: "Futuristic 3D developer portfolio of Samudrala Hari Saran. Specializing in Java, Spring Boot, cloud deployments, and cybersecurity solutions.",
  keywords: [
    "Samudrala Hari Saran",
    "Java Full Stack Developer",
    "Cybersecurity Specialist",
    "Spring Boot Developer",
    "ATS Resume Analyser",
    "React Developer",
    "Cloud Engineer"
  ],
  authors: [{ name: "Samudrala Hari Saran" }],
  openGraph: {
    title: "Samudrala Hari Saran | Portfolio",
    description: "Futuristic 3D developer portfolio showcasing full-stack applications and cybersecurity projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samudrala Hari Saran | Portfolio",
    description: "Futuristic 3D developer portfolio showcasing full-stack applications and cybersecurity projects.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${orbitron.variable} bg-[#020408] text-gray-100 min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
