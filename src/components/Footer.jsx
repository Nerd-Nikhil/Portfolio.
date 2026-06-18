import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#FCFCFD] px-6 py-16 md:px-12 lg:px-24 border-t border-[#E8E8EC] flex flex-col gap-16">
      
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 pb-6">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111113]">
            Interested in working together<span className="text-[#6D28D9]">?</span>
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <a 
            href="https://www.linkedin.com/in/nikhil-kumar-57b161199/" 
            className="text-sm font-semibold text-white bg-[#6D28D9] px-6 py-3 rounded-xl hover:bg-[#5b1fc2] transition-colors shadow-sm"
          >
            Get In Touch
          </a>
          <a 
            href="#projects" 
            className="text-sm font-semibold text-[#111113] bg-white border border-[#E8E8EC] px-6 py-3 rounded-xl hover:bg-[#F8F8FA] transition-colors shadow-sm"
          >
            Browse Projects
          </a>
        </div>
      </div>

      
      <div className="flex flex-col gap-8 md:flex-row md:justify-between md:items-center pt-8 border-t border-[#E8E8EC]/60">
        
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#home" className="text-sm font-medium text-[#6B6B75] hover:text-[#111113] transition-colors">Home</a>
          <a href="#projects" className="text-sm font-medium text-[#6B6B75] hover:text-[#111113] transition-colors">Projects</a>
          <a href="#skills" className="text-sm font-medium text-[#6B6B75] hover:text-[#111113] transition-colors">Skills</a>
          <a href="#contact" className="text-sm font-medium text-[#6B6B75] hover:text-[#111113] transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
         
          <a href="https://www.linkedin.com/in/nikhil-kumar-57b161199/" target="_blank" rel="noopener noreferrer" className="p-2 text-[#6B6B75] hover:text-[#6D28D9] hover:bg-[#F8F8FA] rounded-lg transition-all" aria-label="LinkedIn">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          
          <a href="https://github.com/Nerd-Nikhil" target="_blank" rel="noopener noreferrer" className="p-2 text-[#6B6B75] hover:text-[#6D28D9] hover:bg-[#F8F8FA] rounded-lg transition-all" aria-label="GitHub">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
          </a>

        </div>
      </div>

      {/* 3. COPYRIGHT NOTICE */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-xs font-medium text-[#6B6B75] pt-4 border-t border-[#E8E8EC]/40">
        <div>©2026 All Rights Reserved.</div>
        <div>
          Made with 💜 by{' '}
          <a href="#home" className="text-[#111113] hover:text-[#6D28D9] font-semibold transition-colors">
            Nikhil Kumar
          </a>
        </div>
      </div>

    </footer>
  );
}