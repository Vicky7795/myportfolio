import React from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Briefcase, ExternalLink, Code, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

// Custom inline GitHub icon
const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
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

const tagContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const tagItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.2 }
  }
};

function ProjectCard({ project, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const isFlagship = project.id === 'ai-grievance';

  return (
    <motion.div 
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      whileHover={{ 
        y: -5, 
        boxShadow: "0 15px 30px -10px rgba(79, 70, 229, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03)",
        borderColor: "rgba(79, 70, 229, 0.4)"
      }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="relative flex flex-col h-full bg-white border border-gray-200 rounded-lg overflow-hidden shadow-xs hover:border-brand-primary/45 transition-all group"
    >
      {/* Interactive Cursor Spotlight Background overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.07),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Header Decoration */}
      <div className="p-5 bg-gray-50/65 border-b border-gray-100 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light">
            <Code size={18} />
          </div>
          {isFlagship && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold text-brand-primary bg-brand-primary-bg border border-brand-primary-light rounded-sm">
              <Sparkles size={11} className="animate-pulse" />
              Flagship Project
            </span>
          )}
        </div>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
        </div>
      </div>

      {/* Body Contents */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4 z-10 relative">
        <div className="space-y-2">
          <h3 className="font-bold text-lg text-gray-900 group-hover:text-brand-primary transition-colors font-sans">
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 font-sans leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Technology Tags */}
        <motion.div 
          variants={tagContainerVariants}
          className="flex flex-wrap gap-1.5 pt-2"
        >
          {project.tech.map((t, idx) => (
            <motion.span 
              key={idx} 
              variants={tagItemVariants}
              className="px-2 py-0.5 text-xs font-semibold rounded-sm border text-brand-primary bg-brand-primary-bg border-brand-primary-light"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Footer Buttons - mt-auto pushes this block to the very bottom */}
      <div className="p-6 pt-0 mt-auto border-t border-gray-100/60 bg-white z-10 relative">
        <div className="grid grid-cols-2 gap-4 pt-4">
          <motion.a 
            href={project.githubUrl || "#"} 
            target={project.githubUrl && project.githubUrl !== '#' ? "_blank" : undefined}
            rel={project.githubUrl && project.githubUrl !== '#' ? "noopener noreferrer" : undefined}
            onClick={(!project.githubUrl || project.githubUrl === '#') ? (e) => { e.preventDefault(); console.log(`GitHub placeholder click for: ${project.title}`); } : undefined}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-md transition-colors"
          >
            <GithubIcon size={14} className="text-gray-500" />
            Source Code
          </motion.a>
          <motion.a 
            href={project.demoUrl || "#"} 
            target={project.demoUrl && project.demoUrl !== '#' ? "_blank" : undefined}
            rel={project.demoUrl && project.demoUrl !== '#' ? "noopener noreferrer" : undefined}
            onClick={(!project.demoUrl || project.demoUrl === '#') ? (e) => { e.preventDefault(); console.log(`Live Demo placeholder click for: ${project.title}`); } : undefined}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-md transition-colors shadow-2xs"
          >
            <ExternalLink size={14} />
            Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const orderIds = ['ai-grievance', 'smart-parking', 'deals-on-wheels', 'inventory-management'];
  const orderedProjects = orderIds
    .map(id => projectsData.find(p => p.id === id))
    .filter(Boolean);

  return (
    <section id="projects" className="py-20 bg-gray-50 border-b border-gray-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <Briefcase size={12} />
            <span>My Projects</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            Academic & Internship Projects
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            A selection of key applications I built using full-stack and AI technologies.
          </p>
        </div>

        {/* Projects Grid - 2 columns on desktop/tablet, 1 column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-fr">
          {orderedProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}
