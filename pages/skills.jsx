import Image from "next/image";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import { PageTitle, SeoMetadata } from "@/components";
import { skillPageData, site_metadata } from "@/constants";
const { Proficient, categories, intro, exploring } = skillPageData;

const Skills = () => {
  return (
    <section className="sm:max-w-3xl w-full">
      <SeoMetadata title={site_metadata.skill.title} desc={site_metadata.skill.desc} />
      <div className="skill_page_gradient"></div>

      <PageTitle title="Technical skills" effect="purple" />
      <p className="info">{intro}</p>

      <div className="mt-10 grid md:grid-cols-2 gap-4">
        {categories.map(cat => (
          <div
            key={cat.title}
            className={`rounded-2xl border p-4 ${
              cat.highlight
                ? "md:col-span-2 border-purple-500/40 bg-purple-500/5 dark:border-teal-400/40 dark:bg-teal-400/5"
                : "border-gray-700/15 bg-white/50 dark:bg-white/5 dark:border-offwhite/20"
            }`}
          >
            <h2 className="font-ranade-bold text-lg text-black dark:text-white flex items-center gap-2">
              <span>{cat.icon}</span>
              {cat.title}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cat.items.map(item => (
                <li key={item} className="tech_chip">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-dashed border-gray-700/25 p-4 dark:border-offwhite/25">
        <h2 className="font-ranade-bold text-black dark:text-white">🔭 Currently exploring</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {exploring.map(item => (
            <li key={item} className="text-xs rounded-full px-2.5 py-1 border border-gray-700/20 dark:border-offwhite/25">{item}</li>
          ))}
        </ul>
      </div>

      <div className="my-12">
        <h2 className="sub_heading text-center">Everyday stack ⚡</h2>
        <ul className="mt-4 grid grid-cols-6 gap-y-4">
          {Proficient.map(skill => (
            <li key={skill.id} className="group flex flex-col justify-center items-center">
              <Image
                className={`${["Next.js", "Expressjs"].includes(skill.name) ? "dark:bg-light_2 dark:rounded-full" : ""} transition duration-500 hover:scale-125`}
                src={`/images/${skill.icon}`}
                width={40}
                height={40}
                alt={skill.name}
              />
              <span className="text_tiny font-light opacity-0 group-hover:opacity-100">{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link className="inline-block" href="/projects">
        <span className="btn_link">
          My projects
          <MoveUpRight size={18} />
        </span>
      </Link>
    </section>
  );
};

export default Skills;
