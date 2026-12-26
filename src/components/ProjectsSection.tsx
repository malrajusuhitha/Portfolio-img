import { ProjectDeck } from './ProjectDeck';
import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    "number": "01",
    "title": "MACH — Multi Agent Conversational Hub",
    "category": "AI / NLP",
    "description": "Chatbot platform integrating multiple conversational AI models including Gemini, DeepSeek, Llama and HuggingFace, with Retrieval-Augmented Generation for intelligent PDF-based question answering.",
    "githubUrl": "https://github.com/malrajusuhitha",
    "tech": [
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "RAG",
      "LLMs"
    ],
    "metrics": [
      {
        "label": "MODELS",
        "value": "Gemini, DeepSeek, Llama, HF"
      },
      {
        "label": "METHOD",
        "value": "RAG over PDFs"
      },
      {
        "label": "TYPE",
        "value": "Academic Project"
      }
    ]
  },
  {
    "number": "02",
    "title": "Doctor Appointment Booking Application",
    "category": "FULL-STACK / HEALTHCARE",
    "description": "Healthcare appointment system where patients register, log in, book and cancel appointments, and where doctor profiles are managed.",
    "githubUrl": "https://github.com/malrajusuhitha/Doctor-appointment-booking-",
    "tech": [
      "React",
      "Java",
      "Spring Boot"
    ],
    "metrics": [
      {
        "label": "FRONTEND",
        "value": "React"
      },
      {
        "label": "BACKEND",
        "value": "Java Spring Boot"
      },
      {
        "label": "TYPE",
        "value": "Academic Project"
      }
    ]
  },
  {
    "number": "03",
    "title": "Web Scraping Tool for Job Listings",
    "category": "DATA / AUTOMATION",
    "description": "Web scraper that collects and analyzes job listings from online job portals.",
    "githubUrl": "https://github.com/malrajusuhitha",
    "tech": [
      "Python",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "metrics": [
      {
        "label": "INPUT",
        "value": "Online Job Portals"
      },
      {
        "label": "PIPELINE",
        "value": "Collect + Analyze"
      },
      {
        "label": "TYPE",
        "value": "Academic Project"
      }
    ]
  },
  {
    "number": "04",
    "title": "Virtual Mouse",
    "category": "COMPUTER VISION",
    "description": "Gesture-controlled virtual mouse supporting cursor movement, drag-and-drop, scrolling and clicks using computer vision.",
    "githubUrl": "https://github.com/malrajusuhitha/Virtual-Mouse-OpenCV-",
    "tech": [
      "Python",
      "OpenCV"
    ],
    "metrics": [
      {
        "label": "INPUT",
        "value": "Hand Gestures"
      },
      {
        "label": "ACTIONS",
        "value": "Move, Drag, Scroll, Click"
      },
      {
        "label": "TYPE",
        "value": "Academic Project"
      }
    ]
  },
  {
    "number": "05",
    "title": "Chat with a Website \u2014 RAG Pipeline",
    "category": "AI / RAG",
    "description": "Retrieval-Augmented Generation pipeline for asking questions about the content of a website.",
    "githubUrl": "https://github.com/malrajusuhitha/chat-with-Website-using-RAG-pipeline-",
    "tech": [
      "TypeScript",
      "RAG",
      "LLMs"
    ],
    "metrics": [
      {
        "label": "LANGUAGE",
        "value": "TypeScript"
      },
      {
        "label": "METHOD",
        "value": "RAG pipeline"
      },
      {
        "label": "SOURCE",
        "value": "GitHub project"
      }
    ]
  },
  {
    "number": "06",
    "title": "TrieScribe",
    "category": "DATA STRUCTURES / EDITOR",
    "description": "A Trie-powered intelligent document editing and analysis engine.",
    "githubUrl": "https://github.com/malrajusuhitha/TrieScribe",
    "tech": [
      "JavaScript",
      "Trie"
    ],
    "metrics": [
      {
        "label": "LANGUAGE",
        "value": "JavaScript"
      },
      {
        "label": "CORE",
        "value": "Trie data structure"
      },
      {
        "label": "SOURCE",
        "value": "GitHub project"
      }
    ]
  },
  {
    "number": "07",
    "title": "CHARU\u2019s Voice Assistant",
    "category": "VOICE / PYTHON",
    "description": "A voice assistant built in Python.",
    "githubUrl": "https://github.com/malrajusuhitha/CHARU-s-Voice-Assistant-",
    "tech": [
      "Python"
    ],
    "metrics": [
      {
        "label": "LANGUAGE",
        "value": "Python"
      },
      {
        "label": "INPUT",
        "value": "Voice"
      },
      {
        "label": "SOURCE",
        "value": "GitHub project"
      }
    ]
  },
  {
    "number": "08",
    "title": "Grow Up \u2014 Official Webpage",
    "category": "WEB / FRONTEND",
    "description": "Official webpage for Grow Up, built in JavaScript.",
    "githubUrl": "https://github.com/malrajusuhitha/Grow-Up-official-webpage",
    "tech": [
      "JavaScript"
    ],
    "metrics": [
      {
        "label": "LANGUAGE",
        "value": "JavaScript"
      },
      {
        "label": "TYPE",
        "value": "Website"
      },
      {
        "label": "SOURCE",
        "value": "GitHub project"
      }
    ]
  }
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black overflow-clip pt-3 pb-12 md:pt-5 md:pb-16 px-5 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        <ProjectDeck intro={
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 md:mb-9"
          >
            <h2
              className="text-[clamp(2.35rem,9.4vw,4rem)] md:text-[clamp(3rem,5.6vw,5rem)] tracking-tight uppercase leading-[0.93] select-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                SELECTED WORKS.
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                ENGINEERED VALUE.
              </span>
            </h2>
  
            <p
              className="text-[13px] sm:text-sm font-normal text-[#C4B5A5] max-w-sm md:w-[40%] leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              A selection of my work in AI, full-stack development, automation, and computer vision.
            </p>
          </motion.div>
        }>
          {projects.map((project) => (
            <div className="project-row" key={project.number}>
              <article
                aria-labelledby={`project-${project.number}`}
                className="relative min-w-0 rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-5 sm:p-7 lg:p-8 xl:p-9 group overflow-hidden transition-colors duration-300 hover:border-[#D4AF37]"
              >
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-5 lg:gap-8 items-stretch relative z-10">

                  {/* Left Column (7 Cols) */}
                  <div className="min-w-0 min-[900px]:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="whitespace-nowrap text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#C2B2A2]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        id={`project-${project.number}`}
                        className="text-[clamp(1.8rem,8vw,2.7rem)] min-[900px]:text-[clamp(2rem,3.5vw,3.25rem)] text-balance wrap-anywhere font-normal tracking-tight text-white mb-3 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[1.02]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-sm xl:text-[15px] font-normal text-[#D1C5B9] leading-[1.7] mb-5 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-[10.5px] font-medium tracking-[0.1em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="min-w-0 min-[900px]:col-span-5 flex flex-col justify-between gap-4 min-[900px]:pl-5 lg:pl-7 min-[900px]:border-l border-[#8C6D4F]/25">
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#CDA872] block mb-2">
                        // PROJECT DETAILS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="px-3 py-2.5 gap-3 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[11px] font-mono text-[#BFAF9F]">
                            {m.label}
                          </span>
                          <span className="text-right text-xs sm:text-[13px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      aria-label={`View ${project.title} on GitHub`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-3 py-3 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>VIEW ON GITHUB</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </article>
            </div>
          ))}
        </ProjectDeck>

      </div>
    </section>
  );
};

export default ProjectsSection;