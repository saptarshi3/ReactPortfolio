import { motion } from 'motion/react';
import MagicBento from '../components/MagicBento';

export default function Projects() {
  return (
    <section id="projects" className="w-full py-24 px-4 flex flex-col items-center bg-[#020010] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Projects</h2>
        <p className="text-purple-300/80 text-lg max-w-md mx-auto">
          Interactive glowing bento grid showcasing my work.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full flex justify-center"
      >
        <MagicBento 
          enableSpotlight={true} 
          enableStars={true}
          enableBorderGlow={true}
          glowColor="132, 0, 255"
        />
      </motion.div>
    </section>
  );
}
