import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Founder from "@/components/Founder";
import Hello from "@/components/Hello";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Ourvalues from "@/components/Our values";
import Project from "@/components/Project";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hello />
      <Hero />
      <About />
      <Project />
      <Ourvalues />
      <CTA />
      <Founder />
      <Footer />
    </>
  );
}
