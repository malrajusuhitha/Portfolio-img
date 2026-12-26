import portrait from '../assets/suhitha.webp';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import './HeroSection.css';
import { Atmosphere } from './Atmosphere';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const navItems = [
  { name: 'ABOUT', href: '#about' },
  { name: 'PROJECTS', href: '#work' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'EDUCATION', href: '#education' },
  { name: 'CONTACT', href: '#contact' },
];

export const HeroSection: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      onPointerMove={event => {
        if (event.pointerType === 'mouse') {
          setCursorPos({ x: event.pageX, y: event.pageY });
        }
      }}
      onPointerLeave={() => setCursorPos({ x: -100, y: -100 })}
      className="hero-section relative w-full overflow-hidden bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black cursor-none"
    >
      {/* ================= 1. MINIMAL CUSTOM CURSOR ================= */}
      {cursorPos.x >= 0 && (
        <motion.div
          className="absolute top-0 left-0 pointer-events-none z-50 rounded-full border border-[#D4AF37]/40 flex items-center justify-center backdrop-blur-[1px]"
          animate={{
            x: cursorPos.x - (isHovered ? 24 : 5),
            y: cursorPos.y - (isHovered ? 24 : 5),
            width: isHovered ? 48 : 10,
            height: isHovered ? 48 : 10,
            backgroundColor: isHovered ? 'rgba(212, 175, 55, 0.1)' : 'rgba(235, 215, 195, 0.95)',
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.5 }}
        />
      )}

      {/* Keep the studio lighting within the hero. */}
      <div className="absolute inset-0 pointer-events-none hero-backdrop" />

      {/* ================= 3. CONTENT LAYER ================= */}
      <div className="hero-inner relative z-10 flex flex-col w-full pointer-events-none">
        
        {/* Navigation Bar */}
        <header className="relative flex items-center justify-between w-full pointer-events-auto">
          <a
            href="#"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#EAD8C7] hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            SUHITHA.
          </a>

          {/* Navigation Links */}
          <nav
            className="hidden min-[900px]:flex items-center gap-[clamp(1rem,2.3vw,2.5rem)] text-[clamp(9px,0.85vw,11px)] tracking-[0.21em] font-light uppercase text-[#C4B5A5] absolute left-1/2 -translate-x-1/2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative group py-1 transition-colors duration-300 hover:text-[#FFF5EB]"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action */}
          <a
            href="#contact"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group flex items-center space-x-2 text-[11px] tracking-[0.24em] font-light uppercase py-2 px-4 border border-[#8C6D4F]/50 hover:border-[#D4AF37] text-[#EAD8C7] transition-all duration-300 backdrop-blur-sm ml-auto md:ml-0"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <span>LET&apos;S TALK</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
              ↗
            </span>
          </a>
        </header>

        <motion.div className="hero-layout" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div className="hero-title" variants={fadeUpVariants}>
            <h1 className="tracking-tight uppercase select-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                {/* Line 1: I BUILD */}
                <span className="hero-word text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  I BUILD
                </span>

                {/* Line 2: DIGITAL */}
                <span className="hero-word text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                  DIGITAL
                </span>

                {/* Line 3: EXPERIENCES */}
                <span className="hero-word text-transparent bg-clip-text bg-gradient-to-b from-[#F0D09E] via-[#C29659] to-[#92662E] drop-shadow-[0_6px_18px_rgba(22,12,5,0.8)]">
                  EXPERIENCES
                </span>
            </h1>
          </motion.div>

          <div className="hero-portrait">
            <img
              className="hero-photo"
              src={portrait}
              width={1086}
              height={1448}
              fetchPriority="high"
              alt="Malraju Suhitha Rao"
            />
            <Atmosphere />
          </div>

          <div className="hero-copy pointer-events-auto">
            {/* Subtitle Technologies */}
            <motion.div variants={fadeUpVariants} className="mb-4">
              <p
                className="hero-roles font-medium uppercase text-[#C4B29E]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>FULL STACK DEVELOPER</span> <span className="text-[#8C6D4F] mx-1">•</span> <span>AI &amp; ML ENGINEER</span> <span className="text-[#8C6D4F] mx-1">•</span> <span>DATA SCIENCE</span>
              </p>
            </motion.div>

            {/* 3-Line Description */}
            <motion.div
              variants={fadeUpVariants}
              className="text-[13px] lg:text-sm font-normal text-[#C1B1A2] leading-[1.7] max-w-lg mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <p>
                I turn bold ideas into seamless digital experiences.
                <br />
                Where frontend meets powerful backend, and code transforms vision into impact.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex justify-center min-[900px]:justify-start"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {/* Explore My Work CTA */}
              <motion.a
                href="#work"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-3 px-6 sm:px-7 py-3.5 border border-[#8C6D4F] bg-[#120F0C]/80 hover:border-[#D4AF37] text-[#EAD8C7] hover:text-[#FFF5EB] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.18)]"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8D7C5]/40 to-transparent pointer-events-none" />
                <span>EXPLORE MY WORK</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
                  ↗
                </span>
              </motion.a>
            </motion.div>
          </div>

          <motion.figure className="hero-quote" variants={fadeUpVariants}>
            <blockquote className="text-[#E9DAC8] font-medium uppercase leading-[1.75] tracking-[0.21em]">
              <span aria-hidden="true" className="block font-serif text-3xl leading-none text-[#D7AA64]">“</span>
              Code is my craft.<br />Impact is my goal.
            </blockquote>
            <div className="hero-rule h-px my-3 bg-gradient-to-r from-[#D4AF37] via-[#E8D7C5]/70 to-transparent" />
            <figcaption className="hero-signature text-[#E2B774]">Malraju Suhitha Rao</figcaption>
          </motion.figure>
        </motion.div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  );
};

export default HeroSection;
