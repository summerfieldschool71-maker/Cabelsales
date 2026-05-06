import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import imgHouseWires from "@/assets/images/category-house-wires.png";
import imgPowerCables from "@/assets/images/category-power-cables.png";
import imgSolarCables from "@/assets/images/category-solar-cables.png";
import imgLanCables from "@/assets/images/category-lan-cables.png";

const topProducts = [
  {
    id: 1,
    name: "FR PVC House Wire 2.5 sqmm",
    spec: "90m Roll • 100% Copper",
    image: imgHouseWires,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "LT XLPE Power Cable 4 Core 16 sqmm",
    spec: "Armored • Aluminium",
    image: imgPowerCables,
    badge: "High Demand",
  },
  {
    id: 3,
    name: "Solar DC Cable 6 sqmm",
    spec: "Tinned Copper • UV Resistant",
    image: imgSolarCables,
    badge: "New",
  },
  {
    id: 4,
    name: "CCTV Coaxial RG6 + Power",
    spec: "3+1 Construction • 90m",
    image: imgLanCables,
  },
  {
    id: 5,
    name: "FRLS Multicore Wire 4.0 sqmm",
    spec: "Fire Retardant Low Smoke",
    image: imgHouseWires,
  },
  {
    id: 6,
    name: "HT XLPE Cable 11kV 3 Core 95 sqmm",
    spec: "Armored HT Cable",
    image: imgPowerCables,
  },
  {
    id: 7,
    name: "Submersible Flat Cable 3 Core 2.5 sqmm",
    spec: "Flexible Water Resistant",
    image: imgHouseWires,
  },
  {
    id: 8,
    name: "Cat6 UTP LAN Cable",
    spec: "305m Box • Solid Copper",
    image: imgLanCables,
    badge: "Bulk Value",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function TopProducts() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Top Selling Products</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-lg text-slate-600 font-medium">
            Most requested cables across India this quarter. Ready for immediate dispatch.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {topProducts.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <Card className="h-full overflow-hidden group bg-white border border-slate-200 hover:border-primary/20 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] flex flex-col relative">
                {product.badge && (
                  <Badge className="absolute top-4 right-4 z-10 bg-accent text-white border-none font-bold px-3 py-1 shadow-sm">
                    {product.badge}
                  </Badge>
                )}
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                </div>
                <CardContent className="p-5 flex-1 flex flex-col relative">
                  {/* Decorative line that slides in */}
                  <div className="absolute top-0 left-5 right-5 h-[2px] bg-accent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  
                  <h3 className="font-bold text-slate-900 text-lg mb-2 mt-2 leading-tight group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 text-sm font-medium mb-6 flex-1">
                    {product.spec}
                  </p>
                  
                  <Button asChild className="w-full font-bold bg-white text-primary border-2 border-primary/20 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm group-hover:shadow-md">
                    <Link href="/contact">Get Quote</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
