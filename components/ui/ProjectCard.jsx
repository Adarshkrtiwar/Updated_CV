import Link from "next/link";
import { Github, ExternalLink, Info, Star } from "lucide-react";
import { ProjectModal } from "@/components";
import { useState } from "react";

export const ProjectCard = ({ project }) => {
  const [openModal, setOpenModal] = useState(false);
  const toggleModal = () => setOpenModal(curr => !curr);

  return (
    <li className="group project_card flex flex-col">
      <div onClick={toggleModal} className="cursor-pointer flex-1">
        <div className="relative h-28 overflow-hidden rounded-t-2xl bg-gradient-to-br from-fuchsia-500/80 via-purple-600/80 to-blue-600/80 dark:from-teal-500/60 dark:via-sky-600/60 dark:to-indigo-700/60 p-4 flex flex-col justify-end">
          <span className="absolute top-3 left-4 text-[11px] uppercase tracking-wider font-semibold text-white/90 bg-black/20 px-2 py-[2px] rounded">
            {project.category}
          </span>
          {project.featured && (
            <span className="absolute top-3 right-4 text-white/90 flex items-center gap-1 text-xs">
              <Star size={14} fill="currentColor" /> Featured
            </span>
          )}
          <h3 className="text-2xl font-ranade-bold text-white transition duration-500 group-hover:translate-x-1">{project.name}</h3>
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-500 dark:text-offwhite/70">{project.period}</p>
          <p className="mt-2 text-[15px] leading-6">{project.desc}</p>
          <div className="mt-3 flex gap-2 flex-wrap">
            {project.tech.map(t => (
              <span key={t} className="tech_chip">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <ul className="pb-4 px-4 flex gap-4 justify-end items-center">
        {project.links?.github && (
          <li>
            <Link target="_blank" href={project.links.github} aria-label="GitHub">
              <Github size={22} className="transition duration-300 hover:scale-125" />
            </Link>
          </li>
        )}
        {project.links?.live && (
          <li>
            <Link target="_blank" href={project.links.live} aria-label="Live site">
              <ExternalLink size={23} className="transition duration-300 hover:scale-125" />
            </Link>
          </li>
        )}
        <li>
          <button onClick={toggleModal} type="button" aria-label="Details">
            <Info size={23} className="transition duration-300 hover:scale-125" />
          </button>
        </li>
      </ul>

      {openModal && <ProjectModal project={project} toggleModal={toggleModal} />}
    </li>
  );
};
