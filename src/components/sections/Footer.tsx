import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 sm:pt-24 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Blurb */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary/50 text-white p-1.5 rounded-md border border-white/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4z" />
                  <path d="M8 10v4" />
                  <path d="M12 10v4" />
                  <path d="M16 10v4" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                </svg>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Cable<span className="text-accent">Sale</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              Premium wholesaler and distributor of industrial wires and cables. Serving infrastructure, real estate, and manufacturing sectors across India with authorized, certified products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Products</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/contact" className="text-slate-400 hover:text-accent transition-colors">House Wires (FR/FRLS)</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-accent transition-colors">Power Cables (LT/HT)</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-accent transition-colors">Control Cables</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-accent transition-colors">Flexible Cables</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-accent transition-colors">Solar DC Cables</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Industries</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="/#industries" className="text-slate-400 hover:text-accent transition-colors">Real Estate & Construction</a></li>
              <li><a href="/#industries" className="text-slate-400 hover:text-accent transition-colors">Power & Energy</a></li>
              <li><a href="/#industries" className="text-slate-400 hover:text-accent transition-colors">Manufacturing</a></li>
              <li><a href="/#industries" className="text-slate-400 hover:text-accent transition-colors">Infrastructure</a></li>
              <li><a href="/#industries" className="text-slate-400 hover:text-accent transition-colors">Data Centers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">A-12, Okhla Industrial Area, Phase-I<br />New Delhi - 110020, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+919810000000" className="text-slate-400 hover:text-white transition-colors">+91 98100 00000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:sales@cablesale.in" className="text-slate-400 hover:text-white transition-colors">sales@cablesale.in</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium text-slate-500 text-center md:text-left">
          <p>© {new Date().getFullYear()} CableSale Distributors. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
