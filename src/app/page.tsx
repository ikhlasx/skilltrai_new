import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Solutions from "@/components/home/Solutions";
import { AiCoachStrip, Faq, ProcessAndCoaching, WaysToWork } from "@/components/home/HomeSections";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-dvh bg-mist">
      <Navigation />
      <main className="sk">
        <HeroSection />
        <Solutions />
        <ProcessAndCoaching />
        <WaysToWork />
        <Faq />
        <AiCoachStrip />
      </main>
      <Footer edgeClassName="bg-mist" />
    </div>
  );
}
