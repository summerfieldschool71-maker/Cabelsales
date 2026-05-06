import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 2 },
      "(min-width: 1024px)": { slidesToScroll: 3 },
    }
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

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
    <section className="py-16 sm:py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Trusted by Industry Leaders</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            See what procurement managers and electrical contractors have to say about our products and services.
          </p>
        </div>

        <div className="embla overflow-hidden -mx-4 px-4 py-4 sm:py-8" ref={emblaRef}>
          <div className="flex touch-pan-y -ml-4">
            {reviews.map((review, index) => (
              <div 
                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-4 relative" 
                key={review.id}
              >
                <Card className="h-full border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 bg-white rounded-2xl group hover:-translate-y-1">
                  <CardContent className="p-6 sm:p-8 flex flex-col h-full relative overflow-hidden">
                    {/* Decorative quote mark */}
                    <div className="absolute top-6 right-6 text-6xl text-slate-100 font-serif font-black leading-none pointer-events-none group-hover:text-primary/5 transition-colors">"</div>
                    
                    <div className="flex text-accent mb-6 relative z-10">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current group-hover:scale-110 transition-transform delay-[${i * 50}ms]" />
                      ))}
                    </div>
                    <blockquote className="text-slate-700 italic flex-1 mb-8 text-base sm:text-lg font-medium leading-relaxed relative z-10">
                      "{review.quote}"
                    </blockquote>
                    <div className="flex items-center gap-4 mt-auto relative z-10 pt-6 border-t border-slate-100">
                      <Avatar className="h-12 w-12 border-2 border-primary/20 shadow-sm">
                        <AvatarFallback className="bg-primary text-white font-bold">
                          {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-bold text-slate-900 group-hover:text-primary transition-colors">{review.name}</div>
                        <div className="text-sm text-accent font-bold">{review.designation}</div>
                        <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-0.5">{review.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(Math.ceil(reviews.length / 1))].map((_, index) => {
            if (!emblaApi) return null;
            const snapPoints = emblaApi.scrollSnapList();
            if (index >= snapPoints.length) return null;

            return (
              <button
                key={index}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  index === selectedIndex ? "bg-accent w-8 shadow-sm" : "bg-slate-300 hover:bg-slate-400 w-2.5"
                }`}
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to review set ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
