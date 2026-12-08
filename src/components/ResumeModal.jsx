import React, { useEffect } from 'react';
import { X, Download, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import {
  personalInfo,
  skillsData,
  projectsData,
  experienceData,
  educationData,
  certificationsData,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const projectOrder = ['deals-on-wheels', 'inventory-management', 'smart-parking', 'ai-grievance'];
  const orderedProjects = projectOrder
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const orderedExperience = [...experienceData].reverse();

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-gray-900/60 backdrop-blur-xs p-3 sm:p-6 print:static print:block print:bg-white print:p-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vivek Nagare Resume"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden print:max-w-none print:max-h-none print:rounded-none print:shadow-none print:border-0 print:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing / saving as PDF) */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gray-50 border-b border-gray-200 shrink-0 print:hidden">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-gray-900">
              Vivek Nagare — Resume (2026)
            </h2>
            <p className="text-xs text-gray-500">
              Click Save / Print as PDF to download a copy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-md shadow-xs transition-colors cursor-pointer"
            >
              <Download size={14} />
              Save / Print as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-200/70 rounded-md transition-colors cursor-pointer"
              aria-label="Close resume"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-white print:overflow-visible print:p-0">
          <article
            id="printable-resume"
            className="max-w-[780px] mx-auto text-gray-900 text-[13px] leading-relaxed font-sans"
          >
            {/* Header */}
            <header className="text-center border-b border-gray-300 pb-4 mb-4">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950">
                {personalInfo.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-gray-700">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} className="text-gray-500" />
                  {personalInfo.location}
                </span>
                <span>|</span>
                <a href={`tel:${personalInfo.phone}`} className="inline-flex items-center gap-1 hover:text-brand-primary">
                  <Phone size={12} className="text-gray-500" />
                  {personalInfo.phone}
                </a>
                <span>|</span>
                <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1 hover:text-brand-primary">
                  <Mail size={12} className="text-gray-500" />
                  {personalInfo.email}
                </a>
                <span>|</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-primary hover:underline"
                >
                  Vivek-Nagare
                  <ExternalLink size={11} className="print:hidden" />
                </a>
                <span>|</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-primary hover:underline"
                >
                  Vivek-Github
                  <ExternalLink size={11} className="print:hidden" />
                </a>
              </div>
            </header>

            {/* Profile Summary */}
            <section className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-700 border-b border-sky-700/40 pb-0.5 mb-2">
                Profile Summary
              </h2>
              <p className="text-gray-800">{personalInfo.bio}</p>
            </section>

            {/* Technical Skills */}
            <section className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-700 border-b border-sky-700/40 pb-0.5 mb-2">
                Technical Skills
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-gray-800">
                <li>
                  <span className="font-semibold text-gray-950">Languages:</span>{' '}
                  {skillsData.languages.join(', ')}
                </li>
                <li>
                  <span className="font-semibold text-gray-950">Testing:</span>{' '}
                  {skillsData.testing.join(', ')}
                </li>
                <li>
                  <span className="font-semibold text-gray-950">Tools:</span>{' '}
                  {skillsData.tools.join(', ')}
                </li>
                <li>
                  <span className="font-semibold text-gray-950">Soft Skills:</span>{' '}
                  {skillsData.softSkills.join(', ')}
                </li>
              </ul>
            </section>

            {/* Professional Experience */}
            <section className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-700 border-b border-sky-700/40 pb-0.5 mb-2">
                Professional Experience
              </h2>
              <div className="space-y-3">
                {orderedExperience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-bold text-gray-950">
                        {exp.role} | {exp.company}
                      </h3>
                      <span className="text-xs font-semibold text-gray-700">{exp.period}</span>
                    </div>
                    <ul className="list-disc pl-5 mt-1 space-y-1 text-gray-800">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-700 border-b border-sky-700/40 pb-0.5 mb-2">
                Projects
              </h2>
              <div className="space-y-2.5">
                {orderedProjects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-bold text-gray-950">{proj.title}</h3>
                      <span className="text-xs italic font-semibold text-gray-700">
                        {proj.tech.join(', ')}
                      </span>
                    </div>
                    <p className="text-gray-800 mt-0.5">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-700 border-b border-sky-700/40 pb-0.5 mb-2">
                Education
              </h2>
              <div className="space-y-2">
                {educationData.map((edu) => (
                  <div key={edu.id} className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-950">{edu.institution}</p>
                      <p className="italic text-gray-800">
                        {edu.degree} — {edu.score}
                      </p>
                    </div>
                    <div className="text-right text-xs">
                      <p className="font-semibold text-gray-800">{edu.period}</p>
                      <p className="italic text-gray-600">{edu.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications, Competitions & Job Simulation */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-700 border-b border-sky-700/40 pb-0.5 mb-2">
                Certifications, Competitions &amp; Job Simulation
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-gray-800">
                {certificationsData.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-semibold text-gray-950">{cert.title}</span> –{' '}
                    <span className="text-sky-700 font-medium">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
