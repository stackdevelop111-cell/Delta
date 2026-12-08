import { useState } from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import Header from "./components/Header";
import Hero, { Marquee } from "./components/Hero";
import About from "./components/About";
import Programmes from "./components/Programmes";
import Options from "./components/Options";
import Approach from "./components/Approach";
import Reviews from "./components/Reviews";
import Admissions from "./components/Admissions";
import Visit from "./components/Visit";
import StudyTools from "./components/StudyTools";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import { CONTACT, type StudyPlan } from "./data";

export default function App() {
  const [plan, setPlan] = useState<StudyPlan | null>(null);

  return (
    <div className="min-h-screen bg-cream-50 pb-[64px] sm:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-cream-50"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Programmes />
        <Options onApply={setPlan} />
        <Approach />
        <Reviews />
        <Admissions initialPlan={plan} />
        <Visit />
        <StudyTools onApply={setPlan} />
        <Faq />
      </main>

      <Footer />

      {/* Mobile quick actions */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/12 bg-cream-50/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
        <div className="flex items-center gap-2">
          <a
            href={CONTACT.phoneHref}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest-900/20 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-forest-900"
          >
            <Phone size={13} aria-hidden="true" />
            Call
          </a>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest-900/20 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-forest-900"
          >
            <MessageCircle size={13} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="#admissions"
            className="flex flex-[1.2] items-center justify-center gap-1.5 rounded-full bg-forest-900 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-cream-50"
          >
            Enquire
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
