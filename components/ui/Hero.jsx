import { Linkedin, Github, Mail, Download, ChevronsRight, MousePointerClick, Briefcase, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSpring, animated } from "react-spring";
import { homePageData } from "@/constants";

const SocialIcon = ({ name }) =>
  name === "linkedin" ? <Linkedin /> : name === "email" ? <Mail /> : <Github />;

export const Hero = () => {
  const heroAnimation = useSpring({
    opacity: 1,
    transform: "translateX(0)",
    from: { opacity: 0, transform: "translateX(-70%)" }
  });

  return (
    <section className="relative min-h-screen md:flex md:flex-col md:justify-center sm:max-w-3xl">
      <div className="gradient_effect"></div>

      <animated.div style={heroAnimation}>
        <div className="md:flex md:gap-6 md:flex-row-reverse md:justify-between md:items-center">
          <div className="w-32 md:w-56 shrink-0">
            <Image
              className="rounded-2xl"
              src={homePageData.photo.url}
              width={300}
              height={300}
              alt={homePageData.photo.alt}
              priority
            />
          </div>

          <div className="md:flex-1">
            <span className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Open to Forward Deployed Engineer & AI Engineer roles
            </span>
            <p className="mt-4 text-sm font-medium tracking-wide uppercase text-purple-700 dark:text-teal-300">
              {homePageData.role}
            </p>
            <h1 className="mt-2 text-black text-3xl leading-tight font-ranade-bold dark:text-white">
              {homePageData.tagline}
            </h1>
            <p className="my-5 leading-7 font-light">
              I'm <span className="font-bold">Adarsh Kr Tiwari</span>. {homePageData.intro}
            </p>
          </div>
        </div>

        {/* Metrics */}
        <ul className="my-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {homePageData.metrics.map(m => (
            <li key={m.label} className="rounded-xl border border-gray-700/15 bg-white/60 p-3 text-center dark:bg-white/5 dark:border-offwhite/20">
              <p className="text-2xl font-ranade-bold gradient_text mx-auto">{m.value}</p>
              <p className="text-xs text-gray-600 dark:text-offwhite/80">{m.label}</p>
            </li>
          ))}
        </ul>

        {/* Status */}
        <div className="my-4 text-sm font-light">
          {homePageData.status.map(s => (
            <p key={s} className="my-2 flex gap-2">
              <ChevronsRight size={17} className="shrink-0 mt-[2px]" />
              <span>{s}</span>
            </p>
          ))}
        </div>

        {/* Socials & CTA */}
        <div className="mt-8 md:flex md:gap-4 md:items-center">
          <div className="flex items-center gap-4">
            {homePageData.socials.map(p => (
              <Link target="_blank" key={p.id} href={p.link} aria-label={p.name}>
                <span className="social_icon inline-block">
                  <SocialIcon name={p.name} />
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap mt-6 md:m-0">
            <Link href={homePageData.resumelink} target="_blank">
              <span className="resume_btn">
                <Download size={20} />
                Resume
              </span>
            </Link>
            <Link href="/experience">
              <span className="work_btn">
                <Briefcase size={16} />
                Experience
              </span>
            </Link>
            <Link href={homePageData.fixcars} target="_blank">
              <span className="work_btn">
                <ExternalLink size={16} />
                Live: FixCars.ai
              </span>
            </Link>
          </div>
        </div>

        {/* Why FDE */}
        <div className="mt-14">
          <h2 className="sub_heading">Why I'm built for Forward Deployed Engineering</h2>
          <ul className="mt-4 grid md:grid-cols-2 gap-4">
            {homePageData.fde_fit.map(f => (
              <li key={f.title} className="rounded-2xl border border-gray-700/15 p-4 bg-white/50 dark:bg-white/5 dark:border-offwhite/20">
                <h3 className="font-ranade-bold text-black dark:text-white flex items-center gap-2">
                  <span>{f.icon}</span>
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-6">{f.desc}</p>
              </li>
            ))}
          </ul>
          <Link className="mt-8 inline-block" href="/projects">
            <span className="btn_link">
              <MousePointerClick size={18} />
              See what I've shipped
            </span>
          </Link>
        </div>
      </animated.div>
    </section>
  );
};
