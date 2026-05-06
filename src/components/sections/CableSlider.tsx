import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import imgTesconBox from "@/assets/images/slider-spools.png";
import imgTesconFeatures from "@/assets/images/slider-house-wires.png";
import imgTesconCollage from "@/assets/images/slider-copper.png";

const slides = [
  { image: imgTesconBox, title: "TESCON 1.5 sq.mm Wire & Cables", spec: "ISI Certified | IS:694 | CM/L-2665668" },
  { image: imgTesconCollage, title: "Complete TESCON Product Range", spec: "Premium Copper Conductors with Superior Insulation" },
  { image: imgTesconFeatures, title: "Safe. Reliable. Durable.", spec: "Quality • Flexibility • Safety • Durability" },
];

export function CableSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(autoplay);
  }, [emblaApi]);

  return (
    <section className="py-16 sm:py-24 bg-slate-50 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12 text-center">
         <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Our Premium Stock</h2>
         <div className="w-16 h-1.5 bg-accent mx-auto rounded-full" />
      </div>
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="embla overflow-hidden rounded-2xl shadow-2xl border border-slate-200 bg-white" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {slides.map((slide, index) => (
              <div
                className="flex-[0_0_100%] min-w-0 relative"
                key={index}
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[3/2] overflow-hidden bg-slate-100 flex items-center justify-center">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 via-primary/80 to-transparent flex flex-col justify-end p-6 sm:p-10 lg:p-12 pt-16">
                    <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-2 drop-shadow-md tracking-tight">{slide.title}</h3>
                    <p className="text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl font-medium drop-shadow">{slide.spec}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-0 sm:left-2 lg:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary border-slate-200 shadow-xl rounded-full w-10 h-10 sm:w-12 sm:h-12 hidden sm:flex hover:scale-110 transition-all z-10"
          onClick={scrollPrev}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="absolute right-0 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary border-slate-200 shadow-xl rounded-full w-10 h-10 sm:w-12 sm:h-12 hidden sm:flex hover:scale-110 transition-all z-10"
          onClick={scrollNext}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>

        {/* Dots */}
        <div className="flex justify-center gap-2 sm:gap-3 mt-6 sm:mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                index === selectedIndex ? "bg-accent w-8 sm:w-10 shadow-sm" : "bg-slate-300 hover:bg-slate-400 w-2.5"
              }`}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
