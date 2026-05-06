import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/images/hero-fallback.png";
import spoolImage from "@/assets/images/hero-spool-transparent.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full opacity-60"
          poster={heroImage}
        >
          <source src="https://videos.pexels.com/video-files/3201416/3201416-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        {/* Navy Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40 mix-blend-multiply" />
      </div>

      {/* Decorative Rotating Visual on Right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[120%] z-0 hidden lg:flex items-center justify-center pointer-events-none opacity-80">
        <motion.div
          animate={{ 
            y: [-15, 15, -15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full scale-75" />
          <img
            src={spoolImage}
            alt="Copper Cable Spool"
            className="w-[120%] max-w-[800px] object-contain object-right drop-shadow-2xl translate-x-1/4"
          />
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-semibold mb-6 backdrop-blur-sm border border-white/20 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              India's Trusted Industrial Cable Partner
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight drop-shadow-lg">
              Engineered for <br />
              <span className="text-accent drop-shadow-md">Industrial Scale.</span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-slate-200 mb-8 max-w-2xl leading-relaxed font-medium drop-shadow">
              Premium wholesaler and distributor of certified industrial wires and cables. 
              Supplying real-estate developers, electrical contractors, and OEMs across India with reliable, bulk inventory.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold text-lg h-14 px-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all" asChild>
                <a href="#contact">
                  Get Instant Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-bold text-lg h-14 px-8 backdrop-blur-sm transition-all hover:border-white/50" asChild>
                <a href="#products">
                  Browse Products
                </a>
              </Button>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
