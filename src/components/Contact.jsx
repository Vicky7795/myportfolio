import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' or 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Message cannot be empty';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
      return;
    }

    setIsSubmitting(true);
    setStatus(null);
    setStatusMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio message from ${formData.name}`,
          _replyto: formData.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();
      const delivered = response.ok && (data.success === true || data.success === 'true');

      if (!delivered) {
        const serverMessage = data.message || 'Could not send the message.';
        const needsActivation = /activat/i.test(serverMessage);
        setStatusMessage(
          needsActivation
            ? `Open ${personalInfo.email}, find the email from FormSubmit, and click Activate Form. After that, every message sent here arrives in that inbox.`
            : 'The message could not be sent. Please try again, or email Vivek directly.'
        );
        setStatus('error');
        return;
      }

      setIsSubmitted(true);
      setStatus('success');
      setStatusMessage('Message sent. It will arrive in Vivek’s Gmail inbox.');
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
        setStatus(null);
        setStatusMessage('');
      }, 5000);
    } catch {
      setStatus('error');
      setStatusMessage('The message could not be sent. Please try again, or email Vivek directly.');
      setTimeout(() => {
        setStatus(null);
        setStatusMessage('');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoCardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: i * 0.1,
        ease: "easeOut"
      }
    })
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 border-b border-gray-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-primary bg-brand-primary-bg rounded-full border border-brand-primary-light mb-3">
            <MessageSquare size={12} />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-sans tracking-tight">
            Contact Me
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            Have an opportunity, a project idea, or just want to connect?
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Info Details Column - 4 Contact Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* Email Card */}
            <motion.a 
              href={`mailto:${personalInfo.email}`}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={infoCardVariants}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-5 bg-white border border-gray-200 rounded-lg shadow-xs hover:border-brand-primary/45 transition-colors group"
            >
              <div className="p-3 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light group-hover:bg-brand-primary group-hover:text-white group-hover:border-transparent transition-all">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Email Me</p>
                <p className="text-sm font-bold text-gray-800 break-all">{personalInfo.email}</p>
              </div>
            </motion.a>

            {/* Phone Card */}
            <motion.a 
              href={`tel:${personalInfo.phone}`}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={infoCardVariants}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-5 bg-white border border-gray-200 rounded-lg shadow-xs hover:border-brand-primary/45 transition-colors group"
            >
              <div className="p-3 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light group-hover:bg-brand-primary group-hover:text-white group-hover:border-transparent transition-all">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Call Me</p>
                <p className="text-sm font-bold text-gray-800">{personalInfo.phone}</p>
              </div>
            </motion.a>

            {/* LinkedIn Card */}
            <motion.a 
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={infoCardVariants}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-5 bg-white border border-gray-200 rounded-lg shadow-xs hover:border-brand-primary/45 transition-colors group"
            >
              <div className="p-3 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light group-hover:bg-brand-primary group-hover:text-white group-hover:border-transparent transition-all">
                <LinkedinIcon size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">LinkedIn</p>
                <p className="text-sm font-bold text-gray-800">vivek-nagare-b44b66301</p>
              </div>
            </motion.a>

            {/* GitHub Card */}
            <motion.a 
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={infoCardVariants}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-5 bg-white border border-gray-200 rounded-lg shadow-xs hover:border-brand-primary/45 transition-colors group"
            >
              <div className="p-3 bg-brand-primary-bg text-brand-primary rounded-md border border-brand-primary-light group-hover:bg-brand-primary group-hover:text-white group-hover:border-transparent transition-all">
                <GithubIcon size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">GitHub</p>
                <p className="text-sm font-bold text-gray-800">Vicky7795</p>
              </div>
            </motion.a>

          </div>

          {/* Form Fields Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 p-8 bg-white border border-gray-200 rounded-lg shadow-xs"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Form Validation Feedback Banner */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 p-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md overflow-hidden"
                  >
                    <CheckCircle2 size={18} className="shrink-0 text-green-500" />
                    <span>{statusMessage}</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-md overflow-hidden"
                  >
                    <AlertCircle size={18} className="shrink-0 text-red-500" />
                    <span>
                      {statusMessage || 'Please fix the highlighted fields and try again.'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name Field */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-2 text-sm border rounded-md focus:outline-hidden focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all ${
                    errors.name ? 'border-red-500 bg-red-50/10' : 'border-gray-300'
                  }`}
                />
                {errors.name && (
                  <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                    <AlertCircle size={12} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-2 text-sm border rounded-md focus:outline-hidden focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all ${
                    errors.email ? 'border-red-500 bg-red-50/10' : 'border-gray-300'
                  }`}
                />
                {errors.email && (
                  <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                    <AlertCircle size={12} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-semibold text-gray-700">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Hi Vivek, I'd like to discuss a project..."
                  className={`w-full px-4 py-2 text-sm border rounded-md focus:outline-hidden focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all ${
                    errors.message ? 'border-red-500 bg-red-50/10' : 'border-gray-300'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                    <AlertCircle size={12} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button with Loading Loop and Success check */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                animate={isSubmitting ? { scale: [1, 0.99, 1] } : {}}
                transition={isSubmitting ? { repeat: Infinity, duration: 1 } : {}}
                className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold rounded-md transition-colors shadow-xs cursor-pointer focus:outline-hidden ${
                  isSubmitted 
                    ? 'bg-green-600 hover:bg-green-700 text-white' 
                    : 'bg-brand-primary hover:bg-brand-primary-dark text-white'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span>Sending...</span>
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </motion.button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
