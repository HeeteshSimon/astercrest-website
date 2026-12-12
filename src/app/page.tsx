import { Hero } from "@/components/home/hero";
import { Capabilities } from "@/components/home/capabilities";
import { ServicesSection } from "@/components/home/services-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { Why } from "@/components/home/why";
import { Process } from "@/components/home/process";
import { FinalCta } from "@/components/shared/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <ServicesSection />
      <FeaturedWork />
      <Why />
      <Process />
      <FinalCta />
    </>
  );
}
