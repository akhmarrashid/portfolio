import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { AppIcon } from "@/components/app-icon";
import { Ask } from "@/components/ask";
import { BrandIcon } from "@/components/brand-icon";
import { CheatDemo } from "@/components/cheat-demo";
import { Icon } from "@/components/icon";
import { Letter } from "@/components/letter";
import { NoteDemo } from "@/components/note-demo";
import { Island } from "@/components/phone";
import { Play } from "@/components/play";
import { Zoom } from "@/components/zoom";
import portrait from "@/images/akhmar.png";
import networkPlusBadge from "@/images/comptia-network-plus.png";
import counsellorDashboard from "@/images/counsellink-dashboard.png";
import ecssBadge from "@/images/eccouncil-ecss.png";
import menuLokalCustomer from "@/images/menulokal-customer.png";
import menuLokalKitchen from "@/images/menulokal-kitchen.png";
import tabungHome from "@/images/tabung-home.png";
import { mainAnswers } from "@/lib/answers";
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
    <div className="w-full text-center">
      {/* Each half arrives from where it says it is. */}
      <h1 className="headline home-title">
        <span className="from-top inline-block">Simple on top.</span>{" "}
        <span className="from-below inline-block">
          <span className="inline-block">Secure underneath.</span>
        </span>
      </h1>
      <p className="arrive home-line mx-auto text-balance text-muted">
        I’m Akhmar. I build web and iPhone apps.
      </p>
    </div>
  );
}

