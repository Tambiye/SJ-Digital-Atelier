
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "@/styles/navbar.css";
import "@/styles/footer.css"
import "@/styles/hero.css"
import "@/styles/about.css"
import "@/styles/projects.css"
import "@/styles/skills.css"


export const metadata: Metadata = {
  title: "Sonia Jamabo | Frontend Developer & Creative Builder",
  description:
    "I'm Sonia Jamabo, a frontend developer passionate about building thoughtful, beautiful and impactful digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
