import Image, { type StaticImageData } from "next/image";
import { BookingRace } from "@/components/booking-race";
import { OrderDemo } from "@/components/order-demo";
import { PotSplit } from "@/components/pot-split";
import { ThemeButton } from "@/components/theme-button";
import networkPlusBadge from "@/images/comptia-network-plus.png";
import counsellorDashboard from "@/images/counsellink-dashboard.png";
import ecssBadge from "@/images/eccouncil-ecss.png";
import portrait from "@/images/akhmar.jpg";
import menuLokalCustomer from "@/images/menulokal-customer.png";
import menuLokalKitchen from "@/images/menulokal-kitchen.png";
import tabungHome from "@/images/tabung-home.png";
import { EMAIL } from "@/lib/contact";
import { formatDate } from "@/lib/format-date";
import { getProjects, type Project } from "@/lib/projects";

// These three have their own section below. Any other tagged repo joins the short list after them.
const FEATURED = ["menu-lokal", "counsellink", "tabung"];

// Newest year first. Each year has what I worked on, then what I studied.
const years: { year: string; work: Entry[]; study: Entry[] }[] = [
  {
    year: "2026",
    work: [
      {
        title: "Founded Arkoda",
        when: "December",
        detail: "My own small software company.",
        link: { href: "https://arkoda.my", text: "arkoda.my" },
      },
      {
        title: "Building my own projects",
        detail:
          "The four on this page: ordering, counselling, savings and bookings. CounselLink is a rebuild of my diploma final-year project.",
      },
    ],
    study: [
      { title: "CompTIA Network+", when: "March", badge: networkPlusBadge },
      { title: "EC-Council Certified Security Specialist", when: "March", badge: ecssBadge },
    ],
  },
  {
    year: "2025",
    work: [
      {
        title: "Junior Software Developer at StudentQR (Jaxer Digital)",
        when: "June to September, Damansara",
        detail:
          "Built features in Laravel and PHP for the StudentQR platform, including admin dashboard work, and helped test and debug code that was already in use.",
      },
    ],
    study: [
      {
        title: "Started my degree at UiTM",
        when: "September, until 2029",
        detail: "B.Sc. (Hons) Information Systems Engineering, at UiTM Jasin. CGPA 3.65.",
      },
      {
        title: "Cybersecurity course with Excelerate",
        when: "April to May",
        detail:
          "Network security, penetration testing and digital forensics, for the EC-Council Certified Security Specialist exam. I passed it in March 2026.",
      },
    ],
  },
  {
    year: "2024",
    work: [
      {
        title: "Full-Stack Developer at MYCES Manufacturing",
        when: "July to October, Semenyih",
        detail:
          "Worked on their facilities management system, web and mobile: turned paper forms into digital ones in Vue.js and Quasar, built Grafana charts, fixed bugs, and ran acceptance testing with the client.",
      },
    ],
    study: [
      {
        title: "Finished my diploma at Kolej Profesional MARA Beranang",
        when: "October, started in 2022",
        detail:
          "Computer Science. CGPA 3.74, Dean's List and the MAKA excellence award. I also headed the Helping The Homeless programme in Kuala Lumpur.",
      },
    ],
  },
];

