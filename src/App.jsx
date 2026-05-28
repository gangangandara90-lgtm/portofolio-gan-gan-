import React, { useState } from "react";
import {
  User,
  BookOpen,
  Briefcase,
  Code,
  Mail,
  Phone,
  MapPin,
  Database,
  Server,
  ChevronRight,
  Monitor,
  Cpu,
  Layers,
  FileText,
  ExternalLink
} from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white antialiased">
      
      {/* GLOW DECORATION BACKGROUND */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur-md border-b border-slate-900/80">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-black tracking-wider text-white flex items-center gap-1">
            Portofolio<span className="text-blue-500">.</span>
          </div>
          <div className="flex gap-6 text-xs md:text-sm font-medium text-slate-400">
            {["profile", "education", "skills", "experience", "projects"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() =>
                    document
                      .getElementById(item)
                      .scrollIntoView({ behavior: "smooth" })
                  }
                  className="capitalize hover:text-blue-400 transition-colors duration-200"
                >
                  {item}
                </button>
              ),
            )}
          </div>
        </div>
      </nav>

      {/* HERO SECTION / PROFILE */}
      <section
        id="profile"
        className="max-w-5xl mx-auto px-6 pt-24 pb-20 flex flex-col md:flex-row items-center gap-12"
      >
        <div className="relative group flex-shrink-0">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full blur opacity-40 group-hover:opacity-70 transition duration-1000 group-hover:duration-200" />
          <div className="relative w-48 h-48 md:w-60 md:h-60 rounded-full overflow-hidden border-2 border-slate-800 bg-slate-900">
            <img
              src="/agan.jpeg"
              alt="Gan Gan Gandara"
              className="w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition duration-500"
            />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-blue-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Available for Internship
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
            Gan Gan Gandara
          </h1>
          <p className="text-xl md:text-2xl bg-gradient-to-r from-slate-200 via-slate-400 to-slate-500 bg-clip-text text-transparent mt-3 font-semibold">
            System Analyst & Information Systems Student
          </p>

          <p className="mt-6 text-slate-400 leading-relaxed max-w-2xl text-base md:text-lg">
            An Information Systems student with a strong focus on data management, system analysis, and IT support infrastructure. Combining foundational programming logic with business requirement analysis to design optimal system solutions.
          </p>

          {/* CONTACT INFO BADGES */}
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3 text-xs md:text-sm text-slate-300">
            <a href="mailto:gangangandara90@gmail.com" className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl hover:border-blue-500/50 hover:bg-slate-900/80 transition">
              <Mail size={16} className="text-blue-400" />
              <span>gangangandara90@gmail.com</span>
            </a>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
              <Phone size={16} className="text-blue-400" />
              <span>0853-2122-0219</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl w-full sm:w-auto">
              <MapPin size={16} className="text-blue-400" />
              <span>Garut, West Java, Indonesia</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS METRICS */}
      <section className="max-w-5xl mx-auto px-6 pb-12 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="p-6 bg-slate-900/40 border border-slate-900 rounded-2xl text-center md:text-left">
          <div className="text-3xl font-black text-blue-500">3.63</div>
          <div className="text-xs text-slate-500 mt-1 font-medium tracking-wide uppercase">Current GPA Value</div>
        </div>
        <div className="p-6 bg-slate-900/40 border border-slate-900 rounded-2xl text-center md:text-left">
          <div className="text-3xl font-black text-indigo-400">6<span className="text-sm font-normal text-slate-500">th</span></div>
          <div className="text-xs text-slate-500 mt-1 font-medium tracking-wide uppercase">Active Semester</div>
        </div>
        <div className="p-6 bg-slate-900/40 border border-slate-900 rounded-2xl text-center md:text-left col-span-2 md:col-span-1">
          <div className="text-3xl font-black text-emerald-400">01</div>
          <div className="text-xs text-slate-500 mt-1 font-medium tracking-wide uppercase">Core Academic Project</div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="border-t border-slate-900 bg-slate-900/20 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-3">
              <Code className="text-blue-500" size={20} />
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Skills & Expertise</h2>
            <p className="text-sm text-slate-500 mt-1">Technical competencies and system development environments</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "System Analysis", desc: "Business process modeling, functional requirements gathering, and system documentation architecture.", icon: <Cpu size={20} className="text-blue-400" /> },
              { name: "Database Management", desc: "Designing relational database table structures and implementing core data queries.", icon: <Database size={20} className="text-indigo-400" /> },
              { name: "Basic Programming", desc: "Applying structured programming logic and designing basic CRUD data process flows.", icon: <Layers size={20} className="text-emerald-400" /> },
              { name: "IT Support & Service", desc: "Structured hardware/software troubleshooting for computing and printing devices, along with technical issue resolution.", icon: <Server size={20} className="text-cyan-400" /> },
              { name: "Visual Studio Code", desc: "Leveraging modern text editor ecosystems for efficient code composition, debugging, and project testing.", icon: <Monitor size={20} className="text-amber-400" /> },
              { name: "Microsoft Office (Word)", desc: "Composing structured technical analysis reports, user manual handbooks, and system requirements specifications.", icon: <FileText size={20} className="text-rose-400" /> },
            ].map((skill, index) => (
              <div
                key={index}
                className="p-6 bg-slate-900/60 border border-slate-900 rounded-2xl hover:border-slate-800 hover:bg-slate-900 transition-all duration-300 flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center shrink-0 border border-slate-800">
                  {skill.icon}
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{skill.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 max-w-5xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-3">
            <Layers className="text-blue-500" size={20} />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Academic Projects</h2>
          <p className="text-sm text-slate-500 mt-1">Implementation of academic studies into real-world systems</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group bg-slate-900/40 border border-slate-900 rounded-2xl overflow-hidden p-6 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  Simple Data Management System
                </h3>
                <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Academic Project
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Developed an integrated student data management system utilizing fundamental CRUD (Create, Read, Update, Delete) operations for streamlined academic administration.
              </p>
              <div className="space-y-2 mb-6 text-xs text-slate-400">
                <p className="flex items-start gap-2">
                  <ChevronRight size={14} className="text-blue-500 shrink-0 mt-0.5" />
                  <span>Designed an efficient relational database architecture minimizing data redundancy.</span>
                </p>
                <p className="flex items-start gap-2">
                  <ChevronRight size={14} className="text-blue-500 shrink-0 mt-0.5" />
                  <span>Implemented all core logic scripts and code writing inside the VS Code environment.</span>
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-900">
              {["VS Code", "Database Management", "CRUD Logic", "Data Architecture"].map((tag) => (
                <span key={tag} className="text-[11px] font-mono bg-slate-950 text-slate-400 border border-slate-900 px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* PROJECT PLACEHOLDER */}
          <div className="border border-dashed border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-60">
            <div className="w-12 h-12 rounded-full border border-dashed border-slate-700 flex items-center justify-center text-slate-500 mb-3">
              +
            </div>
            <h3 className="text-sm font-semibold text-slate-400">Next Analytics Project</h3>
            <p className="text-xs text-slate-600 mt-1 max-w-[240px]">Currently conducting research on information system analysis methodologies.</p>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="border-t border-slate-900 bg-slate-900/10 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-3">
              <BookOpen className="text-blue-500" size={20} />
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Education Path</h2>
            <p className="text-sm text-slate-500 mt-1">Formal academic background history</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-900 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 max-w-3xl mx-auto relative overflow-hidden group hover:border-slate-800 transition">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/5 to-transparent pointer-events-none" />
            <div>
              <h3 className="text-xl font-bold text-white">
                Institut Pendidikan Indonesia (IPI)
              </h3>
              <p className="text-blue-400 mt-1 font-medium text-sm">
                Bachelor of Information Systems (S1)
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                <span>Sixth Semester</span>
                <span>•</span>
                <span>Garut, Indonesia</span>
              </div>
            </div>
            <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2 shrink-0">
              <span className="bg-blue-500/10 text-blue-400 font-semibold px-3 py-1 rounded-full text-xs border border-blue-500/20">
                GPA: 3.63 / 4.00
              </span>
              <p className="text-slate-500 text-xs mt-1">2023 — Present</p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-3">
            <Briefcase className="text-blue-500" size={20} />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Work Experience</h2>
          <p className="text-sm text-slate-500 mt-1">Technical experience in the industry</p>
        </div>

        <div className="relative border-l border-slate-800 pl-8 ml-4 max-w-3xl mx-auto space-y-12">
          <div className="relative">
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[38px] top-1.5 ring-4 ring-slate-950" />
            <div className="flex flex-col sm:flex-row sm:justify-between items-start gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Printer Service Technician
                </h3>
                <p className="text-blue-400 font-medium text-sm mt-0.5">As Cell Store</p>
              </div>
              <span className="text-xs font-semibold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
                2022
              </span>
            </div>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li className="flex gap-2 leading-relaxed">
                <ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> 
                <span>Performed structured diagnosis on hardware component failures and software alignment issues for various printing systems.</span>
              </li>
              <li className="flex gap-2 leading-relaxed">
                <ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> 
                <span>Executed routine preventive maintenance and precise technical troubleshooting for multiple printer types.</span>
              </li>
              <li className="flex gap-2 leading-relaxed">
                <ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> 
                <span>Ensured device performance post-repair through strict operational testing procedures.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900/60 bg-slate-950 py-10 text-center text-xs text-slate-600">
        <p>© 2026 Gan Gan Gandara. Designed professionally with React & Tailwind CSS v4.</p>
      </footer>
    </div>
  );
}

export default App;