import Image from "next/image";
import Link from "next/link";
import { MoveUpRight, MapPin } from "lucide-react";
import { PageTitle, SeoMetadata } from "@/components";
import { aboutPageData, site_metadata } from "@/constants";

const About = () => {
  return (
    <section className="sm:max-w-3xl">
      <SeoMetadata title={site_metadata.about.title} desc={site_metadata.about.desc} />

      <PageTitle title="About me" effect="purple" />

      <div className="info">
        <Image className="rounded-xl mb-4" src="/images/og-image.jpeg" width={100} height={100} alt="Adarsh Kr Tiwari" />
        <p>{aboutPageData.summary}</p>
        <p className="mt-4 text-sm flex items-start gap-2 text-gray-600 dark:text-offwhite/80">
          <MapPin size={16} className="shrink-0 mt-1" /> {aboutPageData.location}
        </p>
      </div>

      <div className="my-10">
        <h2 className="sub_heading">🛠️ What I'm doing now</h2>
        <p className="info">{aboutPageData.now}</p>
      </div>

      <div className="my-10">
        <h2 className="sub_heading">🤝 How I work with customers</h2>
        <ul className="info space-y-3 list-disc ml-4">
          {aboutPageData.how_i_work.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="my-10">
        <h2 className="sub_heading">🚀 My path</h2>
        <p className="info">{aboutPageData.background}</p>
      </div>

      <div className="my-10">
        <h2 className="sub_heading">🏆 Beyond work</h2>
        <p className="info">{aboutPageData.beyond}</p>
      </div>

      <Link className="inline-block" href="/experience">
        <span className="btn_link">
          My experience
          <MoveUpRight size={18} />
        </span>
      </Link>
    </section>
  );
};

export default About;