export default async function Home() {
  const projects = await getProjects();
  const find = (id: string) => projects.find((project) => project.id === id);
  const menuLokal = find("menu-lokal");
  const counselLink = find("counsellink");
  const tabung = find("tabung");
  const others = projects.filter((project) => !FEATURED.includes(project.id));

  return (
    <>
      <a
        href="#main"
        className="absolute -top-20 left-3 z-40 bg-navy px-4 py-3 font-semibold text-white -outline-offset-6 focus:top-3 [--ring:white]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <OrderDemo>
          <div>
            <h1 id="intro-title" className="sign text-[clamp(42px,12.4vw,84px)] lg:text-[clamp(56px,6.4vw,100px)]">
              I build ordering and booking systems for small Malaysian shops.
            </h1>
            <p className="mt-4 max-w-[34em] lg:mt-6">
              I&apos;m Akhmar, a full-stack developer from Johor, a student at UiTM, and the founder of
              Arkoda. I believe software for a small shop should be simple. These are my own
              projects, still in development. I&apos;m open to freelance and part-time work.
            </p>
            <a
              href="#contact"
              className="mt-6 hidden min-h-13 items-center md:inline-flex rounded-sm bg-white px-6 text-xl font-bold text-navy underline-offset-4 hover:underline active:translate-y-px"
            >
              Talk to me about your shop
            </a>
          </div>
        </OrderDemo>

        <div id="work">
          {menuLokal && <MenuLokal project={menuLokal} />}
          {counselLink && <CounselLink project={counselLink} />}
          {tabung && <Tabung project={tabung} />}
          {others.length > 0 && <Others projects={others} />}
          {projects.length === 0 && (
            <p className="wrap py-20">
              No projects are listed right now. Get in touch and I&apos;ll tell you what I&apos;m building.
            </p>
          )}
        </div>

        <Background />
        <Contact />
      </main>
    </>
  );
}

function Header() {
  const link = "px-3 py-2.5 font-semibold underline-offset-4 hover:underline";
  return (
    <header className="sticky top-0 z-30 border-b-4 border-(--board) bg-night text-white transition-colors duration-500 [--ring:white] motion-reduce:transition-none">
      <div className="wrap flex min-h-15 items-center justify-between gap-3">
        <a href="#top" className="py-2.5 text-xl font-extrabold">
          Akhmar Rashid
        </a>
        <nav aria-label="Sections" className="flex items-center">
          <a href="#work" className={`${link} max-md:hidden`}>
            Work
          </a>
          <a href="#background" className={`${link} max-md:hidden`}>
            Background
          </a>
          <a href="#contact" className={link}>
            Contact
          </a>
          <ThemeButton />
        </nav>
      </div>
    </header>
  );
}

function Progress({ project }: { project: Project }) {
  return (
    <div className="text-[1.0625rem] text-muted">
      {project.stack.length > 0 && <p>Built with {project.stack.join(", ")}</p>}
      <p>
        {project.status}
        {project.updatedAt && (
          <>
            {project.status && ", "}last worked on{" "}
            <time dateTime={project.updatedAt}>{formatDate(project.updatedAt)}</time>
          </>
        )}
      </p>
    </div>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.homepage && !project.source) return null;
  const link = "py-2 underline underline-offset-4 hover:decoration-2";
  return (
    <p className="mt-1 flex flex-wrap gap-x-6 font-semibold">
      {project.homepage && (
        <a className={link} href={project.homepage}>
          Visit {project.title}
        </a>
      )}
      {project.source && (
        <a className={link} href={project.source}>
          {project.title} source code
        </a>
      )}
    </p>
  );
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xl font-extrabold">{title}</h3>
      <p className="mt-1">{children}</p>
    </div>
  );
}

function MenuLokal({ project }: { project: Project }) {
  return (
    <section aria-labelledby="menulokal" className="wrap pt-14 pb-18 lg:pt-20 lg:pb-28">
      <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[auto_minmax(0,1fr)]">
        <h2 id="menulokal" className="sign text-[clamp(64px,12.5vw,180px)]">
          {project.title}
        </h2>
        <div className="lg:pb-3">
          <p className="text-[1.375rem] leading-snug lg:text-[1.625rem]">{project.summary}</p>
          <div className="mt-3">
            <Progress project={project} />
            <Links project={project} />
          </div>
        </div>
      </div>

      <figure className="mt-9 lg:mt-12">
        <div className="grid items-end gap-4 md:grid-cols-[minmax(0,27fr)_minmax(0,96fr)] lg:gap-6">
          <Image
            src={menuLokalCustomer}
            alt="MenuLokal on a customer's phone: the menu for table 7, with two items chosen"
            sizes="(max-width: 767px) 240px, 290px"
            className="h-auto w-full rounded-md border-2 border-edge max-md:max-w-60"
          />
          <div className="overflow-hidden rounded-md border-2 border-edge max-md:aspect-[4/3]">
            <Image
              src={menuLokalKitchen}
              alt="MenuLokal's kitchen screen: six orders, each with its table, dishes and status"
              sizes="(max-width: 767px) 190vw, 1010px"
              className="h-auto w-full max-md:w-[190%] max-md:max-w-none"
            />
          </div>
        </div>
        <figcaption className="mt-3 text-[1.0625rem] text-muted">
          The real thing: the customer&apos;s phone and the kitchen&apos;s screen, with sample orders
        </figcaption>
      </figure>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-14">
        <Note title="Why I built it">
          A friend asked me to build an ordering system for his parents&apos; business. They decided
          to have family do it instead, but I kept building it anyway.
        </Note>
        <Note title="The challenge">
          The phone&apos;s prices are never trusted. The server works out the total again and checks
          every dish, so one that sold out while someone was choosing is refused, not cooked.
        </Note>
      </div>
    </section>
  );
}

