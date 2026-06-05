import React from 'react';

// Project Data matching the Purplefolio site
const projects = [
    // format for the project details as object
//   {
//     id: 1,
//     title: "TaskFlow",
//     description: "Task management system with drag-and-drop, real-time collaboration, and responsive layout.",
//     image: "https://via.placeholder.com/600x400", 
//     link: "#"
//   },
  
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-[#FCFCFD] px-6 py-16 md:px-12 lg:px-24">

      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#111113]">
          Projects<span className="text-[#6D28D9]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {projects.map((project) => (
          <a 
            key={project.id} 
            href={project.link} 
            className="group flex flex-col gap-4 no-underline"
          >
            
            <div className="w-full aspect-3/2 bg-[#E8E8EC] rounded-2xl overflow-hidden border border-[#E8E8EC] shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
              <img 
                src={project.image} 
                alt={`${project.title} mockup`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col gap-2 px-1">
    
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-bold text-[#111113] group-hover:text-[#6D28D9] transition-colors">
                  {project.title}
                </h3>
    
                <svg 
                  className="w-5 h-5 text-[#111113] group-hover:text-[#6D28D9] transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>

              
              <p className="text-[#6B6B75] font-medium text-base leading-relaxed max-w-xl">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}