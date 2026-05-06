import { motion } from "framer-motion";
import { Zap, Activity, Cable, Sun, Network, Home, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import houseWiresImg from "@/assets/images/category-house-wires.png";
import powerCablesImg from "@/assets/images/category-power-cables.png";
import controlCablesImg from "@/assets/images/category-control-cables.png";
import flexibleCablesImg from "@/assets/images/category-flexible-cables.png";
import solarCablesImg from "@/assets/images/category-solar-cables.png";
import lanCablesImg from "@/assets/images/category-lan-cables.png";
import { productCategories } from "@/data/products";

const iconMap = [Home, Zap, Activity, Cable, Sun, Network];
const imageMap = [houseWiresImg, powerCablesImg, controlCablesImg, flexibleCablesImg, solarCablesImg, lanCablesImg];

const categories = productCategories.slice(0, 6).map((cat, idx) => ({
  title: cat.name,
  description: cat.description,
  icon: iconMap[idx % iconMap.length],
  image: imageMap[idx % imageMap.length],
  href: `/products#${cat.id}`,
}));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ProductCategories() {
  return (
    <section id="products" className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-slate-50/50 -z-10" />
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Product Range</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Comprehensive inventory of industrial-grade cables spanning multiple applications and specifications. All stock is 100% genuine and BIS certified.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full flex flex-col overflow-hidden group bg-white border border-slate-200 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-primary/20">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-50 relative group-hover:bg-primary/5 transition-colors">
                    <img 
                      src={category.image} 
                      alt={category.title}
                      className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center transition-colors group-hover:bg-primary border border-slate-100">
                      <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                    </div>
                  </div>
                  <CardHeader className="pt-6 pb-2 px-6">
                    <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-6 flex-1">
                    <CardDescription className="text-base text-slate-600 font-medium leading-relaxed">
                      {category.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="px-6 pb-6 pt-4 border-t border-slate-100 mt-auto bg-slate-50 group-hover:bg-blue-50/50 transition-colors">
                    <a href={category.href} className="w-full flex items-center justify-between text-primary font-bold hover:text-accent transition-colors text-sm uppercase tracking-wide group/link">
                      <span>View range & specs</span>
                      <ArrowRight className="w-5 h-5 transform group-hover/link:translate-x-1.5 transition-transform" />
                    </a>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
