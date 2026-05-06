import { motion } from "framer-motion";
import { Shield, Award, IndianRupee, Truck, HeadphonesIcon, Scissors } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Authorized Distributor",
    description: "Direct partnerships with leading manufacturers ensuring 100% genuine products."
  },
  {
    icon: Award,
    title: "ISI/BIS Certified Stock",
    description: "All products meet stringent Indian and international quality standards."
  },
  {
    icon: IndianRupee,
    title: "Wholesale Bulk Pricing",
    description: "Competitive procurement rates optimized for large-scale projects and OEMs."
  },
  {
    icon: Truck,
    title: "Fast Pan-India Dispatch",
    description: "Robust logistics network delivering to project sites across the country."
  },
  {
    icon: HeadphonesIcon,
    title: "Technical Support",
    description: "Expert engineering team to assist with specs, sizing, and selection."
  },
  {
    icon: Scissors,
    title: "Custom Cut Lengths",
    description: "Flexible delivery options tailored exactly to your site requirements."
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Why Procurement Teams Trust Us</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors border border-slate-100 group-hover:border-primary">
                  <Icon className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{reason.title}</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
