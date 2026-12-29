import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { site } from "@/content/site";

// Checked at build time, so the page has no broken image until the file is added.
const hasPhoto = existsSync(join(process.cwd(), "public", "adarsh.jpg"));

export function Rail() {
  const facts = [
    ["Role", `${site.role}, ${site.company}`],
    ["Location", site.location],
    ["Looking for", site.seeking],
  ];
  const links = [
    ["Email", `mailto:${site.email}`],
    ["WhatsApp", site.whatsapp],
    ["GitHub", site.github],
    ["LinkedIn", site.linkedin],
  ];
  return (
    <aside aria-label="Details and contact" className="mt-14 border-t border-rule pt-8 lg:mt-0 lg:border-t-0 lg:pt-0">
      {hasPhoto && (
        <Image src="/adarsh.jpg" alt={site.name} width={56} height={56} className="mb-4 size-14 rounded-full object-cover" />
      )}
      <p className="font-serif text-[1.375rem] leading-tight tracking-[-0.012em]">{site.name}</p>
      <dl className="mt-6 space-y-4 text-[15px] leading-normal">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="meta">{k}</dt>
            <dd>{v}</dd>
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
