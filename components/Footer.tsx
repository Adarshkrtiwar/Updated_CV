import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-rule py-20 lg:mt-28 lg:py-28">
      <p>Looking for forward deployed and AI engineering roles. The fastest way to reach me is email.</p>
      <a
        className="link tap mt-6 font-mono text-[clamp(1.0625rem,5vw,2rem)] tracking-tight"
        href={`mailto:${site.email}`}
      >
        {site.email}
      </a>
      <p className="mt-6 flex flex-wrap gap-x-8">
        <a className="link tap" href={site.github}>GitHub</a>
        <a className="link tap" href={site.linkedin}>LinkedIn</a>
        <a className="link tap" href={site.whatsapp}>WhatsApp</a>
      </p>
    </footer>
  );
}
