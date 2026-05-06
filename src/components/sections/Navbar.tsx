import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { productCategories } from "@/data/products";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const logoImage = "/cablesales-logo.png";

export function Navbar() {
  const [hoveredCategory, setHoveredCategory] = useState(productCategories[0]);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Industries", href: "/#industries" },
    { label: "About", href: "/#about" },
    { label: "Why Us", href: "/#why-us" },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? "bg-white shadow-lg border-b border-slate-200 py-0" 
          : "bg-white/95 backdrop-blur-md border-b border-transparent py-1"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center group" data-testid="link-logo">
              <img
                src={logoImage}
                alt="Cable Sales - Wires, Cables, Connections"
                className={`w-auto transition-all duration-300 group-hover:scale-105 ${scrolled ? "h-16" : "h-20"}`}
              />
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-slate-900 font-bold text-base px-4 py-2 transition-colors hover:bg-slate-100 hover:text-accent focus:bg-slate-100 focus:text-accent data-[state=open]:bg-slate-100 data-[state=open]:text-accent data-[state=open]:hover:bg-slate-100 data-[state=open]:focus:bg-slate-100">
                    Products
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="flex w-[800px] h-[400px]">
                      {/* Left Column: Categories */}
                      <div className="w-1/3 bg-slate-50 border-r p-4">
                        <div className="flex flex-col gap-1">
                          {productCategories.map((category) => (
                            <button
                              key={category.id}
                              onMouseEnter={() => setHoveredCategory(category)}
                              className={`text-left px-4 py-3 rounded-md transition-all text-sm font-bold ${
                                hoveredCategory.id === category.id 
                                  ? "bg-white shadow-md text-primary border border-slate-200 translate-x-1" 
                                  : "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                              }`}
                            >
                              {category.name}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Right Column: Products */}
                      <div className="w-2/3 p-8 bg-white overflow-y-auto">
                        <div className="flex items-center justify-between mb-4 pb-2 border-b gap-3">
                          <h4 className="text-lg font-bold text-slate-900">{hoveredCategory.name}</h4>
                          <Link
                            href={`/products#${hoveredCategory.id}`}
                            className="text-xs font-bold text-primary hover:text-accent transition-colors uppercase tracking-wide whitespace-nowrap"
                          >
                            View All →
                          </Link>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                          {hoveredCategory.products.slice(0, 6).map((product) => (
                            <Link key={product.id} href={`/products#${product.id}`} className="block group">
                              <div className="p-3 rounded-lg border border-slate-100 hover:border-accent hover:bg-slate-50 transition-all hover:shadow-sm">
                                <div className="font-bold text-slate-900 group-hover:text-accent mb-0.5 transition-colors text-sm">{product.name}</div>
                                <div className="text-xs text-slate-500 font-medium">{product.spec}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t">
                           <Button variant="outline" className="w-full font-bold text-primary border-primary hover:bg-primary hover:text-white transition-colors" asChild>
                              <Link href="/products">Browse Full Catalog</Link>
                           </Button>
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-2 transition-colors text-base font-bold relative group ${isActive ? "text-accent" : "text-slate-900 hover:text-accent"}`}
                >
                  {link.label}
                  <span className={`absolute left-4 right-4 bottom-0 h-0.5 bg-accent transition-transform origin-left ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </a>
              );
            })}
            
            <Link
              href="/contact"
              className={`px-4 py-2 transition-colors text-base font-bold relative group ${location === '/contact' ? "text-accent" : "text-slate-900 hover:text-accent"}`}
            >
              Contact
              <span className={`absolute left-4 right-4 bottom-0 h-0.5 bg-accent transition-transform origin-left ${location === '/contact' ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-4 mr-4 text-sm font-semibold text-slate-700 border-r border-slate-200 pr-6">
              <a href="tel:+919810000000" className="flex items-center gap-2 hover:text-accent transition-colors group">
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>+91 98100 00000</span>
              </a>
              <a href="mailto:sales@cablesale.in" className="flex items-center gap-2 hover:text-accent transition-colors group">
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>sales@cablesale.in</span>
              </a>
            </div>
            <Button asChild className="bg-accent hover:bg-accent/90 text-white font-bold px-6 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
              <Link href="/contact">Get Instant Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-slate-900 hover:bg-slate-100">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] overflow-y-auto bg-white">
              <div className="flex flex-col gap-6 mt-8">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="products" className="border-b-0">
                    <AccordionTrigger className="text-xl font-bold text-slate-900 hover:no-underline hover:text-accent py-2">
                      Products
                    </AccordionTrigger>
                    <AccordionContent className="pl-4">
                      <div className="flex flex-col gap-4 pt-2">
                        {productCategories.map((category) => (
                          <div key={category.id} className="pb-2">
                            <h4 className="font-bold text-primary mb-2 text-base">{category.name}</h4>
                            <div className="flex flex-col gap-3 pl-3 border-l-2 border-slate-200">
                              {category.products.slice(0, 3).map(product => (
                                <Link key={product.id} href={`/products#${product.id}`} className="text-sm font-semibold text-slate-700 hover:text-accent transition-colors block">
                                  {product.name} <span className="block text-slate-500 font-medium text-xs mt-0.5">{product.spec}</span>
                                </Link>
                              ))}
                              <Link href={`/products#${category.id}`} className="text-xs font-bold text-primary hover:text-accent transition-colors uppercase tracking-wide">
                                View all →
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-xl font-bold text-slate-900 transition-colors hover:text-accent py-2"
                    >
                      {link.label}
                    </a>
                  ))}
                  <Link
                    href="/contact"
                    className="text-xl font-bold text-slate-900 transition-colors hover:text-accent py-2"
                  >
                    Contact
                  </Link>
                </nav>

                <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col gap-4">
                  <a href="tel:+919810000000" className="flex items-center gap-3 text-slate-700 font-bold hover:text-accent transition-colors">
                    <Phone className="w-5 h-5" />
                    <span>+91 98100 00000</span>
                  </a>
                  <a href="mailto:sales@cablesale.in" className="flex items-center gap-3 text-slate-700 font-bold hover:text-accent transition-colors">
                    <Mail className="w-5 h-5" />
                    <span>sales@cablesale.in</span>
                  </a>
                  <Button asChild className="mt-4 w-full h-12 text-base font-bold bg-accent hover:bg-accent/90 text-white shadow-md">
                    <Link href="/contact">Get Instant Quote</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
