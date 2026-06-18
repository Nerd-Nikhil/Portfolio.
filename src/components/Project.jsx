import React from 'react';
import ProjectCard from './ProjectCard';

// Project Data matching the Purplefolio site


export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-[#FCFCFD] px-6 py-16 md:px-12 lg:px-24">

      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#111113]">
          Projects<span className="text-[#6D28D9]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        <ProjectCard/>
      </div>
    </section>
  );
}