import Image from "next/image";
import { site } from "@/content/site";
import photo from "@/public/adarsh.jpg";

export function Rail() {
  const facts: [string, string | string[]][] = [
    ["Role", `${site.role}, ${site.company}`],
    ["Location", site.location],
    ["Work authorisation", site.authorisation],
    ["Looking for", site.seeking],
  ];
  const links = [
    ["Email", `mailto:${site.email}`],
    ["GitHub", site.github],
    ["LinkedIn", site.linkedin],
    ["WhatsApp", site.whatsapp],
  ];
  return (
    <aside aria-label="Details and contact" className="mt-14 border-t border-rule pt-8 lg:mt-0 lg:border-t-0 lg:pt-0">
      <Image src={photo} alt={site.name} width={56} height={56} className="mb-4 size-14 rounded-full object-cover" />
      <p className="font-serif text-[1.375rem] leading-tight tracking-[-0.012em]">{site.name}</p>
      <dl className="mt-6 space-y-4 text-[15px] leading-normal">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="meta">{k}</dt>
            {[v].flat().map(line => <dd key={line}>{line}</dd>)}
          </div>
        ))}
      </dl>
      <ul className="mt-6 flex flex-wrap gap-x-5 border-t border-rule pt-2 text-[15px] lg:block lg:pt-4">
        {links.map(([label, href]) => (
          <li key={label}>
            <a className="link tap max-lg:min-w-11 lg:py-1" href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
