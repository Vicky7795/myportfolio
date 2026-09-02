import React, { useRef, useEffect } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { User, Calendar } from 'lucide-react';

// Custom CountUp Component for scrolling number animation
function CountUp({ value, duration = 1.2, decimal = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const node = ref.current;
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate(latest) {
          node.textContent = decimal ? latest.toFixed(1) : Math.floor(latest);
        }
      });
      return () => controls.stop();
    }
  }, [inView, value, duration, decimal]);

  return <span ref={ref}>0</span>;
}

export default function About() {
  const timelineEntries = [
    {
      period: "2021 - 2023",
      title: "Diploma in CSE",
      institution: "SNJPNMS Trust Polytechnic"
    },
    {
      period: "2023",
      title: "Software Development Intern",
      institution: "Workflow Software Solutions"
    },
    {
      period: "2023 - 2026",
      title: "B.E. in CSE",
      institution: "Hirasugar Institute of Tech"
    },
    {
      period: "2026",
      title: "Software Development Intern",
      institution: "VRIF, Belagavi"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 border-b border-gray-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <User size={12} />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            My Background & Passion
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-500 font-sans">
            A developer who bridges the gap between design and functionality.
          </p>
        </div>

        {/* Horizontal Stat Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-5 bg-white border border-gray-200 rounded-lg shadow-2xs text-center flex flex-col justify-center items-center"
          >
            <span className="text-2xl font-extrabold text-brand-primary font-sans">
              <CountUp value={8.5} decimal={true} />/10
            </span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">CGPA</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-5 bg-white border border-gray-200 rounded-lg shadow-2xs text-center flex flex-col justify-center items-center"
          >
            <span className="text-xl sm:text-2xl font-extrabold text-brand-primary font-sans">B.E. CSE</span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Degree (2026)</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="p-5 bg-white border border-gray-200 rounded-lg shadow-2xs text-center flex flex-col justify-center items-center"
          >
            <span className="text-2xl font-extrabold text-brand-primary font-sans">
              <CountUp value={2} /> Completed
            </span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Internships</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="p-5 bg-white border border-gray-200 rounded-lg shadow-2xs text-center flex flex-col justify-center items-center"
          >
            <span className="text-2xl font-extrabold text-brand-primary font-sans">
              <CountUp value={4} />+ Built
            </span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Projects</span>
          </motion.div>
        </div>

        {/* Two-Column Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Vertical timeline (~35% width: 4 cols on lg) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 font-sans border-b border-gray-200 pb-3 flex items-center gap-2">
              <Calendar size={18} className="text-brand-primary" />
              My Journey
            </h3>
            
            <div className="relative pl-6 space-y-6 py-2 text-left">
              {/* Dynamic Timeline Draw Line */}
              <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-gray-200/80" />
              <motion.div 
                initial={{ height: 0 }}
                whileInView={{ height: '90%' }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
                className="absolute left-0 top-2 w-[2px] bg-brand-primary origin-top"
              />

              {timelineEntries.map((entry, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: index * 0.12 }}
                  className="relative"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, delay: index * 0.12 + 0.1 }}
                    className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-brand-primary z-10"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wide">{entry.period}</span>
                    <h4 className="text-sm font-bold text-gray-800 font-sans">{entry.title}</h4>
                    <p className="text-xs text-gray-500 font-medium">{entry.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Story narrative (~65% width: 8 cols on lg) */}
          <div className="lg:col-span-8 space-y-6 text-left">
            <h3 className="text-lg font-bold text-gray-900 font-sans border-b border-gray-200 pb-3 flex items-center gap-2">
              <User size={18} className="text-brand-primary" />
              My Story
            </h3>
            
            <div className="space-y-4 text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                I completed my Bachelor of Engineering (B.E.) in Computer Science and Engineering in 2026 (graduating class of 2026) from Hirasugar Institute of Technology with an academic score of CGPA 8.5. I am deeply passionate about full stack development and building AI-integrated web applications that solve real-world problems.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                My practical experiences cover web applications built using React.js, Node.js, Express.js, MongoDB, Java, and MySQL. Recently, I have dedicated focus to blending AI capabilities with full-stack architectures, exemplified by my flagship AI Public Grievance Redressal System that automates complaint routing and categorization for administrative entities.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                In my development workflows, I actively integrate AI-augmented coding tools (such as Antigravity) to author clean, optimized code and accelerate project milestones. This lets me streamline debugging and focus on software design, while staying hands-on with fundamental database queries and backend structures.
              </motion.p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
