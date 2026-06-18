import React, { useEffect, useState,useRef } from "react";
import { projects } from "../constants/data";
import gsap from "gsap";

const ProjectCard = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const imgRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to(imgRef.current, {
        opacity: 0,
        duration: 0.4,
        onComplete: () => {
          setCurrentImage(
            (prev) => (prev + 1) % projects[0].image.length
          );
        },
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      imgRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.4,
      }
    );
  }, [currentImage]);
  
  return (
    <div>
      {projects.map((project) => (
        <a
          target="_blank"
          key={project.id}
          href={project.link}
          className="group flex flex-col gap-4 no-underline"
        >
          <div className="w-full aspect-3/2 bg-[#E8E8EC] rounded-2xl overflow-hidden border border-[#E8E8EC] shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
            <img
            ref={imgRef}
              src={project.image[currentImage]}
              alt={`${project.title} mockup`}
              className="aspect-auto w-full h-full object-fit transition-transform duration-500 group-hover:scale-105"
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </div>

            <p className="text-[#6B6B75] font-medium text-base leading-relaxed max-w-xl">
              {project.description}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
};

export default ProjectCard;
