import { Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-primary relative overflow-hidden">
      {/* Abstract Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
      <div className="absolute -top-48 -right-48 w-96 h-96 bg-accent/30 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md">
          Need cables for your next project?
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-medium drop-shadow-sm">
          Send us your BOQ (Bill of Quantities) for the most competitive bulk rates and precise delivery schedules.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold text-lg h-14 px-8 w-full sm:w-auto shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all group">
            <Mail className="mr-2 w-5 h-5" />
            Get Instant Quote
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent text-white border-2 border-white/50 hover:bg-white/10 hover:border-white font-bold text-lg h-14 px-8 w-full sm:w-auto backdrop-blur-sm transition-all hover:shadow-lg group">
            <Phone className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            Call +91-98100 00000
          </Button>
        </div>
      </div>
    </section>
  );
}
