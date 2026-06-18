import React from 'react';

// Organized Skills Data matching the site layout
const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['JavaScript', 'ReactJS', 'GSAP','Tailwind', 'ShadcnUi']
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['NodeJs', 'MongoDB', 'ExpressJS']
  },
  {
    id: 'Version control deployment',
    title: 'Version control ',
    skills: ['Git','Github']
  },
  {
    id: 'Deployment',
    title: 'Deployment',
    skills: ['Render', 'Vercel']
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    skills: ['Effective communication', 'Collaboration', 'Commitment', 'Leadership']
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full bg-[#FCFCFD] px-6 py-16 md:px-12 lg:px-24 border-b border-[#E8E8EC]">

      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#111113]">
          Skills<span className="text-[#6D28D9]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {skillCategories.map((category) => (
          <div key={category.id} className="flex flex-col gap-4">

            <h3 className="text-xl font-bold text-[#111113]">
              {category.title}
            </h3>
            
            
            <ul className="flex flex-col gap-3 list-none p-0 m-0">
              {category.skills.map((skill, index) => (
                <li 
                  key={index} 
                  className="text-[#6B6B75] font-medium text-base hover:text-[#111113] transition-colors duration-200 cursor-default"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}