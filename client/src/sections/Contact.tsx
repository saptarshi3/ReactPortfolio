import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, Linkedin, Github, Send, Loader } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'a8ff7b66-82fb-4202-8234-9bb8eb2ceaa9',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: 'Portfolio Contact Form'
        })
      });

      if (response.ok) {
        toast.success('Message sent successfully! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      toast.error('Error sending message. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const socialLinks = [
    { 
      icon: Instagram, 
      href: 'https://instagram.com',
      label: 'Instagram'
    },
    { 
      icon: Linkedin, 
      href: 'https://linkedin.com',
      label: 'LinkedIn'
    },
    { 
      icon: Github, 
      href: 'https://github.com',
      label: 'GitHub'
    }
  ];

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
            <a href="mailto:saptarshikundu044@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors group">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
                <Mail size={20} />
              </div>
              <span className="text-lg">saptarshikundu044@gmail.com</span>
            </a>

            <div className="pt-4">
              <p className="text-sm font-medium text-purple-300 mb-4">Connect with me</p>
              <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <a 
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-purple-400 hover:bg-purple-900/20 transition-all hover:scale-110"
                    data-testid={`link-${social.label.toLowerCase()}`}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-purple-300">Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-[#0a051e]/50 border border-purple-500/20 focus:border-purple-500 focus:outline-none text-white placeholder-gray-600 transition-colors"
                placeholder="Your Name"
                data-testid="input-name"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-purple-300">Email</label>
              <input 
                type="email" 
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-[#0a051e]/50 border border-purple-500/20 focus:border-purple-500 focus:outline-none text-white placeholder-gray-600 transition-colors"
                placeholder="your@email.com"
                data-testid="input-email"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-purple-300">Message</label>
              <textarea 
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-[#0a051e]/50 border border-purple-500/20 focus:border-purple-500 focus:outline-none text-white placeholder-gray-600 transition-colors resize-none"
                placeholder="Tell me about your project..."
                data-testid="input-message"
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit-contact"
            >
              {isLoading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
