import { motion } from 'motion/react';
import DecryptedText from '../components/DecryptedText';

export default function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020010] via-[#1a0033] to-[#020010] animate-gradient-shift"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900 via-transparent to-transparent"></div>
        </div>
      </div>

      {/* Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 glass-card p-8 md:p-12 max-w-3xl w-[90%] flex flex-col items-center text-center gap-6"
      >
        <div className="px-4 py-1.5 rounded-full border border-[rgba(132,0,255,0.3)] bg-[rgba(132,0,255,0.1)] text-sm font-medium text-purple-300 tracking-wider uppercase">
          Hi, I'm
        </div>

        <div className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white neon-text">
          <DecryptedText
            text="Saptarshi Kundu"
            speed={80}
            sequential={true}
            revealDirection="center"
            animateOn="view"
            className="text-white"
            encryptedClassName="text-purple-500"
          />
        </div>

        <p className="text-lg md:text-xl text-gray-300 font-light max-w-xl leading-relaxed">
          Full-Stack Web Dev • DSA in Java • Open Source
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <a 
            href="#projects"
            className="px-8 py-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-all shadow-[0_0_20px_rgba(132,0,255,0.4)] hover:shadow-[0_0_30px_rgba(132,0,255,0.6)]"
          >
            View Projects
          </a>
          <a 
            href="#contact"
            className="px-8 py-3 rounded-full border border-purple-500/50 hover:bg-purple-500/10 text-white font-medium transition-all"
          >
            Contact Me
          </a>
        </div>
      </motion.div>

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }
      `}</style>
    </section>
  );
}
