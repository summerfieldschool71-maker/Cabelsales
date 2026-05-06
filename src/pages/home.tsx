import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { TopProducts } from "@/components/sections/TopProducts";
import { Industries } from "@/components/sections/Industries";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Footer } from "@/components/sections/Footer";
import { CableSlider } from "@/components/sections/CableSlider";
import { CableAnimation } from "@/components/sections/CableAnimation";
import { VideoGallery } from "@/components/sections/VideoGallery";
import { Reviews } from "@/components/sections/Reviews";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CableSlider />
        <ProductCategories />
        <TopProducts />
        <CableAnimation />
        <Industries />
        <About />
        <WhyChooseUs />
        <VideoGallery />
        <ProductShowcase />
        <Reviews />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
