import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, MailCheck, CalendarClock } from "lucide-react";
import { PageTitle, ContactForm, SeoMetadata } from "@/components";
import { contactPageData, site_metadata } from "@/constants";

const Contact = () => {
  return (
    <section className="sm:max-w-3xl w-full">
      <SeoMetadata title={site_metadata.contact.title} desc={site_metadata.contact.desc} />

      <PageTitle title="Get in touch" effect="purple" />
      <p className="info">{contactPageData.intro}</p>

      <div className="my-10 md:flex md:gap-4 md:justify-between md:items-end">
        <ContactForm contactPageData={contactPageData} />
        <div className="mt-10 md:m-0 md:flex md:flex-col md:justify-between">
          <Image className="w-full dark:hidden" src="/images/get-in-touch.svg" width={800} height={400} alt="Get in touch" />
          <Image className="w-full hidden dark:block" src="/images/get-in-touch-dark.svg" width={800} height={400} alt="Get in touch" />
          <div className="my-4 space-y-2">
            <h2 className="sub_heading">Other ways to reach me</h2>
            <p className="flex items-center gap-2 flex-wrap">
              <MailCheck size={18} /> Email:
              <Link className="alternative_contact" href={`mailto:${contactPageData.alternative.email}`}>
                {contactPageData.alternative.email}
              </Link>
            </p>
            <p className="flex items-start gap-2 text-sm">
              <CalendarClock size={18} className="shrink-0" /> {contactPageData.availability}
            </p>
          </div>
        </div>
      </div>

      <div className="my-10">
        <h2 className="sub_heading">Find me on</h2>
        <ul className="flex gap-2">
          {contactPageData.socials.map(p => (
            <li key={p.id} className="social_icon">
              <Link target="_blank" href={p.link} aria-label={p.name}>
                {p.name === "Linkedin" ? <Linkedin /> : <Github />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
