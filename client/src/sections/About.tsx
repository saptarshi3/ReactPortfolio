import { motion } from 'motion/react';
import { Code, Award, Github } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="w-full py-24 px-6 flex justify-center items-center bg-[#020010]">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">About Me</h2>
            <div className="glass-card p-8 text-gray-300 leading-relaxed space-y-4">
              <p>
                I'm a passionate B.Tech IT student with a deep love for building scalable web applications and solving complex algorithmic problems. My journey in tech is driven by curiosity and a desire to create impactful software.
              </p>
              <p>
                I specialize in Full-Stack Development, crafting seamless user experiences with React and robust backends. I'm also proficient in Java for Data Structures & Algorithms, constantly sharpening my problem-solving skills.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects, participating in hackathons, or exploring the latest trends in web technology.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Code, label: "Projects", value: "2+", desc: "Full Stack Apps" },
              { icon: Github, label: "Open Source", value: "Active", desc: "Contributor" },
              { icon: Award, label: "Hackathons", value: "Participant", desc: "Innovating" },
              { icon: Code, label: "DSA", value: "Java", desc: "Problem Solving" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(132, 0, 255, 0.15)' }}
                className="glass-card p-6 flex flex-col items-center text-center gap-3 border-purple-500/20 transition-colors"
              >
                <stat.icon className="w-8 h-8 text-purple-400" />
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm font-medium text-purple-300">{stat.label}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