function CounselLink({ project }: { project: Project }) {
  return (
    <section aria-labelledby="counsellink" className="bg-panel pt-16 lg:pt-20">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-18">
        <div className="lg:pb-20">
          <h2 id="counsellink" className="sign text-[clamp(50px,6vw,88px)]">
            {project.title}
          </h2>
          <p className="mt-5 text-xl leading-snug lg:text-[23px]">{project.summary}</p>
          <div className="mt-3 mb-8">
            <Progress project={project} />
            <Links project={project} />
          </div>
          <Note title="The challenge">
            Two students tap the same time at the same moment. PostgreSQL itself refuses the second
            booking, so it can&apos;t slip through a gap in my code.
          </Note>
          <BookingRace />
          <p className="mt-3 text-[1.0625rem] text-muted">A simulation of that rule, in your browser.</p>
        </div>
        <figure className="flex flex-col justify-end">
          <figcaption className="mb-3 text-[1.0625rem] text-muted">
            The counsellor&apos;s dashboard, with a made-up college and students
          </figcaption>
          <div className="overflow-hidden rounded-t-md border-2 border-b-0 border-edge max-md:aspect-square">
          <Image
            src={counsellorDashboard}
            alt="CounselLink dashboard: sessions this week, students who need a follow-up, and a chart of the last 12 weeks"
            sizes="(max-width: 767px) 190vw, (max-width: 1023px) 100vw, 780px"
            className="h-auto w-full max-md:w-[190%] max-md:max-w-none"
          />
          </div>
        </figure>
      </div>
    </section>
  );
}

function Tabung({ project }: { project: Project }) {
  return (
    <section aria-labelledby="tabung" className="wrap grid gap-10 py-16 md:grid-cols-[230px_minmax(0,1fr)] md:gap-14 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20">
      <Image
        src={tabungHome}
        alt="Tabung on an iPhone, showing one savings account split into a car pot and a house pot"
        sizes="250px"
        className="h-auto w-full max-w-[230px] self-center rounded-[28px] border-2 border-edge max-md:order-last lg:max-w-none"
      />
      <div className="self-center">
        <h2 id="tabung" className="sign text-[44px] lg:text-[64px]">
          {project.title}
        </h2>
        <p className="mt-3 max-w-[38em]">{project.summary}</p>
        <div className="mt-2 mb-8">
          <Progress project={project} />
          <Links project={project} />
        </div>
        <PotSplit />
      </div>
    </section>
  );
}

