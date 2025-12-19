
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-2xl font-bold text-green-800">S.P.P.</span>
            <span className="hidden md:block text-sm font-medium text-gray-500">Livestock Specialist</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Profile</a>
            <a href="#competencies" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Skills</a>
            <a href="#experience" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Experience</a>
            <a href="#ai-assistant" className="text-green-700 hover:text-green-800 font-bold transition-colors">AI Consultant</a>
            <a href="#contact" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Contact</a>
          </div>
          <div className="md:hidden">
            {/* Mobile menu could go here, but keeping it clean for this portfolio */}
            <span className="text-xs font-bold text-green-700">SEPTA PRADANA</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
