import { motion } from "framer-motion";

export function CableAnimation() {
  return (
    <section className="py-16 sm:py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 tracking-tight drop-shadow-sm"
            >
              Engineered Down to the <br className="hidden sm:block" /><span className="text-accent">Last Strand.</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="w-16 h-1.5 bg-accent mb-6 sm:mb-8 rounded-full mx-auto lg:mx-0 shadow-[0_0_10px_rgba(250,135,25,0.5)]" 
            />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 sm:mb-10 font-medium drop-shadow-sm max-w-2xl mx-auto lg:mx-0"
            >
              Our cables are constructed with 99.9% pure electrolytic grade copper, ensuring maximum conductivity and minimal transmission losses. Manufactured in state-of-the-art facilities, every batch complies with stringent IS:694 and IS:1554 quality standards.
            </motion.p>

            <div className="space-y-6 sm:space-y-8 max-w-xl mx-auto lg:mx-0">
              {[
                { title: "Outer Sheath", desc: "Tough, weather-resistant PVC/XLPE protecting against mechanical stress." },
                { title: "Insulation Layer", desc: "High dielectric strength materials preventing short circuits and fire hazards." },
                { title: "Copper Conductor", desc: "Multi-stranded oxygen-free copper for superior flexibility and efficiency." }
              ].map((layer, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex gap-4 sm:gap-5 group text-left"
                >
                  <div className="w-1.5 sm:w-2 h-auto bg-slate-800 group-hover:bg-accent transition-colors duration-300 rounded-full shadow-[0_0_10px_transparent] group-hover:shadow-[0_0_10px_rgba(250,135,25,0.5)]" />
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors">{layer.title}</h4>
                    <p className="text-slate-400 text-sm sm:text-base font-medium leading-relaxed">{layer.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative h-[300px] sm:h-[400px] flex items-center justify-center">
            {/* Hand-crafted SVG Cable Animation */}
            <svg viewBox="0 0 400 400" className="w-full h-full max-w-[500px]" overflow="visible">
              <defs>
                <linearGradient id="copperGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#fdba74" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Background Glow */}
              <circle cx="200" cy="200" r="150" fill="currentColor" className="text-primary opacity-20" filter="url(#glow)" />

              {/* Cable Path */}
              <motion.path
                d="M 50 300 C 150 300, 100 100, 200 100 C 300 100, 250 300, 350 300"
                fill="none"
                stroke="#1e293b"
                strokeWidth="40"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Inner Insulation Path */}
              <motion.path
                d="M 50 300 C 150 300, 100 100, 200 100 C 300 100, 250 300, 350 300"
                fill="none"
                stroke="#334155"
                strokeWidth="24"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
              />

              {/* Copper Conductor Path */}
              <motion.path
                d="M 50 300 C 150 300, 100 100, 200 100 C 300 100, 250 300, 350 300"
                fill="none"
                stroke="url(#copperGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
              />

              {/* Flowing Particles */}
              {[0, 1, 2, 3].map((i) => (
                <motion.circle
                  key={i}
                  r="4"
                  fill="#ffffff"
                  filter="url(#glow)"
                  animate={{
                    offsetDistance: ["0%", "100%"]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.75
                  }}
                  style={{
                    offsetPath: 'path("M 50 300 C 150 300, 100 100, 200 100 C 300 100, 250 300, 350 300")'
                  }}
                />
              ))}

              {/* Cross-section Expansion */}
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 2 }}
                transform="translate(200, 100)"
              >
                <circle r="45" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="20" y1="-20" x2="60" y2="-60" stroke="#94a3b8" strokeWidth="2" />
                <text x="65" y="-65" fill="#94a3b8" fontSize="14" fontWeight="bold">Cross Section</text>
              </motion.g>

            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
