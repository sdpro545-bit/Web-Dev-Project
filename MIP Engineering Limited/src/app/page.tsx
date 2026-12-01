import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceTicker from "@/components/ServiceTicker";
import AboutStatement from "@/components/AboutStatement";
import DescentStory from "@/components/DescentStory";
import ServicesGrid from "@/components/ServicesGrid";
import { BentoStats } from "@/components/BentoStats";
import { Approach } from "@/components/Approach";
import { SafetyBand } from "@/components/SafetyBand";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <ServiceTicker />
        <AboutStatement />
        <DescentStory />
        <ServicesGrid />
        <BentoStats />
        <Approach />
        <SafetyBand />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
