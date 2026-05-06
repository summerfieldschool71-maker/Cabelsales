import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Facebook, Youtube, Linkedin, X, Share2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

export function FloatingActions() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {/* Left Social Links / Toggle */}
      <div className="fixed left-4 bottom-6 sm:bottom-8 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20, transition: { duration: 0.2 } }}
              className="flex flex-col gap-3"
            >
              {[
                { icon: Instagram, href: "https://instagram.com/cablesale", bg: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]" },
                { icon: Facebook, href: "https://facebook.com/cablesale", bg: "bg-[#1877F2]" },
                { icon: Youtube, href: "https://youtube.com/cablesale", bg: "bg-[#FF0000]" },
                { icon: Linkedin, href: "https://linkedin.com/company/cablesale", bg: "bg-[#0A66C2]" },
              ].map((social, i) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white shadow-md hover:shadow-2xl transition-shadow ${social.bg}`}
                >
                  <social.icon className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" strokeWidth={1} />
                </motion.a>
              ))}

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center bg-white text-slate-500 hover:text-slate-900 transition-colors shadow-md hover:shadow-lg border border-slate-200 mx-auto"
                aria-label="Close socials"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsOpen(true)}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center bg-primary text-white shadow-lg hover:shadow-xl transition-shadow border border-primary/20"
            aria-label="Show socials"
          >
            <Share2 className="w-5 h-5" />
          </motion.button>
        )}
      </div>

      {/* Right WhatsApp Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed right-4 sm:right-6 bottom-6 sm:bottom-8 z-50 flex items-center group"
      >
        <span className="mr-3 bg-white px-4 py-2 rounded-xl shadow-lg text-sm font-bold text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block border border-slate-100">
          Chat with us
        </span>
        <motion.a
          href="https://wa.me/919810000000?text=Hi%20CableSale%2C%20I%27d%20like%20a%20quote"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-12 h-12 sm:w-16 sm:h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-2xl transition-all border-2 border-white"
        >
          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#25D366]"
            animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          <FaWhatsapp className="w-7 h-7 sm:w-8 sm:h-8" />
        </motion.a>
      </motion.div>
    </>
  );
}
