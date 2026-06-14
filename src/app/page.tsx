import { Hero } from "@/components/Hero";
import { FeaturedContent } from "@/components/FeaturedContent";
import { Methodology } from "@/components/Methodology";
import { CompaniesGrid } from "@/components/CompaniesGrid";
import { Newsletter } from "@/components/Newsletter";

export default function Home() {
  return (
    <main id="main" className="relative z-10">
      <Hero />
      <FeaturedContent />
      <Methodology />
      <CompaniesGrid />
      <Newsletter />
    </main>
  );
}
