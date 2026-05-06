import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { productCategories } from "@/data/products";

export default function Products() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Page Header */}
        <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-white py-16 sm:py-20 lg:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_50%)]" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <span className="inline-block bg-accent/20 text-accent border border-accent/30 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide mb-4">
                Complete Product Catalog
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
                Wires, Cables & Pipes
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 font-medium max-w-2xl">
                Browse our full range of {productCategories.reduce((s, c) => s + c.products.length, 0)}+ premium industrial products across {productCategories.length} categories. All stock is 100% genuine, BIS certified and ready for bulk dispatch.
              </p>
            </div>
          </div>
        </section>

        {/* Category Quick Nav */}
        <section className="sticky top-16 lg:top-20 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
              {productCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="shrink-0 px-4 py-2 rounded-full bg-slate-100 hover:bg-primary hover:text-white text-sm font-bold text-slate-700 transition-colors whitespace-nowrap"
                  data-testid={`link-cat-${cat.id}`}
                >
                  {cat.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Category Sections */}
        {productCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="py-12 sm:py-16 lg:py-20 even:bg-slate-50 scroll-mt-32"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  {category.name}
                </h2>
                <div className="w-16 h-1.5 bg-accent mb-5 rounded-full" />
                <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {category.products.map((product) => {
                  const specEntries = Object.entries(product.specs || {});
                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4 }}
                    >
                      <Card
                        id={product.id}
                        className="h-full flex flex-col overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 scroll-mt-32"
                        data-testid={`card-product-${product.id}`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 flex items-center justify-center">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-contain"
                              loading="lazy"
                            />
                          ) : (
                            <div className="text-slate-400 text-sm font-medium">No image</div>
                          )}
                        </div>
                        <CardContent className="p-6 flex-1 flex flex-col">
                          <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                            {product.name}
                          </h3>
                          {product.price && (
                            <div className="text-accent font-bold text-base mb-3">
                              {product.price}
                            </div>
                          )}
                          <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            {product.description}
                          </p>
                          {specEntries.length > 0 && (
                            <div className="border-t border-slate-100 pt-4 mb-4">
                              <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-3">
                                Product Details
                              </h4>
                              <dl className="grid grid-cols-1 gap-y-2 text-sm">
                                {specEntries.map(([k, v]) => (
                                  <div key={k} className="flex justify-between gap-3">
                                    <dt className="text-slate-500 font-medium">{k}</dt>
                                    <dd className="text-slate-900 font-semibold text-right">{v}</dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          )}
                          <div className="mt-auto pt-4 border-t border-slate-100">
                            <Button
                              asChild
                              className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
                              data-testid={`button-quote-${product.id}`}
                            >
                              <Link href="/contact">
                                Request Quote
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="bg-primary text-white py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <CheckCircle2 className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
              Need a Custom Bulk Quote?
            </h2>
            <p className="text-lg text-blue-100 mb-8 font-medium">
              Tell us your requirement — sizes, brands, quantities — and our team will respond with a competitive quote within hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-8">
                <Link href="/contact">Request Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary font-bold h-14 px-8">
                <a href="tel:+919810000000">
                  <Phone className="w-5 h-5 mr-2" />
                  Call +91 98100 00000
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary font-bold h-14 px-8">
                <a href="mailto:sales@cablesale.in">
                  <Mail className="w-5 h-5 mr-2" />
                  Email
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
