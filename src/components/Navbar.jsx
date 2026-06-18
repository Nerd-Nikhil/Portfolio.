import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Animation variants for the dropdown container
  const menuVariants = {
    closed: {
      opacity: 0,
      y: -15,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: "afterChildren",
      },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 350,
        damping: 26,
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, y: -10 },
    open: { opacity: 1, y: 0 },
  };

  return (
    <nav className="w-full bg-[#FCFCFD]/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 md:px-12 flex justify-between items-center border-b border-[#E8E8EC]">

      <div className="text-xl font-bold text-[#111113]">
        Nikhil Kumar<span className="text-[#6D28D9]">.</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <a href="#home" className="text-sm font-medium text-[#111113] hover:text-[#6D28D9] transition-colors">Home</a>
        <a href="#projects" className="text-sm font-medium text-[#6B6B75] hover:text-[#6D28D9] transition-colors">Projects</a>
        <a href="#skills" className="text-sm font-medium text-[#6B6B75] hover:text-[#6D28D9] transition-colors">Skills</a>
        <a 
          href="https://www.linkedin.com/in/nikhil-kumar-57b161199/" 
          className="ml-2 text-sm font-medium text-white bg-[#6D28D9] px-4 py-2 rounded-lg hover:bg-[#5b1fc2] transition-colors"
        >
          Get In Touch
        </a>
      </div>

  
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="md:hidden flex flex-col justify-center items-end gap-1.5 w-6 h-6 focus:outline-none z-50"
      >
        <span className={`h-0.5 bg-[#111113] transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
        <span className={`h-0.5 bg-[#111113] transition-all duration-300 ${isOpen ? 'w-0 opacity-0' : 'w-4'}`}></span>
        <span className={`h-0.5 bg-[#111113] transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`}></span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="absolute top-full left-0 w-full bg-[#FCFCFD] border-b border-[#E8E8EC] py-8 px-6 flex flex-col gap-6 shadow-md md:hidden origin-top"
          >
            <motion.a 
              variants={itemVariants}
              href="#home" 
              onClick={() => setIsOpen(false)} 
              className="text-xl font-semibold text-[#6D28D9]"
            >
              Home
            </motion.a>
            
            <motion.a 
              variants={itemVariants}
              href="#projects" 
              onClick={() => setIsOpen(false)} 
              className="text-xl font-semibold text-[#6B6B75] hover:text-[#111113] transition-colors"
            >
              Projects
            </motion.a>
            
            <motion.a 
              variants={itemVariants}
              href="#about" 
              onClick={() => setIsOpen(false)} 
              className="text-xl font-semibold text-[#6B6B75] hover:text-[#111113] transition-colors"
            >
              About
            </motion.a>

            <motion.a 
              variants={itemVariants}
              href="#contact" 
              onClick={() => setIsOpen(false)} 
              className="text-xl font-semibold text-[#6B6B75] hover:text-[#111113] transition-colors"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}