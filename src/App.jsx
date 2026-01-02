import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue } from 'framer-motion';
import { Github, Mail, Linkedin, ExternalLink, Code, Database, BookOpen, User, Send, GraduationCap, Briefcase, MousePointer2, Smartphone, Cpu, Cloud, PenTool } from 'lucide-react';

// --- Assets & Icons (Inline SVGs for Paper Texture/Shapes) ---

const PaperTexture = () => (
  <svg className="fixed inset-0 w-full h-full opacity-20 pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
    <filter id="noiseFilter">
      <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
  </svg>
);

const CoffeeStain = ({ className = "" }) => (
  <svg className={`absolute pointer-events-none opacity-10 mix-blend-multiply ${className}`} width="200" height="200" viewBox="0 0 200 200">
    <path d="M100,10 C150,10 190,50 190,100 C190,150 150,190 100,190 C50,190 10,150 10,100 C10,50 50,10 100,10" 
          fill="none" stroke="#5d4037" strokeWidth="15" strokeDasharray="100 20" strokeLinecap="round" filter="url(#noiseFilter)" />
  </svg>
);

const DoodleArrow = ({ className = "", delay = 0 }) => {
    return (
        <svg className={`absolute pointer-events-none ${className}`} width="100" height="100" viewBox="0 0 100 100">
            <motion.path 
                d="M10,50 Q50,10 90,50 L80,40 M90,50 L80,60" 
                fill="none" 
                stroke="#2d3748" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: delay, ease: "easeInOut" }}
                viewport={{ once: true }}
            />
        </svg>
    )
}

const TornEdge = ({ className = "" }) => (
  <div className={`absolute left-0 w-full h-16 overflow-hidden leading-none z-10 ${className}`}>
    <svg className="block w-[calc(100%+1.3px)] h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#fdfbf7]"></path>
    </svg>
  </div>
);

const TornEdgeBottom = ({ className = "" }) => (
  <div className={`absolute left-0 w-full h-16 overflow-hidden leading-none rotate-180 z-10 ${className}`}>
    <svg className="block w-[calc(100%+1.3px)] h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#fdfbf7]"></path>
    </svg>
  </div>
);

// --- Components ---

const DraggableStickyNote = ({ children, color = "bg-yellow-200", rotation = 0, delay = 0, constraintsRef }) => (
  <motion.div
    drag
    dragConstraints={constraintsRef}
    dragElastic={0.2}
    whileDrag={{ scale: 1.1, zIndex: 100, rotate: 0, cursor: "grabbing" }}
    initial={{ opacity: 0, scale: 0.8, rotate: rotation + 10 }}
    whileInView={{ opacity: 1, scale: 1, rotate: rotation }}
    whileHover={{ scale: 1.05, cursor: "grab" }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay, type: "spring" }}
    className={`${color} text-slate-800 p-6 shadow-lg w-full max-w-[250px] aspect-square flex flex-col items-center justify-center text-center relative mx-auto`}
    style={{
      boxShadow: "5px 5px 15px rgba(0,0,0,0.15)",
      clipPath: "polygon(0% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%)",
    }}
  >
    <div className="absolute bottom-0 right-0 w-[15%] h-[15%] bg-black/5" style={{ clipPath: "polygon(0 0, 0% 100%, 100% 0)" }}></div>
    {children}
  </motion.div>
);

