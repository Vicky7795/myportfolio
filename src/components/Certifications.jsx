import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, ExternalLink } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

// Helper to get organization logo placeholder styles and initials
const getOrgBadgeInfo = (issuer) => {
  const name = issuer.toLowerCase();
  if (name.includes('citi')) return { text: 'CITI', bg: 'bg-blue-50 border-blue-200 text-blue-700' };
  if (name.includes('google') || name.includes('simplilearn')) return { text: 'SL', bg: 'bg-green-50 border-green-200 text-green-700' };
  if (name.includes('goldman')) return { text: 'GS', bg: 'bg-amber-50 border-amber-200 text-amber-700' };
  if (name.includes('ibm')) return { text: 'IBM', bg: 'bg-sky-50 border-sky-200 text-sky-700' };
  if (name.includes('tata')) return { text: 'TATA', bg: 'bg-indigo-50 border-indigo-200 text-indigo-700' };
  if (name.includes('ey')) return { text: 'EY', bg: 'bg-yellow-50 border-yellow-200 text-yellow-800' };
  if (name.includes('vtech')) return { text: 'VTECH', bg: 'bg-red-50 border-red-200 text-red-700' };
  return { text: 'CERT', bg: 'bg-gray-50 border-gray-200 text-gray-700' };
};

export default function Certifications() {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        delay: i * 0.08,
        ease: "easeOut"
      }
    })
  };

  return (
    <section id="certifications" className="py-20 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <Award size={12} />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            Certifications & Career Simulations
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            Verified virtual simulations, internships, and cloud technologies.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificationsData.map((cert, index) => {
            const org = getOrgBadgeInfo(cert.issuer);
            return (
              <motion.div 
                key={cert.id} 
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                whileHover={{ scale: 1.03, rotate: 1, borderColor: "rgba(79, 70, 229, 0.4)" }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between p-6 bg-white border border-gray-200 rounded-lg shadow-xs hover:shadow-xs transition-colors"
              >
                
                {/* Badge header & Title */}
                <div className="space-y-4">
                  
                  {/* Styled Org Logo Placeholder */}
                  <div className="flex items-center justify-between">
                    <div className={`px-2.5 py-1 text-[10px] font-black rounded-sm border ${org.bg}`}>
                      {org.text}
                    </div>
                    <ShieldCheck size={18} className="text-gray-300" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-sm font-bold text-gray-950 font-sans leading-snug min-h-[40px]">
                    {cert.title}
                  </h3>

                </div>

                {/* Issuer metadata */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-end justify-between text-xs text-gray-500">
                  <div className="space-y-0.5">
                    <p className="font-semibold text-gray-800">{cert.issuer}</p>
                    <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">{cert.type}</p>
                  </div>
                  
                  <a 
                    href="#verify-cert-placeholder"
                    onClick={(e) => { e.preventDefault(); console.log(`Verify certificate placeholder click for: ${cert.title}`); }}
                    className="text-gray-400 hover:text-brand-primary transition-colors cursor-pointer shrink-0 ml-2"
                    title="Verify Certification"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
