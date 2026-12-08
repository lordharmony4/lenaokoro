import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { JournalPreview } from "@/components/JournalPreview";
import { CtaBand } from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TestimonialSlider />
      <JournalPreview />
      <CtaBand tone="forest" title="Let us find your clear point of view." />
    </>
  );
}
