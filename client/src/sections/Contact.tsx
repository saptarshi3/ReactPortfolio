import { motion } from 'motion/react';
import { Mail, Instagram, Linkedin, Github, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="w-full py-24 px-6 flex justify-center items-center bg-[#020010]">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl w-full grid md:grid-cols-2 gap-12"
      >
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Work Together</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Have a project in mind or just want to say hi? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-purple-500">
                <Mail size={20} />
              </div>
              <a href="mailto:saptarshikundu044@gmail.com" className="text-lg">saptarshikundu044@gmail.com</a>
            </div>

            <div className="flex gap-4 mt-8">
              {[
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Github, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-purple-400 hover:bg-purple-900/20 transition-all hover:scale-110"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card p-8">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-purple-300">Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full px-4 py-3 rounded-lg bg-[#0a051e]/50 border border-purple-500/20 focus:border-purple-500 focus:outline-none text-white placeholder-gray-600 transition-colors"
                placeholder="Your Name"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-purple-300">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full px-4 py-3 rounded-lg bg-[#0a051e]/50 border border-purple-500/20 focus:border-purple-500 focus:outline-none text-white placeholder-gray-600 transition-colors"
                placeholder="your@email.com"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-purple-300">Message</label>
              <textarea 
                id="message" 
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-[#0a051e]/50 border border-purple-500/20 focus:border-purple-500 focus:outline-none text-white placeholder-gray-600 transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/20"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
