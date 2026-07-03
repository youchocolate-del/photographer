import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/About";
import { Tariffs } from "@/components/Tariffs";
import { Reviews } from "@/components/Reviews";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/20 selection:text-secondary">
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Tariffs />
        <Reviews />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}