import { site } from "@/content/site";

export function Rail() {
  const facts = [
    ["Role", `${site.role}, ${site.company}`],
    ["Location", site.location],
    ["Looking for", site.seeking],
    ["Availability", site.availability],
  ];
  const links = [
    ["Email", `mailto:${site.email}`],
    ["GitHub", site.github],
    ["LinkedIn", site.linkedin],
  ];
  return (
    <aside aria-label="Details and contact" className="mt-24 border-t border-rule pt-8 lg:mt-0 lg:border-t-0 lg:pt-0">
      <div className="lg:sticky lg:top-16">
        <p className="font-serif text-[1.375rem] leading-tight tracking-[-0.012em]">{site.name}</p>
        <dl className="mt-6 space-y-4 text-[15px] leading-normal">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="meta">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-6 flex gap-x-6 border-t border-rule pt-4 text-[15px] lg:block">
          {links.map(([label, href]) => (
            <li key={label}>
              <a className="link inline-block py-1" href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