const TiltPolaroid = ({ src, title, link, subtitle, tech }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(event.clientX - centerX);
        y.set(event.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div 
            style={{ rotateX, rotateY, perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.02, zIndex: 20 }}
            className="bg-white p-4 pb-12 shadow-xl w-full max-w-sm mx-auto relative group cursor-pointer transition-shadow hover:shadow-2xl"
        >
            {/* Pin */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-800 shadow-md z-30 border border-white/50"></div>
            
            <div className="w-full h-48 bg-slate-100 overflow-hidden relative mb-4 border border-slate-200 group-hover:border-slate-300 transition-colors">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]">
                   <div className="text-center p-4">
                        {tech.includes("Python") ? <Cpu size={48} className="mx-auto mb-2 opacity-50 text-slate-500"/> : 
                         tech.includes("React") ? <Code size={48} className="mx-auto mb-2 opacity-50 text-slate-500"/> :
                         <Smartphone size={48} className="mx-auto mb-2 opacity-50 text-slate-500"/>}
                        <span className="text-xs uppercase tracking-widest font-bold text-slate-500 block max-w-[150px] mx-auto leading-tight">{tech}</span>
                   </div>
                </div>
            </div>
            
            <div className="flex justify-between items-start">
                <h3 className="font-handwriting text-2xl font-bold text-slate-800 transform -rotate-1 group-hover:rotate-0 transition-transform">{title}</h3>
                {link && <ExternalLink size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
            </div>
            <p className="font-handwriting text-slate-600 text-lg mt-1 leading-tight">{subtitle}</p>
            
            {link && (
                <a href={`https://${link}`} target="_blank" rel="noreferrer" className="absolute inset-0 z-40" aria-label={`View ${title}`}></a>
            )}
        </motion.div>
    );
}

const TimelineItem = ({ date, title, subtitle, description, icon: Icon, align = "left", index, extraDetails }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} className={`flex flex-col md:flex-row items-center justify-between w-full mb-20 relative z-10 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
             
             {/* Timeline Connector Dot */}
             <motion.div 
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.2, type: "spring" }}
                className="absolute left-4 md:left-1/2 w-6 h-6 bg-slate-800 rounded-full -translate-x-1/2 border-4 border-[#fdfbf7] z-20 shadow-md"
             />

            <motion.div 
                initial={{ opacity: 0, y: 50, rotate: align === 'left' ? -2 : 2 }}
                animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.2 }}
                className={`w-full md:w-5/12 pl-12 md:pl-0 ${align === 'right' ? 'md:text-right md:pr-16' : 'md:pl-16'}`}
            >
                <div className="bg-white p-8 shadow-[8px_8px_0px_0px_rgba(30,41,59,0.2)] border border-slate-200 relative group hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(30,41,59,0.2)] transition-all duration-300">
                     <span className="absolute -top-4 -right-2 bg-yellow-300 text-slate-900 text-xs font-black px-3 py-1 shadow-sm transform rotate-3">{date}</span>
                     
                     <div className={`flex items-center gap-3 mb-3 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                        <div className="p-2 bg-slate-100 rounded-full text-slate-700">
                            {Icon && <Icon size={20} />}
                        </div>
                        <h3 className="text-xl font-bold font-serif text-slate-800">{title}</h3>
                     </div>
                     
                     <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 border-b border-dashed border-slate-300 pb-2">{subtitle}</p>
                     <p className="text-slate-700 font-handwriting text-xl leading-relaxed">{description}</p>
                     
                     {extraDetails && (
                         <div className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 font-sans">
                             {extraDetails}
                         </div>
                     )}

                     {/* Decorative Tape */}
                     <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-blue-100/50 -rotate-2 backdrop-blur-[2px]"></div>
                </div>
            </motion.div>
            
            <div className="w-full md:w-5/12 hidden md:block relative">
                 {/* Decorative elements based on alignment */}
                 {align === 'left' && <DoodleArrow className="top-10 left-10 text-slate-300 opacity-50 rotate-45" delay={0.5} />}
            </div>
        </div>
    )
}

// --- Main App Component ---

