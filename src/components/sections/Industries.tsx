import { motion } from "framer-motion";
import { Building2, Zap, Factory, HardHat, Server, Train, Fan, Droplets } from "lucide-react";
import { Card } from "@/components/ui/card";

const industries = [
  { name: "Real Estate & Construction", icon: Building2 },
  { name: "Power & Energy", icon: Zap },
  { name: "Oil & Gas", icon: Droplets },
  { name: "Manufacturing", icon: Factory },
  { name: "Infrastructure", icon: HardHat },
  { name: "Renewable Energy", icon: Fan },
  { name: "IT & Data Centers", icon: Server },
  { name: "Railways", icon: Train },
];

export function Industries() {
  return (
    <section id="industries" className="py-16 sm:py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Industries We Serve</h2>
            <div className="w-16 h-1.5 bg-accent mb-6 rounded-full mx-auto md:mx-0" />
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              From mega-infrastructure projects to commercial real estate, we supply mission-critical cabling solutions across core industrial sectors.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="p-4 sm:p-6 h-full flex flex-col items-center justify-center text-center border-slate-200 hover:border-accent hover:shadow-xl transition-all duration-300 group cursor-default hover:-translate-y-1">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary group-hover:shadow-md">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 transition-transform group-hover:scale-110 duration-300" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-primary transition-colors">{industry.name}</h3>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
