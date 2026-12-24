import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import { availability, certificates, education, jobs, languages, links, resumeProjects, skills } from "@/lib/profile";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek" });

export const metadata: Metadata = { title: "Akhmar Rashid, resume" };

// One A4 page. The text is in Arial because resume scanners split some words in the web font.
// public/resume.pdf is this page printed to PDF, so run that again after a change here.
export default function Resume() {
  const contacts = [
    { text: links.email, href: `mailto:${links.email}` },
    { text: "akhmarrashid.vercel.app", href: links.site },
    { text: "linkedin.com/in/akhmarrashid-dev", href: links.linkedin },
    { text: "github.com/akhmarrashid", href: links.github },
  ];

  return (
    <main
      className={`${anek.variable} mx-auto min-h-screen max-w-[210mm] bg-white px-[15mm] py-[12mm] [font-family:Arial,Helvetica,sans-serif] text-[12px] leading-[1.42] tracking-normal text-navy scheme-light [--ring:var(--color-navy)] print:min-h-0 print:p-0`}
    >
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-[3px] border-navy pb-3">
        <div>
          <h1 className="sign text-[46px]">Akhmar Rashid</h1>
          <p className="mt-1.5 text-[15px] font-bold">Full-stack developer, certified in security and networking</p>
        </div>
        <ul className="text-right max-sm:text-left">
          {contacts.map(({ text, href }) => (
            <li key={href}>
              <a className="underline-offset-2 hover:underline" href={href}>
                {text}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <p className="mt-3 text-[12.5px]">
        Information Systems Engineering student at UiTM Jasin, based in Johor. I build web and iOS apps, and I write
        tests that try to break their access rules. <strong>{availability}</strong>
      </p>

      <Part title="Skills">
        <dl className="grid grid-cols-[130px_1fr] gap-y-0.5">
          {skills.map(({ group, items }) => (
            <div key={group} className="contents">
              <dt className="font-bold">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title="Experience">
        {[jobs.studentqr, jobs.myces, jobs.arkoda].map((job) => (
          <Item key={job.org} title={`${job.role}, ${job.org}`} when={job.when}>
            {job.detail}
          </Item>
        ))}
      </Part>

      <Part title="Projects">
        <p className="text-[#4a5374]">The first four are my own and still in development.</p>
        {resumeProjects.map((project) => (
          <Item key={project.title} title={project.title} when={project.stack}>
            {project.detail}
            {project.code && (
              <>
                {" "}
                Code:{" "}
                <a className="underline-offset-2 hover:underline" href={project.code}>
                  {project.code.replace("https://", "")}
                </a>
              </>
            )}
          </Item>
        ))}
      </Part>

      <Part title="Education">
        {[education.uitm, education.kpm].map((study) => (
          <Item key={study.org} title={`${study.title}, ${study.org}`} when={study.when}>
            {study.detail}
          </Item>
        ))}
      </Part>

      <div className="grid grid-cols-[1.35fr_1fr] gap-x-8">
        <Part title="Certificates">
          {certificates.map(({ title, when }) => (
            <p key={title}>
              <strong>{title}</strong>, {when}
            </p>
          ))}
          <p>
            <strong>{education.excelerate.title}</strong>, {education.excelerate.org}, {education.excelerate.when}.{" "}
            {education.excelerate.detail}
          </p>
        </Part>
        <Part title="Languages">
          <p>{languages}</p>
        </Part>
      </div>
    </main>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-3.5">
      <h2 className="sign text-[19px]">{title}</h2>
      <div className="mt-1.5 space-y-1.5">{children}</div>
    </section>
  );
}

function Item({ title, when, children }: { title: string; when: string; children: React.ReactNode }) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-wrap justify-between gap-x-6">
        <h3 className="font-bold">{title}</h3>
        <p className="text-[#4a5374]">{when}</p>
      </div>
      <p>{children}</p>
    </div>
  );
}
