import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { FeaturedContent } from "@/components/FeaturedContent";
import { Methodology } from "@/components/Methodology";
import { CompaniesGrid } from "@/components/CompaniesGrid";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="relative z-10">
        <Hero />
        <FeaturedContent />
        <Methodology />
        <CompaniesGrid />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
