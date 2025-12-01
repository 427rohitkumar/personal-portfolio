import ContactSection from "@/components/ui/ContactSection";
import { Experience } from "@/components/ui/Experience";
import { HeroSection } from "@/components/ui/HeroSection";
import PricingSection from "@/components/ui/PricingSection";
import { ProjectActivity } from "@/components/ui/ProjectActivity";
import { ProjectSection } from "@/components/ui/ProjectSection";
import { Skills } from "@/components/ui/Skills";
import StatsSection from "@/components/ui/StatsSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
     <HeroSection/>

     <Experience/>
     <StatsSection/>
     <Skills/>
     <ProjectActivity/>
     <ProjectSection/>
     <PricingSection/>
     <ContactSection/>
    </>
  );
}
