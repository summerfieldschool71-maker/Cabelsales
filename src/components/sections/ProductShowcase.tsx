import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import showcase1 from "@/assets/images/showcase-1.png";
import showcase2 from "@/assets/images/showcase-2.png";

const products = [
  {
    name: "FR-LSH Multicore House Wires",
    specs: "1100V • 100% Copper • Fire Retardant",
    image: showcase1,
  },
  {
    name: "XLPE Armored HT Power Cables",
    specs: "11kV - 33kV • Aluminum/Copper • Armored",
    image: showcase2,
  },
  {
    name: "Shielded Instrumentation Cables",
    specs: "300V/500V • Copper • Braided Shield",
    image: showcase1, // Reusing due to limited images, in real app would be distinct
  }
];

export function ProductShowcase() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-center md:text-left">
          <div className="max-w-2xl mx-auto md:mx-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Featured Inventory</h2>
            <div className="w-16 h-1.5 bg-accent mb-6 rounded-full mx-auto md:mx-0" />
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              High-demand products ready for immediate dispatch from our New Delhi warehouse.
            </p>
          </div>
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white font-bold w-full md:w-auto shadow-sm hover:shadow-md transition-all">
            View Complete Catalog
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border border-slate-200 group hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="aspect-[4/3] bg-slate-50 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                </div>
                <CardContent className="p-6 relative">
                  <div className="absolute top-0 left-6 right-6 h-[2px] bg-accent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors leading-tight mt-2">{product.name}</h3>
                  <div className="inline-block bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg text-sm font-semibold mb-6 shadow-inner border border-slate-200">
                    {product.specs}
                  </div>
                  <Button className="w-full bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white font-bold shadow-sm hover:shadow-md transition-all group/btn" asChild>
                    <a href="#contact">
                      Request Quote
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
