import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Ask } from "@/components/ask";
import { CheatDemo } from "@/components/cheat-demo";
import { Icon } from "@/components/icon";
import { Letter } from "@/components/letter";
import { NoteDemo } from "@/components/note-demo";
import { Island } from "@/components/phone";
import { Zoom } from "@/components/zoom";
import portrait from "@/images/akhmar.png";
import networkPlusBadge from "@/images/comptia-network-plus.png";
import counsellorDashboard from "@/images/counsellink-dashboard.png";
import ecssBadge from "@/images/eccouncil-ecss.png";
import smile from "@/images/memoji-smile.png";
import menuLokalCustomer from "@/images/menulokal-customer.png";
import menuLokalKitchen from "@/images/menulokal-kitchen.png";
import tabungHome from "@/images/tabung-home.png";
import { availability, certificates, education, jobs, links, skills } from "@/lib/profile";
import { getProjects, type Project } from "@/lib/projects";

// These four have a picture, a colour and a line of their own below. Any other tagged repo is added as text after them.
const FEATURED = ["menu-lokal", "counsellink", "tabung", "slot-senang"];

const badges = { ecss: ecssBadge, networkPlus: networkPlusBadge };

const experience = [
  { when: "Since 2026", title: jobs.arkoda.role, org: jobs.arkoda.org },
  { when: "2025", title: jobs.studentqr.role, org: jobs.studentqr.org },
  { when: "2024", title: jobs.myces.role, org: jobs.myces.org },
];

const studies = [
  { when: "2025 to 2029", title: education.uitm.title, org: education.uitm.org },
  { when: "2025", title: education.excelerate.title, org: education.excelerate.org },
  { when: "2022 to 2024", title: education.kpm.title, org: education.kpm.org },
];

const and = new Intl.ListFormat("en-GB");

const button = "key inline-flex min-h-11 items-center rounded-full px-5.5 font-medium";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <noscript>
        <style>
          {`html .answers-below{display:block}
          html .counter,html .answers-below button{display:none}
          html .answers-below button:has(img){display:block;pointer-events:none}`}
        </style>
      </noscript>
      <Ask
        intro={<Intro />}
        widgets={<Widgets />}
        sections={{
          work: <Work projects={projects} />,
          cheat: <CheatDemo />,
          security: <Security />,
          about: <About />,
          contact: <Contact />,
        }}
      />
    </>
  );
}

function Intro() {
  return (
    <div className="text-center">
      <h1 className="headline text-[clamp(40px,6.4vw,80px)]">
        Simple to use. <span className="inline-block">Hard to cheat.</span>
      </h1>
      <p className="mx-auto mt-3 max-w-[22em] text-xl leading-snug text-balance text-muted md:max-w-none md:text-2xl">
        I’m Akhmar, a full-stack developer certified in security and networking.
      </p>
    </div>
  );
}

// Like widgets on a Home Screen: a small piece of the real thing, with its name underneath.
function Widgets() {
  return (
    <nav aria-label="Start here" className="mx-auto w-full max-w-[400px] md:max-w-[800px]">
      <ul className="grid grid-cols-3 gap-x-3.5 gap-y-3 md:grid-cols-5 md:gap-x-5">
        <Widget href="#work" name="Work" className="bg-linear-to-b from-[#c9f1e6] to-[#8fdcc6]" wide>
          <span className="absolute top-[16%] right-[8%] md:top-[24%] left-[8%] flex justify-center gap-[8%]">
            {/* One phone where the widget is square, two where it is wide. */}
            {[
              { src: menuLokalCustomer, size: "max-w-20 md:hidden" },
              { src: tabungHome, size: "max-w-20 md:w-[62%] md:max-w-none" },
            ].map(({ src, size }) => (
              <span
                key={src.src}
                className={`block w-[46%] overflow-hidden rounded-[13px] border-3 border-[#0b0b0c] bg-white md:rounded-[18px] md:border-4 ${size}`}
              >
                <Image src={src} alt="" sizes="80px" className="h-auto w-full" />
              </span>
            ))}
          </span>
        </Widget>
        <Widget
          href="#cheat"
          name="Try to Cheat"
          className="flex-col bg-linear-to-b from-[#ffe48f] to-[#ffc933] text-night tabular-nums"
        >
          <s className="text-[15px] leading-tight opacity-75 md:text-lg">RM16.50</s>
          <span className="text-2xl leading-tight font-semibold tracking-[-0.03em] md:text-[1.75rem] lg:text-[2rem]">
            RM1.00
          </span>
        </Widget>
        <Widget href="#security" name="Security" className="bg-linear-to-b from-[#2c7466] to-[#103a34] text-white">
          <Icon name="lock" className="size-12 md:size-16" />
        </Widget>
        <Widget href="#about" name="About" className="bg-linear-to-b from-[#dbeaff] to-[#a9ccff]">
          <Image src={smile} alt="" sizes="130px" className="h-auto w-[82%]" />
        </Widget>
        <Widget href="#contact" name="Contact" className="flex-col gap-1.5 bg-tile">
          <span className="mr-auto ml-[12%] rounded-2xl rounded-bl-[5px] bg-fill px-3 py-1 text-[15px] md:text-[1.0625rem]">
            Hi
          </span>
          <span className="mr-[12%] ml-auto rounded-2xl rounded-br-[5px] bg-blue px-3 py-1 text-[15px] text-white md:text-[1.0625rem]">
            Hello!
          </span>
        </Widget>
      </ul>
    </nav>
  );
}