function Others({ projects }: { projects: Project[] }) {
  return (
    <section aria-label="Other projects" className="wrap">
      <ul className="border-b-2 border-ink">
        {projects.map((project) => (
          <li key={project.id} className="grid gap-x-12 gap-y-2 border-t-2 border-ink py-7 md:grid-cols-[250px_1fr] lg:gap-x-20">
            <h2 className="sign pt-1 text-[38px]">{project.title}</h2>
            <div>
              <p className="max-w-[40em]">{project.summary}</p>
              <div className="mt-1">
                <Progress project={project} />
              </div>
              <Links project={project} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

type Entry = {
  title: string;
  when?: string;
  detail?: string;
  badge?: StaticImageData;
  link?: { href: string; text: string };
};

// The past gets smaller, so the eye starts at what I'm doing now.
const yearSize = [
  "text-[clamp(84px,11vw,168px)]",
  "text-[clamp(68px,8.4vw,128px)]",
  "text-[clamp(54px,6.4vw,96px)]",
];

function Background() {
  return (
    <section id="background" aria-labelledby="background-title" className="mt-18 bg-panel lg:mt-24">
      <div className="wrap pt-14 pb-6 lg:pt-20 lg:pb-10">
        <h2 id="background-title" className="sign text-[clamp(40px,5vw,64px)]">
          How I got here
        </h2>
        <ol className="mt-8 lg:mt-12">
          {years.map(({ year, work, study }, index) => (
            <li
              key={year}
              className="grid gap-x-12 gap-y-6 border-t-2 border-ink py-8 md:grid-cols-2 lg:grid-cols-[minmax(0,27fr)_minmax(0,36fr)_minmax(0,36fr)] lg:gap-x-14 lg:py-10"
            >
              <h3 className={`sign -mt-[0.08em] -ml-[0.03em] md:col-span-2 lg:col-span-1 ${yearSize[index]}`}>{year}</h3>
              <div className="space-y-6">
                {work.map((entry) => (
                  <EntryText key={entry.title} entry={entry} />
                ))}
              </div>
              <div className="space-y-5">
                {study.map((entry) => (
                  <EntryText key={entry.title} entry={entry} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function EntryText({ entry }: { entry: Entry }) {
  return (
    <div className="flex items-start gap-4">
      {entry.badge && (
        <Image src={entry.badge} alt="" width={60} height={60} className="mt-0.5 shrink-0" />
      )}
      <div>
        <h4 className="text-[1.375rem] leading-tight font-extrabold text-balance">{entry.title}</h4>
        {entry.when && <p className="mt-1 text-[1.0625rem] text-muted">{entry.when}</p>}
        {entry.detail && <p className="mt-2">{entry.detail}</p>}
        {entry.link && (
          <a className="mt-1 inline-block py-2 font-semibold underline underline-offset-4 hover:decoration-2" href={entry.link.href}>
            {entry.link.text}
          </a>
        )}
      </div>
    </div>
  );
}

function Contact() {
  const link = "inline-block py-2.5 font-bold underline decoration-2 underline-offset-[5px] hover:decoration-4 wrap-anywhere";
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-idle text-white [--ring:white]">
      <div className="wrap pt-16 pb-10 lg:pt-24">
        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_220px] lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
          <h2 id="contact-title" className="sign max-w-[11em] text-[clamp(50px,9vw,128px)]">
            What does your shop still do by hand?
          </h2>
          <Image
            src={portrait}
            alt="Akhmar Rashid"
            sizes="(max-width: 767px) 160px, 280px"
            className="h-auto w-40 rounded-md max-md:order-first md:w-full"
          />
        </div>
        <div className="mt-10 grid gap-9 text-xl md:grid-cols-2 lg:mt-14 lg:gap-14">
          <div>
            <p className="max-w-[26em]">
              Orders on paper, bookings over WhatsApp, a notebook of who owes what. Tell me, and
              I&apos;ll say honestly whether software would help.
            </p>
            {EMAIL && (
              <a className={`${link} mt-2 text-2xl lg:text-[32px]`} href={`mailto:${EMAIL}?subject=About%20my%20shop`}>
                {EMAIL}
              </a>
            )}
          </div>
          <div>
            <p className="max-w-[26em]">
              Looking for a part-time or freelance developer? The code for these projects is
              private, but I&apos;m happy to walk you through any of it on a call.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-8">
              <a className={link} href="https://www.linkedin.com/in/akhmarrashid-dev/">
                LinkedIn
              </a>
              <a className={link} href="https://github.com/akhmarrashid">
                GitHub
              </a>
            </p>
          </div>
        </div>
        <footer className="mt-16 border-t-2 border-current pt-5 text-[1.0625rem]">
          © 2026 Akhmar Rashid. Johor, Malaysia.
        </footer>
      </div>
    </section>
  );
}
