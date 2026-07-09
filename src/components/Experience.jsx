import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  const cardVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: index % 2 === 0 ? 50 : -50
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="experience" className="py-20 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <Briefcase size={12} />
            <span>Professional Experience</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            Work History
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            Positions and internships where I contributed to coding solutions.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto pl-6 space-y-12">
          
          {/* Progressive Growing Timeline Line */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute left-0 top-0 bottom-0 w-[2px] bg-gray-200 origin-top"
          />

          {experienceData.map((exp, index) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Indicator Dot (Popping) */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.15 }}
                className="absolute -left-[32px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-brand-primary group-hover:bg-brand-primary transition-colors z-10 cursor-default"
              />
              
              {/* Timeline Card (Alternating slide-in) */}
              <motion.div 
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                className="p-6 bg-white border border-gray-200 rounded-lg shadow-xs hover:border-brand-primary/45 transition-colors"
              >
                
                {/* Heading Row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-gray-100 pb-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-950 font-sans">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-brand-primary font-sans mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs text-gray-500 gap-1 shrink-0 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullet details */}
                <ul className="list-disc list-outside pl-4 space-y-2 text-sm text-gray-600 font-sans">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>

              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