function Widget({
  href,
  name,
  className,
  wide,
  children,
}: {
  href: string;
  name: string;
  className: string;
  // Twice as wide on a phone, so five widgets fill two rows.
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <li className={wide ? "max-md:col-span-2" : ""}>
      <a href={href} className="group block text-center text-sm font-medium outline-offset-4">
        <span
          aria-hidden="true"
          className={`key relative flex h-26 items-center justify-center overflow-hidden rounded-[24px] group-active:scale-96 md:aspect-square md:h-auto md:rounded-tile ${className}`}
        >
          {children}
        </span>
        <span className="mt-1.5 block md:mt-2">{name}</span>
      </a>
    </li>
  );
}

const tile = "relative flex flex-col items-center overflow-clip rounded-tile px-6 pt-11 text-center md:pt-14";

function Work({ projects }: { projects: Project[] }) {
  const find = (id: string) => projects.find((project) => project.id === id);
  const menuLokal = find("menu-lokal");
  const counselLink = find("counsellink");
  const tabung = find("tabung");
  const slotSenang = find("slot-senang");
  const others = projects.filter((project) => !FEATURED.includes(project.id));

  if (projects.length === 0) {
    return (
      <p className="text-center text-xl">Nothing to show right now. Email me, and I’ll tell you what I’m building.</p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {menuLokal && (
        <article
          className={`${tile} bg-linear-to-b from-[#ffe9a8] to-[#ffd152] text-night [--ring:var(--color-night)] md:col-span-2`}
        >
          <Pitch project={menuLokal} line="Orders go from the table straight to the kitchen.">
            <a href="#cheat" className={`${button} bg-night text-white`}>
              Try to Cheat It
            </a>
          </Pitch>
          <div className="relative w-full max-w-[820px] self-center">
            <Shot
              kind="screen"
              src={menuLokalKitchen}
              alt="MenuLokal's kitchen screen: six orders, each with its table, dishes and status"
              sizes="(max-width: 767px) 130vw, 820px"
              className="ml-[14%] w-[110%] md:ml-0 md:w-[92%]"
              frame="rounded-t-[14px] border-[6px] border-b-0 border-[#0b0b0c] md:rounded-t-[22px] md:border-[10px] md:border-b-0"
              badge="top-6 right-[24%] md:right-6"
            />
            <Shot
              kind="phone"
              src={menuLokalCustomer}
              alt="MenuLokal on a customer's phone: the menu for table 7, with two items chosen"
              sizes="210px"
              className="!absolute bottom-0 left-0 w-[32%] md:right-0 md:left-auto md:w-[24%]"
              frame="rounded-t-[18px] border-[4px] border-b-0 border-[#0b0b0c] shadow-[0_0_40px_rgb(0_0_0/0.25)] md:rounded-t-[30px] md:border-[7px] md:border-b-0"
              grow="-mb-[62%] md:-mb-[45%]"
              badge="hidden"
              island="strip"
            />
          </div>
        </article>
      )}
      {counselLink && (
        <article className={`${tile} bg-linear-to-b from-[#1d5a51] to-[#103a34] text-white [--ring:white]`}>
          <Pitch project={counselLink} line="College counselling, with notes only your counsellor can open.">
            <a href="#security" className={`${button} bg-white text-night`}>
              Try to Read a Note
            </a>
          </Pitch>
          <Shot
            kind="screen"
            src={counsellorDashboard}
            alt="CounselLink dashboard: sessions this week, students who need a follow-up, and a chart of the last 12 weeks. The college and students are made up."
            sizes="(max-width: 767px) 140vw, 680px"
            grow="!w-[140%] max-w-none -ml-[6%]"
            className="mt-auto h-72 w-full self-center md:h-88"
            frame="h-full rounded-t-[14px] border-[6px] border-b-0 border-[#0b0b0c]"
          />
        </article>
      )}
      {tabung && (
        <article
          className={`${tile} bg-linear-to-b from-[#d3f5ec] to-[#93dfc9] text-night [--ring:var(--color-night)]`}
        >
          <Pitch project={tabung} line="Split one bank account into a pot for every goal.">
            {tabung.source && (
              <a href={tabung.source} className={`${button} bg-night text-white`}>
                See the Code
              </a>
            )}
          </Pitch>
          <Shot
            kind="phone"
            src={tabungHome}
            alt="Tabung on an iPhone, showing one savings account split into a car pot and a house pot"
            sizes="250px"
            className="mt-auto h-72 w-60 md:h-88 md:w-64"
            island="over"
            frame="h-full rounded-t-[40px] border-[8px] border-b-0 border-[#0b0b0c]"
          />
        </article>
      )}
      {slotSenang && (
        <article className={`${tile} bg-tile pb-11 md:col-span-2 md:pb-14`}>
          <Pitch project={slotSenang} line="Bookings that work around Friday prayers." />
          <ul
            aria-label="Example of a Friday"
            className="mt-9 grid w-full max-w-[680px] grid-cols-2 gap-2.5 font-medium tabular-nums md:grid-cols-[1fr_1fr_2fr_1fr_1fr]"
          >
            <li className="rounded-item bg-fill py-3.5">11:00</li>
            <li className="rounded-item bg-fill py-3.5">12:00</li>
            <li className="rounded-item bg-[#1d5a51] py-3.5 text-white max-md:col-span-2">Friday prayers</li>
            <li className="rounded-item bg-fill py-3.5">3:00</li>
            <li className="rounded-item bg-fill py-3.5">4:00</li>
          </ul>
        </article>
      )}
      {others.map((project) => (
        <article key={project.id} className={`${tile} bg-tile pb-11 md:pb-14`}>
          <Pitch project={project} line={project.summary} />
        </article>
      ))}
    </div>
  );
}

function Pitch({ project, line, children }: { project: Project; line: string; children?: ReactNode }) {
  return (
    <>
      <h2 className="headline text-[2.5rem] md:text-[3.5rem]">{project.title}</h2>
      <p className="mt-2 max-w-[20em] text-xl leading-snug text-balance md:text-2xl md:leading-snug">{line}</p>
      <p className="mt-2.5 text-sm text-balance opacity-80">
        {project.status}
        {project.status && project.stack.length > 0 && ". "}
        {project.stack.length > 0 && `Built with ${and.format(project.stack)}.`}
      </p>
      {(children || project.homepage) && (
        <div className="mt-5 mb-10 flex flex-wrap justify-center gap-3 md:mb-12">
          {children}
          {project.homepage && (
            <a className={`${button} bg-blue text-white`} href={project.homepage}>
              Visit {project.title}
            </a>
          )}
        </div>
      )}
    </>
  );
}

function Shot({
  kind,
  src,
  alt,
  sizes,
  frame,
  className = "w-full",
  grow = "",
  badge,
  island,
}: {
  kind: "phone" | "screen";
  src: StaticImageData;
  alt: string;
  sizes: string;
  frame: string;
  className?: string;
  grow?: string;
  badge?: string;
  // The phone's camera: over the picture's own status bar, or on a strip above a picture without one.
  island?: "over" | "strip";
}) {
  return (
    <Zoom kind={kind} src={src} alt={alt} className={className} frame={frame} badge={badge}>
      {island === "strip" && (
        <span className="relative block bg-white pt-[13%]">
          <Island className="top-[28%] aspect-[126/37] w-[30%]" />
        </span>
      )}
      {island === "over" && <Island className="top-[15px] aspect-[126/37] w-[30%]" />}
      <Image src={src} alt="" sizes={sizes} className={`h-auto w-full ${grow}`} />
    </Zoom>
  );
}

function Security() {
  return (
    <div className="space-y-4 md:space-y-5">
      <section className={`${tile} bg-tile pb-11 md:pb-14`}>
        <h2 className="headline text-4xl md:text-5xl">My certificates</h2>
        <ul className="mt-9 grid w-full max-w-[720px] gap-10 md:grid-cols-2">
          {certificates.map(({ id, title, when }) => (
            <li key={id} className="flex flex-col items-center">
              <Image src={badges[id]} alt="" sizes="144px" className="size-32 rounded-item bg-white md:size-36" />
              <h3 className="mt-5 max-w-[15em] text-xl leading-snug font-semibold text-balance">{title}</h3>
              <p className="mt-1 text-muted">{when}</p>
            </li>
          ))}
        </ul>
      </section>
      <NoteDemo />
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <Point
          title="One slot. One booking."
          text="If two people book the same slot, CounselLink’s database accepts only one. A test sends both at once to make sure."
        >
          <span className="rounded-full bg-[#d8f3df] px-4 py-2.5 text-[#14692c]">Booked</span>
          <span className="rounded-full bg-fill px-4 py-2.5">Refused</span>
        </Point>
        <Point
          title="Each restaurant sees only its own."
          text="In MenuLokal, orders, menus and staff stay separate. My tests sign in as one restaurant, try to change another’s data, and check that it’s refused."
        >
          <span className="rounded-item bg-fill px-4 py-2.5 max-sm:px-3">Restaurant A</span>
          <Icon name="lock" className="size-7" />
          <span className="rounded-item bg-fill px-4 py-2.5 max-sm:px-3">Restaurant B</span>
        </Point>
      </div>
    </div>
  );
}

function Point({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className={`${tile} bg-tile pb-10`}>
      <div
        aria-hidden="true"
        className="flex flex-wrap items-center justify-center gap-2.5 font-medium max-sm:text-[15px]"
      >
        {children}
      </div>
      <h2 className="headline mt-7 text-3xl md:text-4xl">{title}</h2>
      <p className="mt-3 max-w-[26em] text-balance text-muted">{text}</p>
    </section>
  );
}

function About() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {/* The photo has a white background. Multiply tints it, so this tile stays light in both themes. */}
      <div className="flex flex-col items-center justify-between gap-6 overflow-clip rounded-tile bg-linear-to-b from-[#dbeaff] to-[#a9ccff] px-7 pt-7 text-night md:px-10 md:pt-10">
        <h2 className="headline self-start text-3xl md:text-4xl">Based in Johor, Malaysia</h2>
        <Image
          src={portrait}
          alt="Akhmar Rashid in a dark suit and tie"
          sizes="300px"
          className="h-auto w-full max-w-75 mix-blend-multiply"
        />
      </div>
      <section className="rounded-tile bg-tile p-7 md:p-10">
        <h2 className="headline text-3xl md:text-4xl">What I build with</h2>
        <dl className="mt-6 space-y-4">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="font-semibold">{group}</dt>
              <dd className="text-muted">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <History title="Experience" items={experience} />
      <History title="Education" items={studies} />
    </div>
  );
}