export default function PaperPortfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#fdfbf7] text-slate-800 overflow-x-hidden font-sans selection:bg-yellow-200 selection:text-slate-900">
      <PaperTexture />
      
      {/* Scroll Progress Bar (Ink Line) */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200/50">
        <motion.div
            className="h-full bg-slate-800 origin-left relative"
            style={{ scaleX }}
        >
            <div className="absolute right-0 -top-1 w-3 h-3 bg-slate-800 rounded-full shadow-sm"></div>
        </motion.div>
      </div>

      {/* Navigation (Sticky Header) */}
      <nav className="fixed top-0 right-0 p-6 z-40 flex gap-4 mix-blend-darken backdrop-blur-[2px]">
        <a href="https://github.com/sanjay-munde" target="_blank" rel="noreferrer" className="text-slate-700 hover:text-black hover:scale-125 transition-all duration-300 bg-white/50 p-2 rounded-full shadow-sm"><Github size={20} /></a>
        <a href="https://www.linkedin.com/in/sanjay-munde/" target="_blank" rel="noreferrer" className="text-slate-700 hover:text-black hover:scale-125 transition-all duration-300 bg-white/50 p-2 rounded-full shadow-sm"><Linkedin size={20} /></a>
        <a href="mailto:sanjaymunde37@gmail.com" className="text-slate-700 hover:text-black hover:scale-125 transition-all duration-300 bg-white/50 p-2 rounded-full shadow-sm"><Mail size={20} /></a>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center justify-center p-8 overflow-hidden perspective-[1000px]">
        {/* Parallax Background Elements */}
        <motion.div 
            style={{ y: useTransform(scrollYProgress, [0, 0.2], [0, -150]), rotate: 12 }}
            className="absolute top-[15%] left-[10%] opacity-10"
        >
             <div className="w-48 h-48 border-8 border-dashed border-slate-900 rounded-full"></div>
        </motion.div>
        
        <CoffeeStain className="bottom-[10%] left-[5%] rotate-45" />
        
        <motion.div 
             style={{ 
                 y: useTransform(scrollYProgress, [0, 0.5], [0, -400]), 
                 x: useTransform(scrollYProgress, [0, 0.5], [0, 200]),
                 rotate: -15 
            }}
             className="absolute top-[20%] right-[10%] text-slate-800/10 pointer-events-none"
        >
            <Send size={200} strokeWidth={0.5} />
        </motion.div>

        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ y: 100, opacity: 0, rotateX: 20 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          >
            <div className="inline-block relative mb-6 group cursor-default">
                 <h1 className="text-6xl md:text-9xl font-black text-slate-800 tracking-tighter uppercase mb-2 relative z-10 mix-blend-darken transition-transform group-hover:scale-105 duration-500">
                    Sanjay Munde
                </h1>
                {/* Highlight Effect */}
                <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: "circOut" }}
                    className="absolute bottom-2 left-0 w-full h-6 md:h-12 bg-yellow-300/80 -rotate-1 -z-10 origin-left rounded-sm"
                ></motion.div>
            </div>
            
            <div className="flex flex-col items-center gap-2 mb-10">
                <h2 className="text-2xl md:text-4xl font-serif italic text-slate-600">
                  Full-Stack Developer & Technical Trainer
                </h2>
                <div className="w-16 h-1 bg-slate-300 rounded-full mt-4"></div>
            </div>
            
            <p className="text-lg md:text-2xl font-handwriting max-w-2xl mx-auto leading-loose text-slate-600 bg-white/40 p-4 shadow-sm backdrop-blur-sm -rotate-1">
               "Self-driven, quick starter, and always up to date with the latest technologies. I relish tackling complex, real-world problems."
            </p>
          </motion.div>

          <motion.div 
            initial={{ scale: 0, rotate: 10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1, type: "spring" }}
            className="mt-16"
          >
             <div className="inline-block relative group">
                <div className="absolute inset-0 bg-slate-800 translate-x-2 translate-y-2 rounded-sm transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
                <a href="mailto:sanjaymunde37@gmail.com" className="relative block border-2 border-slate-800 bg-white text-slate-900 px-10 py-4 font-black uppercase tracking-widest text-sm hover:-translate-y-1 transition-transform">
                    Get in Touch
                </a>
             </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 animate-bounce text-slate-400 flex flex-col items-center gap-2 opacity-50">
            <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
            <MousePointer2 size={16} />
        </div>

        <TornEdgeBottom className="bottom-0" />
      </section>

      {/* --- ABOUT SECTION (Draggable) --- */}
      <section className="relative py-32 px-4 md:px-8 bg-[#f4f1ea] overflow-hidden">
        <CoffeeStain className="top-0 right-0 -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-6xl mx-auto relative z-10">
             <div className="grid md:grid-cols-2 gap-16 items-start">
                {/* Text Content */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="md:sticky md:top-32"
                >
                    <div className="bg-white p-8 md:p-12 shadow-2xl relative transform -rotate-1">
                        {/* Tape */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-gray-200/50 rotate-2 backdrop-blur-[1px]"></div>
                        
                        <h3 className="font-handwriting text-4xl mb-8 text-slate-800 border-b-2 border-dashed border-slate-200 pb-4 inline-block">About Me</h3>
                        <p className="font-serif text-xl leading-loose text-slate-700 mb-6">
                            I am a <span className="font-bold bg-yellow-200 px-2 py-0.5 rounded-[2px] transform inline-block -rotate-1">self-driven programmer</span> and quick starter. Recently graduated with a CS degree, I relish tackling complex, real-world problems.
                        </p>
                        <p className="font-serif text-lg leading-relaxed text-slate-600 mb-6">
                            My journey involves working with a diverse stack—from Python, Java, and C++ to modern web frameworks. I am passionate about developing applications that address real-world challenges impacting millions of users.
                        </p>
                        
                        <div className="mt-8 pt-8 border-t border-slate-100">
                             <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Core Strengths</h4>
                             <div className="flex flex-wrap gap-3">
                                 {['Problem Solving', 'Teamwork', 'Debugging', 'Agile', 'Software Eng'].map(skill => (
                                     <span key={skill} className="px-4 py-2 bg-slate-50 text-slate-600 text-sm font-bold uppercase tracking-wider border border-slate-200 rounded-full hover:bg-slate-800 hover:text-white transition-colors cursor-default">{skill}</span>
                                 ))}
                             </div>
                        </div>
                    </div>
                </motion.div>

                {/* Draggable Stack Area */}
                <div className="relative min-h-[600px] border-4 border-dashed border-slate-200 rounded-3xl p-8 bg-slate-100/50">
                    <div className="absolute -top-6 left-8 bg-[#f4f1ea] px-4 text-slate-400 font-bold uppercase tracking-widest text-sm">Interactive Desk</div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full content-center" ref={containerRef}>
                        <DraggableStickyNote color="bg-blue-100" rotation={-3} constraintsRef={containerRef}>
                            <Code className="mb-4 opacity-70" size={32} />
                            <h4 className="font-black text-xl mb-2 text-blue-900">Languages</h4>
                            <p className="font-handwriting text-lg leading-tight">Java, Python, PHP,<br/>C, C++</p>
                        </DraggableStickyNote>
                        
                        <DraggableStickyNote color="bg-green-100" rotation={2} delay={0.1} constraintsRef={containerRef}>
                            <ExternalLink className="mb-4 opacity-70" size={32} />
                            <h4 className="font-black text-xl mb-2 text-green-900">Web</h4>
                            <p className="font-handwriting text-lg leading-tight">ReactJS, Node.js,<br/>Bootstrap, Heroku</p>
                        </DraggableStickyNote>
                        
                        <DraggableStickyNote color="bg-red-100" rotation={-1} delay={0.2} constraintsRef={containerRef}>
                            <Cpu className="mb-4 opacity-70" size={32} />
                            <h4 className="font-black text-xl mb-2 text-red-900">Data & AI</h4>
                            <p className="font-handwriting text-lg leading-tight">Pandas, NumPy,<br/>PyTorch, OpenCV</p>
                        </DraggableStickyNote>
                        
                        <DraggableStickyNote color="bg-purple-100" rotation={4} delay={0.3} constraintsRef={containerRef}>
                            <Briefcase className="mb-4 opacity-70" size={32} />
                            <h4 className="font-black text-xl mb-2 text-purple-900">Tools</h4>
                            <p className="font-handwriting text-lg leading-tight">AWS, GCP, Git,<br/>Android Studio</p>
                        </DraggableStickyNote>
                    </div>
                    
                    <p className="absolute bottom-4 w-full text-center text-slate-400 font-handwriting text-sm opacity-60">
                        (Drag the notes to reorganize my skills)
                    </p>
                </div>
             </div>
        </div>
      </section>

      {/* --- JOURNEY TIMELINE --- */}
      <section className="relative py-32 px-4 overflow-hidden">
        <TornEdge className="top-0 transform rotate-180" />
        
        <div className="max-w-5xl mx-auto relative">
             <div className="text-center mb-24 relative">
                <h2 className="text-5xl md:text-7xl font-black text-slate-800 relative inline-block z-10">
                    The Journey
                    <DoodleArrow className="absolute -right-24 -bottom-10 rotate-[120deg]" />
                </h2>
             </div>
             
             {/* Dashed Path Line */}
             <div className="absolute left-4 md:left-1/2 top-40 bottom-20 w-1 bg-gradient-to-b from-slate-300 via-slate-400 to-transparent transform -translate-x-1/2 z-0">
                <div className="w-full h-full border-r-2 border-dashed border-slate-400 opacity-50"></div>
             </div>

             <TimelineItem 
                index={0}
                date="Sep 2024 - Present"
                title="Technical Coordinator & Trainer"
                subtitle="Skill India, COCSIT"
                description="Coordinating technical operations and delivering practical classes on C++ and Data Structures. Mentoring students in problem-solving and coding best practices."
                icon={User}
                align="left"
             />

            <TimelineItem 
                index={1}
                date="2023"
                title="B.Tech in Computer Science"
                subtitle="Dr. Babasaheb Ambedkar Tech University"
                description="Graduated with a strong foundation in CSE. CGPA: 7.9/10.0"
                extraDetails={
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1 mt-2">
                        <span>• Data Structures</span>
                        <span>• Cloud Computing</span>
                        <span>• Artificial Intelligence</span>
                        <span>• Operating Systems</span>
                        <span>• DBMS</span>
                        <span>• Computer Networks</span>
                        <span>• Software Engineering</span>
                        <span>• Internet of Things</span>
                    </div>
                }
                icon={GraduationCap}
                align="right"
             />

             <TimelineItem 
                index={2}
                date="2020 - 2021"
                title="Certifications"
                subtitle="ADJ Infotech"
                description="Intensive training in C Programming, Structural Programming, and Object Oriented Programming concepts."
                icon={BookOpen}
                align="left"
             />
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section className="relative py-40 px-8 bg-slate-900 text-[#fdfbf7] overflow-hidden">
        <TornEdge className="-top-1 fill-slate-900" />
        
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>

        <div className="max-w-6xl mx-auto relative z-10">
            <div className="text-center mb-24">
                <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="inline-block"
                >
                    <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">Creations</h2>
                    <div className="h-2 w-1/2 mx-auto bg-yellow-400 rounded-full"></div>
                </motion.div>
                <p className="text-slate-400 font-serif italic text-2xl mt-6">Code that lives on the web.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 px-4">
                <div className="md:mt-12">
                    <TiltPolaroid 
                        title="Smart Attendance"
                        subtitle="Face Recognition system using Haar Cascades & LBPH."
                        tech="Python • OpenCV • MySQL"
                        link="github.com/sanjay-munde/Smart-Attendance-System-Using-Face-Recognition"
                    />
                </div>
                
                <div className="md:-mt-12">
                    <TiltPolaroid 
                        title="One Time Mail"
                        subtitle="Disposable email generator web & mobile app."
                        tech="React • Firebase • Java"
                        link="otmlite.netlify.app"
                    />
                </div>

                <div className="md:mt-24">
                    <TiltPolaroid 
                        title="Amazon Redesign"
                        subtitle="Minimalistic mobile UI redesign for Amazon."
                        tech="HTML • CSS"
                        link="" 
                    />
                </div>
            </div>
            
            <div className="text-center mt-32">
                <a href="https://github.com/sanjay-munde" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors uppercase tracking-widest font-bold text-sm border-b border-transparent hover:border-white pb-1">
                    View more on Github <ExternalLink size={14} />
                </a>
            </div>
        </div>
        <TornEdgeBottom className="bottom-0 fill-slate-900" />
      </section>

      {/* --- CONTACT SECTION --- */}
      <section className="relative py-32 px-8 min-h-[90vh] flex items-center justify-center bg-[#f0eee5]">
        <div className="max-w-3xl w-full text-center">
             <motion.div
                initial={{ scale: 0.9, opacity: 0, rotate: 1 }}
                whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1 }}
                className="bg-white p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative border border-slate-200 mx-auto"
                style={{
                    backgroundImage: "linear-gradient(#e5e7eb 1px, transparent 1px)",
                    backgroundSize: "100% 2.5rem"
                }}
             >
                {/* Stamp */}
                <motion.div 
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="absolute top-8 right-8 w-28 h-28 border-4 border-red-800/40 rounded-full flex items-center justify-center -rotate-12 opacity-80 cursor-pointer bg-red-50/20 backdrop-blur-sm"
                >
                    <div className="text-red-900/60 font-black text-xs uppercase text-center leading-tight">
                        Air Mail<br/>Priority<br/>Post<br/><span className="text-[10px] block mt-1">2024</span>
                    </div>
                </motion.div>

                <h2 className="text-5xl font-handwriting mb-10 text-slate-800">Let's Write Something Together</h2>
                
                <p className="font-serif text-xl text-slate-600 mb-12 leading-relaxed max-w-lg mx-auto">
                    I'm currently available for freelance work and full-time opportunities. If you have a project that needs some coding magic, drop me a line.
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6 relative z-20">
                    <motion.a 
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href="mailto:sanjaymunde37@gmail.com" 
                        className="flex items-center justify-center gap-3 bg-slate-800 text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-slate-700 transition-colors shadow-lg"
                    >
                        <Mail size={18} /> Email Me
                    </motion.a>
                    <motion.a 
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href="tel:9403719804" 
                        className="flex items-center justify-center gap-3 border-2 border-slate-800 text-slate-800 px-8 py-4 font-bold uppercase tracking-widest hover:bg-yellow-100 transition-colors"
                    >
                        Call Me
                    </motion.a>
                </div>

                <div className="mt-16 pt-8 border-t-2 border-dashed border-slate-300 text-slate-400 text-sm font-serif flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>Ambajogai, India • 9403719804</p>
                    <p>© 2024 Sanjay Munde.</p>
                </div>
             </motion.div>
        </div>
      </section>
      
      {/* Global CSS for custom fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;700;900&display=swap');
        
        .font-handwriting { font-family: 'Patrick Hand', cursive; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}</style>
    </div>
  );
}
