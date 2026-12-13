import Link from "next/link";
import { BrandMark } from "./brand-mark";
import styles from "./catalog.module.css";

type Breadcrumb = {
  label: string;
  href?: string;
};

type TileProps = {
  title: string;
  description: string;
  badge: string;
  tone: "sun" | "green" | "coral" | "blue" | "purple" | "teal";
  href?: string;
  number?: string;
};

const toneClasses = {
  sun: styles.sun,
  green: styles.green,
  coral: styles.coral,
  blue: styles.blue,
  purple: styles.purple,
  teal: styles.teal,
};

function CatalogFrame({
  breadcrumbs,
  children,
}: {
  breadcrumbs?: Breadcrumb[];
  children: React.ReactNode;
}) {
  return (
    <div className={styles.catalogShell}>
      <header className={styles.topbar}>
        <Link className={styles.brand} href="/" aria-label="Laxmi Katoch Workshop home">
          <span className={styles.brandMark}>
            <BrandMark />
          </span>
          <span>Laxmi Katoch Workshop</span>
        </Link>
        <span className={styles.headerNote}>LEARN · EXPLORE · GROW</span>
      </header>
      {breadcrumbs && (
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol>
            {breadcrumbs.map((item, index) => (
              <li key={item.label}>
                {index > 0 && <span aria-hidden="true">/</span>}
                {item.href ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  <span aria-current="page">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {children}
    </div>
  );
}

function CatalogTile({
  title,
  description,
  badge,
  tone,
  href,
  number,
}: TileProps) {
  const content = (
    <>
      <span className={`${styles.tileMark} ${toneClasses[tone]}`} aria-hidden="true">
        {number ?? title.slice(0, 1)}
      </span>
      <span className={styles.tileCopy}>
        <span className={styles.tileTitle}>{title}</span>
        <span className={styles.tileDescription}>{description}</span>
      </span>
      <span className={styles.tileFooter}>
        <span className={href ? styles.openBadge : styles.soonBadge}>{badge}</span>
        {href && <span className={styles.tileArrow} aria-hidden="true">↗</span>}
      </span>
    </>
  );

  return href ? (
    <Link className={styles.tile} data-tone={tone} href={href}>
      {content}
    </Link>
  ) : (
    <div className={`${styles.tile} ${styles.disabledTile}`} data-tone={tone} aria-disabled="true">
      {content}
    </div>
  );
}

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className={styles.pageIntro}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      <p className={styles.introDescription}>{description}</p>
    </div>
  );
}

export function HomeCatalog() {
  const classTones: TileProps["tone"][] = [
    "sun",
    "teal",
    "coral",
    "blue",
    "purple",
    "green",
  ];

  return (
    <CatalogFrame>
      <main className={styles.catalogMain}>
        <PageIntro
          eyebrow="YOUR LEARNING WORKSHOP"
          title="What class are you in?"
          description="Choose your class to discover lessons, activities and ideas made for you."
        />
        <section className={styles.tileGrid} aria-label="Choose a class">
          {Array.from({ length: 12 }, (_, index) => {
            const classNumber = index + 1;
            const isAvailable = classNumber === 5 || classNumber === 10;
            return (
              <CatalogTile
                key={classNumber}
                title={`Class ${classNumber}`}
                description={isAvailable ? "Step into your learning space" : "More lessons coming soon"}
                badge={isAvailable ? "OPEN CLASS" : "COMING SOON"}
                number={String(classNumber).padStart(2, "0")}
                tone={classTones[index % classTones.length]}
                href={isAvailable ? `/class-${classNumber}/` : undefined}
              />
            );
          })}
        </section>
        <p className={styles.catalogNote}>
          <span aria-hidden="true">✦</span>
          Classes 5 and 10 are ready to explore. More class spaces are on their way.
        </p>
      </main>
    </CatalogFrame>
  );
}

export function ClassFiveCatalog() {
  return (
    <CatalogFrame breadcrumbs={[{ label: "Home", href: "/" }, { label: "Class 5" }]}>
      <main className={styles.catalogMain}>
        <PageIntro
          eyebrow="YOUR CLASSROOM"
          title="Welcome to Class 5"
          description="Explore practical ideas and build skills for everyday life."
        />
        <section className={styles.tileGrid} aria-label="Class 5 subjects">
          <CatalogTile
            title="Financial Literacy"
            description="Learn how to make thoughtful choices with money through stories, activities and everyday examples."
            badge="CHAPTER 1 · OPEN LESSON"
            tone="green"
            number="01"
            href="/class-5/financial-literacy/"
          />
        </section>
      </main>
    </CatalogFrame>
  );
}

export function ClassCatalog() {
  const subjects: TileProps[] = [
    {
      title: "Social Science",
      description: "Explore people, places, history and the way we live.",
      badge: "EXPLORE SUBJECT",
      tone: "blue",
      href: "/class-10/social-science/",
    },
    {
      title: "Science",
      description: "Discover the big ideas behind the world around us.",
      badge: "COMING SOON",
      tone: "green",
    },
    {
      title: "Mathematics",
      description: "Find patterns, solve puzzles and build new skills.",
      badge: "COMING SOON",
      tone: "coral",
    },
    {
      title: "English",
      description: "Read, write and share stories and ideas.",
      badge: "COMING SOON",
      tone: "purple",
    },
    {
      title: "Hindi",
      description: "Explore language, literature and expression.",
      badge: "COMING SOON",
      tone: "sun",
    },
  ];

  return (
    <CatalogFrame
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Class 10" }]}
    >
      <main className={styles.catalogMain}>
        <PageIntro
          eyebrow="YOUR CLASSROOM"
          title="Welcome to Class 10"
          description="Pick a subject and find a new idea to explore."
        />
        <section className={styles.tileGrid} aria-label="Class 10 subjects">
          {subjects.map((subject) => (
            <CatalogTile key={subject.title} {...subject} />
          ))}
        </section>
      </main>
    </CatalogFrame>
  );
}

export function SocialScienceCatalog() {
  const areas: TileProps[] = [
    {
      title: "Economics",
      description: "See how people work, make things and share resources.",
      badge: "EXPLORE ECONOMICS",
      tone: "sun",
      href: "/class-10/social-science/economics/",
    },
    {
      title: "History",
      description: "Discover the people and events that shaped our world.",
      badge: "COMING SOON",
      tone: "coral",
    },
    {
      title: "Geography",
      description: "Explore places, environments and the planet we share.",
      badge: "COMING SOON",
      tone: "green",
    },
    {
      title: "Political Science",
      description: "Learn how communities make choices and work together.",
      badge: "COMING SOON",
      tone: "purple",
    },
  ];

  return (
    <CatalogFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Class 10", href: "/class-10/" },
        { label: "Social Science" },
      ]}
    >
      <main className={styles.catalogMain}>
        <PageIntro
          eyebrow="CLASS 10 · SOCIAL SCIENCE"
          title="Choose a subject area"
          description="Take a closer look at the topics that help us understand our world."
        />
        <section className={styles.tileGrid} aria-label="Social Science subject areas">
          {areas.map((area) => (
            <CatalogTile key={area.title} {...area} />
          ))}
        </section>
      </main>
    </CatalogFrame>
  );
}

export function EconomicsCatalog() {
  return (
    <CatalogFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Class 10", href: "/class-10/" },
        { label: "Social Science", href: "/class-10/social-science/" },
        { label: "Economics" },
      ]}
    >
      <main className={styles.catalogMain}>
        <PageIntro
          eyebrow="CLASS 10 · SOCIAL SCIENCE"
          title="Economics"
          description="Follow the journey of everyday goods and discover the different kinds of work that make an economy tick."
        />
        <section className={styles.tileGrid} aria-label="Economics chapters">
          <CatalogTile
            title="Sectors of the Indian Economy"
            description="A classroom lesson about farming, factories, services, GDP and work."
            badge="CHAPTER 2 · OPEN LESSON"
            tone="coral"
            number="02"
            href="/class-10/social-science/economics/sectors-of-the-indian-economy/"
          />
        </section>
      </main>
    </CatalogFrame>
  );
}
