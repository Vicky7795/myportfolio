import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Shield, Hammer, Database, Sparkles } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  // Stagger configurations for child elements (pills)
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1
      }
    }
  };

  const pillVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -6,
      rotateX: 4,
      rotateY: -4,
      scale: 1.015,
      boxShadow: "0 12px 30px -10px rgba(0, 0, 0, 0.08), 0 8px 16px -8px rgba(79, 70, 229, 0.08)",
      borderColor: "rgba(79, 70, 229, 0.4)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <Cpu size={12} />
            <span>My Toolkit</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            Skills & Technical Expertise
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            Technologies, frameworks, databases, and workflows I master.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Languages & Frameworks Group */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="p-6 bg-white border border-gray-200 rounded-lg shadow-xs flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light">
                  <Terminal size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 font-sans">
                  Languages & Frameworks
                </h3>
              </div>
              <motion.div 
                variants={listVariants}
                className="flex flex-wrap gap-2"
              >
                {skillsData.languages.map((skill, index) => (
                  <motion.span 
                    key={index} 
                    variants={pillVariants}
                    whileHover={{ scale: 1.05, borderColor: "rgba(79, 70, 229, 0.4)", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}
                    whileTap={{ scale: 0.98 }}
                    className="px-2.5 py-1 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-md cursor-default select-none"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Databases Group */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="p-6 bg-white border border-gray-200 rounded-lg shadow-xs flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light">
                  <Database size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 font-sans">
                  Databases
                </h3>
              </div>
              <motion.div 
                variants={listVariants}
                className="flex flex-wrap gap-2"
              >
                {skillsData.databases.map((skill, index) => (
                  <motion.span 
                    key={index} 
                    variants={pillVariants}
                    whileHover={{ scale: 1.05, borderColor: "rgba(79, 70, 229, 0.4)", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}
                    whileTap={{ scale: 0.98 }}
                    className="px-2.5 py-1 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-md cursor-default select-none"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Tools & Platforms Group */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="p-6 bg-white border border-gray-200 rounded-lg shadow-xs flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light">
                  <Hammer size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 font-sans">
                  Tools & Platforms
                </h3>
              </div>
              
              {/* Featured AI Badge */}
              <motion.div 
                variants={pillVariants}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-sm cursor-default"
              >
                <Sparkles size={12} className="text-purple-600" />
                <span>{skillsData.aiBadge}</span>
              </motion.div>

              <motion.div 
                variants={listVariants}
                className="flex flex-wrap gap-2"
              >
                {skillsData.tools.map((skill, index) => (
                  <motion.span 
                    key={index} 
                    variants={pillVariants}
                    whileHover={{ scale: 1.05, borderColor: skill === 'Antigravity' ? 'rgba(168, 85, 247, 0.4)' : 'rgba(79, 70, 229, 0.4)', boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-default select-none ${
                      skill === 'Antigravity' 
                        ? 'text-purple-700 bg-purple-50 border border-purple-200 font-semibold' 
                        : 'text-gray-700 bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Soft Skills Group */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="p-6 bg-white border border-gray-200 rounded-lg shadow-xs flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light">
                  <Shield size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 font-sans">
                  Soft Skills
                </h3>
              </div>
              <motion.div 
                variants={listVariants}
                className="flex flex-wrap gap-2"
              >
                {skillsData.softSkills.map((skill, index) => (
                  <motion.span 
                    key={index} 
                    variants={pillVariants}
                    whileHover={{ scale: 1.05, borderColor: "rgba(79, 70, 229, 0.4)", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}
                    whileTap={{ scale: 0.98 }}
                    className="px-2.5 py-1 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-md cursor-default select-none"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
