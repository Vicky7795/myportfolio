import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: i * 0.15,
        ease: "easeOut"
      }
    })
  };

  return (
    <section id="education" className="py-20 bg-gray-50 border-b border-gray-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <GraduationCap size={12} />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            Education Timeline
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            My structured learning and qualifications journey.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationData.map((edu, index) => (
            <motion.div 
              key={edu.id} 
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{ y: -3, borderColor: "rgba(79, 70, 229, 0.4)" }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between p-6 bg-white border border-gray-200 rounded-lg shadow-xs hover:shadow-xs transition-colors"
            >
              
              {/* Header Details */}
              <div className="space-y-4">
                
                {/* Degree & Score Badge */}
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-gray-950 leading-snug font-sans">
                    {edu.degree}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg border border-brand-primary-light rounded-sm">
                    <Award size={12} />
                    <span>{edu.score}</span>
                  </div>
                </div>

                {/* Institution Name */}
                <p className="text-sm font-semibold text-gray-700 font-sans">
                  {edu.institution}
                </p>

              </div>

              {/* Meta Location & Period Footer */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-2 text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-gray-400" />
                  {edu.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-400" />
                  {edu.period}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
