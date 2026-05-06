import { motion } from "framer-motion";
import factoryImage from "@/assets/images/about-factory.png";

const stats = [
  { value: "25+", label: "Years in Business" },
  { value: "100+", label: "Cities Served Pan-India" },
  { value: "15+", label: "Authorized Brands" },
  { value: "10k+", label: "Tonnes Delivered" },
];

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-slate-900/20" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-white drop-shadow-md">The CableSale Advantage</h2>
            <div className="w-16 h-1.5 bg-accent mb-8 rounded-full mx-auto lg:mx-0 shadow-[0_0_10px_rgba(250,135,25,0.5)]" />
            
            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-6 font-medium drop-shadow-sm max-w-2xl mx-auto lg:mx-0">
              Based in the industrial heart of New Delhi, CableSale has grown to become one of North India's largest authorized wholesalers and distributors of industrial wires and cables.
            </p>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-10 font-medium drop-shadow-sm max-w-2xl mx-auto lg:mx-0">
              We bridge the gap between top-tier manufacturers and core infrastructure projects. Our vast ready-stock inventory ensures that your procurement timelines are met without compromise, delivering critical components straight to your site anywhere in India.
            </p>

            <div className="grid grid-cols-2 gap-6 sm:gap-8 max-w-xl mx-auto lg:mx-0">
              {stats.map((stat, index) => (
                <div key={index} className="border-l-2 border-accent pl-4 text-left">
                  <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1 drop-shadow-md">{stat.value}</div>
                  <div className="text-sm text-white/80 font-semibold uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
              <img 
                src={factoryImage} 
                alt="CableSale warehouse and distribution center" 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 sm:w-48 h-32 sm:h-48 bg-accent/30 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-white/20 rounded-2xl -z-10 translate-x-4 -translate-y-4 hidden sm:block" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
