import Link from "next/link";
import { MoveUpRight, GraduationCap, Trophy } from "lucide-react";
import { PageTitle, SeoMetadata } from "@/components";
import { experiencePageData, site_metadata } from "@/constants";
import { RichText } from "@/lib/rich-text";

const Experience = () => {
  const { intro, roles, open_source, education } = experiencePageData;

  return (
    <section className="sm:max-w-3xl w-full">
      <SeoMetadata title={site_metadata.experience.title} desc={site_metadata.experience.desc} />
      <div className="skill_page_gradient"></div>

      <PageTitle title="Experience" effect="purple" />
      <p className="info">{intro}</p>

      <ol className="mt-10 relative border-l border-gray-700/20 dark:border-offwhite/30">
        {roles.map(role => (
          <li key={role.id} className="mb-12 ml-6">
            <span className="absolute -left-[7px] mt-2 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 dark:from-teal-300 dark:to-sky-400"></span>
            <div className="md:flex md:justify-between md:items-baseline gap-4">
              <h2 className="text-xl font-ranade-bold text-black dark:text-white">{role.title}</h2>
              <span className="text-sm text-gray-500 dark:text-offwhite/70 whitespace-nowrap">{role.period}</span>
            </div>
            <p className="font-medium text-purple-700 dark:text-teal-300">
              {role.company} <span className="font-light text-gray-500 dark:text-offwhite/70">· {role.location}</span>
            </p>
            {role.context && <p className="mt-1 text-sm italic text-gray-600 dark:text-offwhite/80">{role.context}</p>}

            <ul className="mt-4 space-y-2 list-disc ml-4 marker:text-purple-500 dark:marker:text-teal-400">
              {role.highlights.map(h => (
                <li key={h} className="text-[15px] leading-7">
                  <RichText text={h} />
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {role.tech.map(t => (
                <span key={t} className="tech_chip">{t}</span>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className="my-10">
        <h2 className="sub_heading flex items-center gap-2"><Trophy size={20} /> Open source & achievements</h2>
        <ul className="info space-y-2">
          {open_source.map(o => (
            <li key={o}><RichText text={o} /></li>
          ))}
        </ul>
      </div>

      <div className="my-10">
        <h2 className="sub_heading flex items-center gap-2"><GraduationCap size={22} /> Education</h2>
        <div className="info">
          <p className="font-semibold text-black dark:text-white">{education.degree}</p>
          <p>{education.school} · {education.period} · {education.score}</p>
        </div>
      </div>

      <Link className="inline-block" href="/projects">
        <span className="btn_link">
          Production projects
          <MoveUpRight size={18} />
        </span>
      </Link>
    </section>
  );
};

export default Experience;