function History({ title, items }: { title: string; items: { when: string; title: string; org: string }[] }) {
  return (
    <section className="rounded-tile bg-tile p-7 md:p-10">
      <h2 className="headline text-3xl md:text-4xl">{title}</h2>
      <ul className="mt-5 divide-y divide-line">
        {items.map(({ when, title, org }) => (
          <li key={title} className="py-4 last:pb-0">
            <h3 className="leading-snug font-semibold">{title}</h3>
            <p className="mt-1 text-muted">{org}</p>
            <p className="text-muted">{when}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <div>
      <Letter email={links.email} />
      <p className="mx-auto mt-10 max-w-[26em] text-center text-xl leading-snug text-balance">{availability}</p>
      <p className="mx-auto mt-3 max-w-[30em] text-center text-balance text-muted">
        Need a website or ordering system for your business? Visit{" "}
        <a className="text-link hover:underline" href={links.arkoda}>
          Arkoda
        </a>
        , my software company.
      </p>
      <p className="mt-6 flex flex-wrap justify-center gap-3">
        <a className={`${button} bg-fill`} href={links.linkedin}>
          LinkedIn
        </a>
        <a className={`${button} bg-fill`} href={links.github}>
          GitHub
        </a>
        <a className={`${button} bg-fill`} href="/resume.pdf">
          Resume
        </a>
      </p>
    </div>
  );
}
