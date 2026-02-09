import { Hero } from "@/components/home/Hero";
import { ValueProps } from "@/components/home/ValueProps";
import { MascotSection } from "@/components/home/MascotSection";
import { Stats } from "@/components/home/Stats";
import { Courses } from "@/components/home/Courses";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Hero />
      <ValueProps />
      <MascotSection />
      <Stats />
      <Courses />
      <FAQ />
      <CTA />
    </main>
  );
}
