import Link from "next/link";
import { Blocks, Star } from "lucide-react";
import { PageTitle, ProjectCard, SeoMetadata } from "@/components";
import { projectPageData, site_metadata } from "@/constants";

const Project = () => {
  const featured = projectPageData.projects.filter(p => p.featured);
  const more = projectPageData.projects.filter(p => !p.featured);

  return (
    <section className="sm:max-w-3xl w-full">
      <SeoMetadata title={site_metadata.project.title} desc={site_metadata.project.desc} />

      <PageTitle title="Shipped to production" effect="purple" />
      <p className="info my-4">{projectPageData.intro}</p>

      <h2 className="mt-10 sub_heading flex items-center gap-3">
        <Star className="text-purple-500 dark:text-teal-500" /> Featured work
      </h2>
      <ul className="mt-4 space-y-4 md:grid md:grid-cols-2 md:items-stretch md:space-y-0 md:gap-6">
        {featured.map(p => <ProjectCard key={p.id} project={p} />)}
      </ul>

      <h2 className="mt-12 sub_heading">More work</h2>
      <ul className="mt-4 space-y-4 md:grid md:grid-cols-2 md:items-stretch md:space-y-0 md:gap-6">
        {more.map(p => <ProjectCard key={p.id} project={p} />)}
      </ul>

      <Link className="mt-10 inline-block" href={projectPageData.more_projects} target="_blank">
        <span className="btn_link">
          <Blocks size={20} />
          More on GitHub
        </span>
      </Link>
    </section>
  );
};

export default Project;
