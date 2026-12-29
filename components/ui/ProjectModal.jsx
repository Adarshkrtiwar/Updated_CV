import { X, ExternalLink } from "lucide-react";
import Link from "next/link";

export const ProjectModal = ({ toggleModal, project }) => {
  const { details } = project;
  return (
    <div className="project_modal_container" onClick={toggleModal}>
      <div className="project_modal w-full" onClick={e => e.stopPropagation()}>
        <button onClick={toggleModal} className="absolute right-4 top-3 bg-light_3 text-dark_2 rounded p-1" aria-label="Close">
          <X size={20} />
        </button>

        <p className="text-xs uppercase tracking-wider text-purple-700 dark:text-teal-300">{project.category}</p>
        <h3 className="text-2xl font-ranade-bold text-black dark:text-white">{project.name}</h3>
        <p className="text-sm text-gray-500 dark:text-offwhite/70">{project.period}</p>

        <div className="mt-4">
          <h4 className="sub_heading text-base">🎯 Problem</h4>
          <p className="info text-sm">{details.problem}</p>
        </div>
        <div className="mt-4">
          <h4 className="sub_heading text-base">🛠️ What I built</h4>
          <p className="info text-sm">{details.solution}</p>
        </div>
        <div className="mt-4">
          <h4 className="sub_heading text-base">📈 Highlights</h4>
          <ul className="list-disc ml-5 space-y-1">
            {details.features.map(f => (
              <li key={f} className="text-sm leading-6">{f}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map(t => (
            <span key={t} className="tech_chip">{t}</span>
          ))}
        </div>

        {project.links?.live && (
          <Link target="_blank" href={project.links.live} className="mt-5 inline-block">
            <span className="btn_link"><ExternalLink size={16} /> Visit live</span>
          </Link>
        )}
      </div>
    </div>
  );
};
