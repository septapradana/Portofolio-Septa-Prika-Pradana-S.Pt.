
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AIConsultant from './components/AIConsultant';
import { EXPERIENCES, COMPETENCIES, CERTIFICATIONS, ORGANIZATIONAL } from './constants';

const App: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const linkedinUrl = "https://www.linkedin.com/in/septa-prika-pradana-991840220/";
  const whatsappUrl = "https://wa.me/6283842894727";
  const instagramUrl = "https://www.instagram.com/septappradana?igsh=MW5qcTFsamNlN2VwYw==";
  const portfolioUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(portfolioUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-green-200 selection:text-green-900">
      <Navbar />

      {/* Premium Hero Section */}
      <header className="relative min-h-[90vh] flex items-center bg-[#0d2116] text-white overflow-hidden py-24">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-500/10 blur-[130px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-700/10 blur-[110px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-8 flex items-center justify-center lg:justify-start gap-3">
              <span className="w-12 h-[2px] bg-green-500"></span>
              <span className="text-green-400 font-bold tracking-[0.2em] uppercase text-xs tracking-widest">Animal Science Specialist • S.Pt.</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1] tracking-tighter">
              Septa Prika <br/><span className="text-green-500">Pradana, S.Pt.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              Pioneering Industrial Excellence in <span className="text-white font-medium">Modern Livestock Production</span> and <span className="text-white font-medium">Value Chain Optimization</span>.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <a href="#contact" className="bg-green-600 text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:bg-green-500 transition-all flex items-center gap-2">
                Get In Touch
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </a>
              <button onClick={handleCopyLink} className="border border-white/20 text-white px-10 py-5 rounded-full font-bold transition-all hover:bg-white/5 backdrop-blur-sm flex items-center gap-2">
                {copied ? 'Link Copied!' : 'Share Portfolio'}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
              </button>
            </div>
          </div>
          
          <div className="hidden lg:block flex-1 relative">
            <div className="relative z-10 bg-white/5 border border-white/10 p-8 rounded-[3rem] backdrop-blur-xl">
               <div className="grid grid-cols-2 gap-4">
                  {[
                    { l: 'GPA', v: '3.66/4.00' },
                    { l: 'Population', v: '200K Birds' },
                    { l: 'Experience', v: '10+ Coys' },
                    { l: 'Projects', v: 'National' }
                  ].map((s, i) => (
                    <div key={i} className="bg-white/5 p-6 rounded-3xl text-center">
                      <div className="text-2xl font-black text-green-400">{s.v}</div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{s.l}</div>
                    </div>
                  ))}
               </div>
               <div className="mt-4 p-6 bg-green-600/20 rounded-3xl border border-green-500/20">
                  <div className="text-xs text-green-300 font-bold uppercase mb-2 text-center">Industry Focus</div>
                  <p className="text-sm text-gray-300 text-center">Specializing in Breeder Management, Dairy Innovation, and GMP-driven production excellence.</p>
               </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* About Section */}
        <section id="about" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h3 className="text-4xl font-bold text-gray-900 mb-10 tracking-tight">Academic Excellence Meets <br/><span className="text-green-600 underline decoration-green-200 underline-offset-8">Field Execution.</span></h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Graduated with a 3.66 GPA from Diponegoro University, I have spent my academic years translating theoretical biology and nutrition into high-efficiency farm management.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Microbiology', 'Reproduction', 'Feed Formulation', 'Genetics', 'Livestock Industry'].map(s => (
                  <span key={s} className="px-4 py-2 bg-stone-100 rounded-full text-xs font-bold text-stone-600 uppercase tracking-wider">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="py-32 bg-stone-50">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-20">
              <h3 className="text-4xl font-bold text-gray-900 tracking-tight">Work & Internships</h3>
              <p className="text-gray-500 mt-4 text-lg">Rigorous training in the industry's most demanding environments.</p>
            </div>
            
            <div className="space-y-20 relative">
              <div className="absolute left-0 md:left-1/4 top-0 bottom-0 w-[1px] bg-stone-200 hidden md:block"></div>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative md:flex items-start">
                  <div className="md:w-1/4 pb-4 md:pb-0 pr-12">
                    <span className="text-xs font-black text-green-600 uppercase tracking-widest">{exp.period}</span>
                    <p className="text-stone-400 text-xs mt-1 uppercase font-bold">{exp.location}</p>
                  </div>
                  <div className="md:w-3/4 bg-white p-10 rounded-[3rem] shadow-sm border border-stone-100 hover:shadow-xl transition-all group">
                    <div className="mb-6 flex justify-between items-start">
                      <h4 className="text-2xl font-bold text-gray-900 leading-tight group-hover:text-green-700 transition-colors">{exp.role}</h4>
                      <span className="text-[10px] font-black bg-stone-100 text-stone-500 px-3 py-1 rounded-full">{exp.type}</span>
                    </div>
                    <p className="text-green-700 font-bold mb-6 text-lg">{exp.company}</p>
                    <ul className="space-y-4">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="flex gap-4 text-stone-600">
                          <span className="text-green-500 mt-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                          </span>
                          <span className="text-sm leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="py-32 bg-[#0d2116] text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-24">
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Organizational Leadership</h3>
              <p className="text-green-400 text-lg">Managing people, processes, and large-scale logistics.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {ORGANIZATIONAL.map((role, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group">
                  <div className="text-green-500 text-xs font-black uppercase mb-4 opacity-60 tracking-widest">{role.period}</div>
                  <h4 className="text-xl font-bold mb-2 leading-tight">{role.title}</h4>
                  <p className="text-green-400 font-bold text-sm mb-6">{role.organization}</p>
                  <ul className="space-y-2">
                    {role.highlights.map((h, j) => (
                      <li key={j} className="text-sm text-gray-400 leading-relaxed">• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Competencies Section */}
        <section id="competencies" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-xl">
                <h3 className="text-4xl font-bold text-gray-900 tracking-tight">Technical & Creative Skills</h3>
                <p className="text-stone-500 mt-4 text-lg">A multidisciplinary approach to Animal Science.</p>
              </div>
              <div className="flex gap-4">
                <span className="px-6 py-2 border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest">Indonesian</span>
                <span className="px-6 py-2 border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest">English</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
              {COMPETENCIES.map((c, i) => (
                <div key={i} className="p-10 rounded-[2.5rem] bg-stone-50 border border-stone-100 hover:border-green-200 transition-all group">
                  <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{c.icon}</div>
                  <h4 className="text-xl font-bold mb-2">{c.title}</h4>
                  <p className="text-stone-500 text-sm leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>

            {/* Software Stack */}
            <div className="bg-stone-900 rounded-[3rem] p-12 text-white">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                  <h4 className="text-2xl font-bold mb-4">Digital Workflow</h4>
                  <p className="text-stone-400 mb-8 leading-relaxed">Proficient in modern tools for reporting, documentation, and asset creation.</p>
                  <div className="flex flex-wrap gap-4">
                    {['Word', 'Excel', 'PowerPoint', 'Sheets', 'Slides', 'Canva', 'CapCut', 'Photoshop'].map(app => (
                      <span key={app} className="px-4 py-2 bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest">{app}</span>
                    ))}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-right">
                   <div className="inline-block px-8 py-4 bg-green-600 rounded-3xl font-bold">
                     Microsoft Office & G-Suite Certified
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Section */}
        <AIConsultant />

        {/* Training */}
        <section className="py-32 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-3xl font-bold mb-16 text-center tracking-tight text-stone-400 uppercase tracking-[0.2em]">Accreditations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="bg-white p-12 rounded-[3rem] border border-stone-100 shadow-sm text-center">
                  <div className="text-stone-300 font-black text-6xl mb-8 opacity-20">0{i+1}</div>
                  <h4 className="text-xl font-bold mb-3">{cert.name}</h4>
                  <p className="text-green-600 font-bold text-xs uppercase tracking-widest mb-1">{cert.issuer}</p>
                  <p className="text-stone-400 text-[10px] font-bold tracking-widest">Issued: {cert.date}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Share Section */}
        <section id="contact" className="py-40 bg-[#0d2116] text-white">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h3 className="text-6xl font-black mb-12 tracking-tighter">Let's build the <br/><span className="text-green-500">livestock industry</span> together.</h3>
            
            <div className="flex flex-col md:flex-row justify-center gap-8 mb-20">
              <a href="mailto:sertapradana@gmail.com" className="px-12 py-6 bg-white text-green-950 rounded-full font-black hover:scale-105 transition-transform flex items-center justify-center gap-3">
                <span>📧 sertapradana@gmail.com</span>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-12 py-6 bg-white/10 rounded-full font-bold border border-white/10 flex items-center justify-center gap-3 hover:bg-white/20 transition-all">
                <span>💬 WhatsApp Me</span>
              </a>
            </div>

            <div className="flex justify-center gap-12 text-green-500 font-black uppercase tracking-widest text-xs mb-16">
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-green-500 underline-offset-4">LinkedIn</a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-green-500 underline-offset-4">WhatsApp</a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-green-500 underline-offset-4">Instagram</a>
            </div>

            {/* Link Sharing Utility */}
            <div className="mt-10 p-10 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-sm max-w-xl mx-auto">
              <h4 className="text-xl font-bold mb-4">Portfolio Live Link</h4>
              <p className="text-sm text-gray-400 mb-6">Click below to copy the link to this professional portfolio and share it with potential partners.</p>
              <div className="flex bg-black/40 p-2 rounded-2xl border border-white/10 overflow-hidden">
                <input 
                  type="text" 
                  readOnly 
                  value={portfolioUrl} 
                  className="bg-transparent border-none text-xs text-green-400 px-4 flex-1 outline-none truncate"
                />
                <button 
                  onClick={handleCopyLink}
                  className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-bold text-xs transition-all whitespace-nowrap"
                >
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-10 text-center border-t border-white/5">
        <p className="text-stone-600 text-[10px] font-black uppercase tracking-[0.5em]">Septa Prika Pradana, S.Pt. • 2025</p>
      </footer>
    </div>
  );
};

export default App;