// Like a Home Screen: five icons from one set, with their names underneath.
function Widgets() {
  return (
    <nav aria-label="Start here" className="mx-auto w-full">
      <ul className="apps grid grid-cols-5">
        {mainAnswers.map(({ id, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="app block rounded-2xl text-center text-xs leading-tight font-medium outline-offset-6 md:text-sm"
            >
              <AppIcon id={id} />
              <span className="block">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const tile = "rise relative flex flex-col items-center overflow-clip rounded-tile px-6 pt-11 text-center md:pt-14";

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
              Try Paying RM1
            </a>
          </Pitch>
          <Play className="relative w-full max-w-[820px] self-center">
            <Shot
              kind="screen"
              src={menuLokalKitchen}
              alt="MenuLokal's kitchen screen: six orders, each with its table, dishes and status"
              sizes="(max-width: 767px) 130vw, 820px"
              // On a phone the left column hides behind the customer's phone, so table 7 stays in view.
              className="-ml-[10%] w-[110%] md:ml-0 md:w-[92%]"
              frame="rounded-t-[14px] border-[6px] border-b-0 border-[#0b0b0c] md:rounded-t-[22px] md:border-[10px] md:border-b-0"
              badge="right-4 bottom-4 md:top-6 md:right-6 md:bottom-auto"
              // Hides table 7's card until its order lands.
              over={<span className="kitchen-gap" />}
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
            <OrderTicket />
          </Play>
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
            className="lid mt-auto h-72 w-full self-center md:h-88"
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
          <Play className="mt-auto pt-8">
            <div className="relative">
              <Shot
                kind="phone"
                src={tabungHome}
                alt="Tabung on an iPhone, showing one savings account split into a car pot and a house pot"
                sizes="250px"
                className="h-72 w-60 md:h-88 md:w-64"
                island="over"
                frame="h-full rounded-t-[40px] border-[8px] border-b-0 border-[#0b0b0c]"
              />
              <Pots />
            </div>
          </Play>
        </article>
      )}
      {slotSenang && (
        <article className={`${tile} bg-tile pb-11 md:col-span-2 md:pb-14`}>
          <Pitch project={slotSenang} line="Bookings that work around Friday prayers." />
          <Play className="mt-9 flex w-full justify-center">
            <ul
              aria-label="Example of a Friday"
              className="friday grid w-full max-w-[680px] grid-cols-2 gap-2.5 font-medium tabular-nums md:grid-cols-[1fr_1fr_2fr_1fr_1fr]"
            >
              <li className="rounded-item bg-fill py-3.5">11:00</li>
              <li className="rounded-item bg-fill py-3.5">12:00</li>
              <li className="rounded-item bg-[#1d5a51] py-3.5 text-white max-md:col-span-2">Friday prayers</li>
              <li className="rounded-item bg-fill py-3.5">3:00</li>
              <li className="rounded-item bg-fill py-3.5">4:00</li>
            </ul>
          </Play>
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

// The order on the customer's phone, on its way to the same table's card in the kitchen.
function OrderTicket() {
  return (
    <span aria-hidden="true" className="order emerge">
      <span className="order-across">
        <span className="order-up">
          <b className="font-semibold">Table 7</b>
          <span>1 Soto Ayam</span>
          <span>1 Teh Tarik</span>
        </span>
      </span>
    </span>
  );
}

// The two pots in the screenshot. They split out of its total.
function Pots() {
  return (
    <span aria-hidden="true" className="pots emerge">
      <span className="pot">
        Car <b className="font-semibold">RM2,100</b>
      </span>
      <span className="pot">
        House <b className="font-semibold">RM3,600</b>
      </span>
    </span>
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
  over,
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
  // Placed on the picture itself, in percentages of it.
  over?: ReactNode;
}) {
  return (
    <Zoom kind={kind} src={src} alt={alt} className={`emerge ${className}`} frame={frame} badge={badge}>
      {island === "strip" && (
        <span className="relative block bg-white pt-[13%]">
          <Island className="top-[28%] aspect-[126/37] w-[30%]" />
        </span>
      )}
      {island === "over" && <Island className="top-[15px] aspect-[126/37] w-[30%]" />}
      <span className="relative block">
        <Image src={src} alt="" sizes={sizes} className={`h-auto w-full ${grow}`} />
        {over}
      </span>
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
              <Play>
                <span className="badge block overflow-clip rounded-item bg-white">
                  <Image src={badges[id]} alt="" sizes="144px" className="size-32 md:size-36" />
                </span>
              </Play>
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
          {/* Both start as "Book" and run for the same slot. */}
          <Racer className="racer-first bg-[#d8f3df] text-[#14692c]">Booked</Racer>
          <Racer className="racer-second bg-fill">Refused</Racer>
        </Point>
        <Point
          title="Each restaurant sees only its own."
          text="In MenuLokal, orders, menus and staff stay separate. My tests sign in as one restaurant, try to change another’s data, and check that it’s refused."
        >
          <span className="relative rounded-item bg-fill px-4 py-2.5 max-sm:px-3">
            Restaurant A
            <span className="knock" />
          </span>
          <Icon name="lock" className="held size-7 max-sm:size-6 sm:mx-2" />
          <span className="rounded-item bg-fill px-4 py-2.5 max-sm:px-3">Restaurant B</span>
        </Point>
      </div>
    </div>
  );
}

function Racer({ className, children }: { className: string; children: string }) {
  return (
    <span className={`grid rounded-full px-4 py-2.5 text-center *:col-start-1 *:row-start-1 ${className}`}>
      <span className="racer-start">Book</span>
      <span className="racer-end">{children}</span>
    </span>
  );
}

function Point({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className={`${tile} bg-tile pb-10`}>
      <Play>
        <div
          aria-hidden="true"
          className="isolate flex flex-wrap items-center justify-center gap-2.5 font-medium max-sm:text-[15px]"
        >
          {children}
        </div>
      </Play>
      <h2 className="headline mt-7 text-3xl md:text-4xl">{title}</h2>
      <p className="mt-3 max-w-[26em] text-balance text-muted">{text}</p>
    </section>
  );
}

function About() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {/* The photo has a white background. Multiply tints it, so this tile stays light in both themes. */}
      <div className="rise flex flex-col items-center justify-between gap-6 overflow-clip rounded-tile bg-linear-to-b from-[#dbeaff] to-[#a9ccff] px-7 pt-7 text-night md:px-10 md:pt-10">
        <h2 className="headline self-start text-3xl md:text-4xl">Based in Johor, Malaysia</h2>
        <Image
          src={portrait}
          alt="Akhmar Rashid in a dark suit and tie"
          sizes="300px"
          className="emerge h-auto w-full max-w-75 mix-blend-multiply"
        />
      </div>
      <section className="rise rounded-tile bg-tile p-7 md:p-10">
        <h2 className="headline text-3xl md:text-4xl">Stack</h2>
        <Play early>
          <dl className="mt-6 space-y-4">
            {skills.map(({ group, items }) => (
              <div key={group} className="row">
                <dt className="font-semibold">{group}</dt>
                <dd className="text-muted">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Play>
      </section>
      <History title="Experience" items={experience} />
      <History title="Education" items={studies} />
    </div>
  );
}

function History({ title, items }: { title: string; items: { when: string; title: string; org: string }[] }) {
  return (
    <section className="rise rounded-tile bg-tile p-7 md:p-10">
      <h2 className="headline text-3xl md:text-4xl">{title}</h2>
      <Play early>
        <ul className="mt-5 divide-y divide-line">
          {items.map(({ when, title, org }) => (
            <li key={title} className="row py-4 last:pb-0">
              <h3 className="leading-snug font-semibold">{title}</h3>
              <p className="mt-1 text-muted">{org}</p>
              <p className="text-muted">{when}</p>
            </li>
          ))}
        </ul>
      </Play>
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
        <a className={`${button} gap-2 bg-fill`} href={links.linkedin}>
          <BrandIcon name="linkedin" />
          LinkedIn
        </a>
        <a className={`${button} gap-2 bg-fill`} href={links.github}>
          <BrandIcon name="github" />
          GitHub
        </a>
      </p>
    </div>
  );
}
