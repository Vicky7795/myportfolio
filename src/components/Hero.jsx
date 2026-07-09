import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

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

// Custom inline LinkedIn icon
const LinkedinIcon = ({ size = 20, ...props }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Custom inline Instagram icon
const InstagramIcon = ({ size = 20, ...props }) => (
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
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Hero() {
  const words = ["Full Stack Web Developer", "Frontend Developer", "Problem Solver"];
  const [wordIdx, setWordIdx] = useState(0);
  const [subIdx, setSubIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typedText, setTypedText] = useState("");

  // Typewriter effect logic
  useEffect(() => {
    if (subIdx === words[wordIdx].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIdx === 0 && isDeleting) {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIdx((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIdx, isDeleting, wordIdx]);

  useEffect(() => {
    setTypedText(words[wordIdx].substring(0, subIdx));
  }, [subIdx, wordIdx]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.offsetTop - 70;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  // Staggered reveal containers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="home" className="relative py-20 md:py-28 bg-white border-b border-gray-100 overflow-hidden">
      {/* Decorative Drift Blur Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{
            x: [0, 30, -15, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-10 -left-10 w-72 h-72 rounded-full bg-indigo-200/25 blur-3xl"
        />
        <motion.div 
          animate={{
            x: [0, -25, 40, 0],
            y: [0, 35, -35, 0],
            scale: [1, 0.9, 1.08, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-purple-200/20 blur-3xl"
        />
        <motion.div 
          animate={{
            x: [0, 15, -20, 0],
            y: [0, 25, 15, 0],
            scale: [1, 1.08, 0.97, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-20 left-1/3 w-64 h-64 rounded-full bg-blue-100/25 blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          
          {/* Main Info Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="md:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            
            {/* Open To Work Pulse Badge */}
            <motion.div 
              variants={itemVariants}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold text-green-700 bg-green-50 rounded-full border border-green-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>Open to Work</span>
            </motion.div>

            {/* Title / Intro */}
            <div className="space-y-3 w-full">
              <motion.h3 
                variants={itemVariants} 
                className="text-lg md:text-xl font-medium text-gray-500 tracking-wide font-sans"
              >
                Hi, I'm
              </motion.h3>
              
              <motion.h1 
                variants={itemVariants} 
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight font-sans tracking-tight"
              >
                {personalInfo.name}
              </motion.h1>
              
              <motion.h2 
                variants={itemVariants} 
                className="text-2xl sm:text-3xl font-bold text-brand-primary font-sans h-10 flex items-center"
              >
                <span>{typedText}</span>
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  className="inline-block w-[3px] h-7 bg-brand-primary ml-1"
                />
              </motion.h2>
            </div>

            <motion.p 
              variants={itemVariants} 
              className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed max-w-xl"
            >
              {personalInfo.intro}
            </motion.p>

            {/* Location Meta */}
            <motion.div 
              variants={itemVariants} 
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500 pt-1"
            >
              <span className="flex items-center gap-1.5">
                <MapPin size={16} className="text-gray-400" />
                {personalInfo.location}
              </span>
            </motion.div>

            {/* Action CTAs & Social Links */}
            <motion.div 
              variants={itemVariants} 
              className="flex flex-col sm:flex-row sm:items-center gap-6 pt-4 w-full"
            >
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <motion.button
                  onClick={() => handleScrollTo('projects')}
                  whileHover={{ scale: 1.03, boxShadow: "0 4px 10px rgba(79, 70, 229, 0.15)" }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark transition-colors rounded-md shadow-xs w-full sm:w-auto cursor-pointer"
                >
                  View Projects
                  <ArrowRight size={16} />
                </motion.button>
                <motion.button
                  onClick={() => handleScrollTo('contact')}
                  whileHover={{ scale: 1.03, bg: "#f9fafb" }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors rounded-md w-full sm:w-auto cursor-pointer"
                >
                  Contact Me
                  <Mail size={16} className="text-gray-400" />
                </motion.button>
              </div>

              {/* Social icons row */}
              <div className="flex items-center gap-4 py-2 border-t border-gray-100 sm:border-t-0 sm:border-l sm:pl-6 border-gray-200">
                <motion.a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 text-gray-400 hover:text-brand-primary hover:bg-brand-primary-bg rounded-md transition-all"
                  title="LinkedIn"
                >
                  <LinkedinIcon size={20} />
                </motion.a>
                <motion.a 
                  href={personalInfo.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 text-gray-400 hover:text-brand-primary hover:bg-brand-primary-bg rounded-md transition-all"
                  title="GitHub"
                >
                  <GithubIcon size={20} />
                </motion.a>
                <motion.a 
                  href={personalInfo.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 text-gray-400 hover:text-brand-primary hover:bg-brand-primary-bg rounded-md transition-all"
                  title="Instagram"
                >
                  <InstagramIcon size={20} />
                </motion.a>
                <motion.a 
                  href={`mailto:${personalInfo.email}`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 text-gray-400 hover:text-brand-primary hover:bg-brand-primary-bg rounded-md transition-all"
                  title="Email"
                >
                  <Mail size={20} />
                </motion.a>
              </div>
            </motion.div>

          </motion.div>

          {/* Photo Frame Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-5 flex justify-center items-center"
          >
            <div className="relative">
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-gray-200 animate-spin-slow"></div>
              
              {/* Main Avatar Container */}
              <motion.div 
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{ scale: 1.03 }}
                className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 border-white bg-gray-50 shadow-md overflow-hidden z-10"
              >
                <img 
                  src={profileImg} 
                  alt={personalInfo.name} 
                  className="w-full h-full object-cover object-top" 
                />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
