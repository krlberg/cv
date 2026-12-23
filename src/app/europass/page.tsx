/* eslint-disable @next/next/no-img-element */
import { Metadata } from "next";
import { GithubIcon, GlobeIcon, HomeIcon, LinkedinIcon } from "lucide-react";
import { RESUME_DATA } from "@/data/resume-data";
import styles from "./europass.module.css";

/**
 * The CV in the classic Europass layout (europass.cedefop.europa.eu): right-
 * aligned labels in a left column, personal information with photo, work
 * experience and education with dates on the left, the EQF level on each
 * qualification, a "personal skills" block with the CEFR language grid and the
 * digital competence self-assessment, then additional information. Unlisted
 * like /jane-street: not linked, not in the sitemap, noindex.
 */
export const metadata: Metadata = {
  title: "Kirill Rybkov CV (Europass)",
  robots: { index: false, follow: false },
};

const ICON = { size: 12, className: styles.contactIcon };

const CONTACT = [
  { icon: <HomeIcon {...ICON} />, value: "Enschede (Netherlands)" },
  { icon: <GlobeIcon {...ICON} />, value: "krlberg.dev", href: "https://krlberg.dev/" },
  { icon: <LinkedinIcon {...ICON} />, value: "linkedin.com/in/kirillrybkov", href: "https://www.linkedin.com/in/kirillrybkov/" },
  { icon: <GithubIcon {...ICON} />, value: "github.com/Krlberg", href: "https://github.com/Krlberg" },
];

const STATEMENT =
  "Advanced Technology student at the University of Twente working where software meets physical systems: flight software for a student rocket, an LLM pipeline for engineering failure data, and DeFi protocols.";

type Entry = {
  dates: string;
  title: string;
  org: string;
  orgUrl?: string;
  place?: string;
  bullets: string[];
  sector?: string;
  eqf?: string;
};

const WORK: Entry[] = [
  {
    dates: "09/2026–Present",
    title: "Chief of Software",
    org: "RISE",
    orgUrl: "https://www.riseteam.nl/",
    place: "Enschede (Netherlands)",
    bullets: [
      "Building the C++ flight software for ENOS, the team's rocket for the European Rocketry Challenge (EuRoC), on NASA's F Prime framework",
      "Flight state machine from safe and armed through powered ascent, coast and parachute descent to landing, with hardware-interlocked arming and breakwire launch detection backed by the accelerometer",
    ],
    sector: "Aerospace, student rocketry",
  },
  {
    dates: "04/2026–Present",
    title: "Co-founder and CTO",
    org: "Risk on Radar",
    orgUrl: "https://riskonradar.com",
    bullets: [
      "Designed the architecture of a platform that turns scattered research on why engineered parts fail into one searchable FMEA database",
      "Building the LLM pipeline that extracts failure modes, causes and effects from research papers and keeps only claims backed by verbatim evidence",
      "Built an evaluation harness comparing models and prompts on verified-claim rate and cost per paper",
    ],
    sector: "Engineering software, reliability",
  },
  {
    dates: "10/2024–08/2025",
    title: "Co-founder, strategy design",
    org: "Lattic3",
    orgUrl: "https://lattic3.xyz",
    place: "Remote",
    bullets: [
      "Co-founded a strategy layer on the Radix network that packages leveraged yield strategies into one-click actions",
      "Designed the strategy behind the Yield Multiplier: one flash loan opens a looped lending position in a single transaction, which multiplies the returns",
      "Secured $20k in Radix grants and launched on mainnet across 18 asset pairs",
    ],
    sector: "Decentralised finance (DeFi)",
  },
];

const EDUCATION: Entry[] = [
  {
    dates: "09/2025–Present",
    title: "Bachelor of Science in Advanced Technology",
    eqf: "EQF level 6",
    org: "University of Twente",
    orgUrl: "https://www.utwente.nl/en/",
    place: "Enschede (Netherlands)",
    bullets: [
      "Mathematics, mechanics and system dynamics, electronics and instrumentation, materials science, thermodynamics, engineering design projects",
      `Average grade to date: ${RESUME_DATA.education.university.gpa}; expected graduation 2028`,
    ],
  },
  {
    dates: "09/2021–06/2025",
    title: "A-Levels and IGCSE",
    eqf: "EQF level 4",
    org: "The British School of Barcelona",
    orgUrl: "https://www.britishschoolbarcelona.com/",
    place: "Barcelona (Spain)",
    bullets: [
      "A-Levels: Russian A*, Extended Project Qualification A*, Mathematics A, Physics A, Computer Science A",
    ],
  },
];

// Classic Europass column order: listening, reading, spoken interaction,
// spoken production, writing.
const LANGUAGES = [
  { name: "English", levels: ["C2", "C2", "C2", "C2", "C2"] },
  { name: "Spanish", levels: ["B1", "B1", "B1", "B1", "B1"] },
];

const DIGITAL_AREAS = [
  "Information processing",
  "Communication",
  "Content creation",
  "Safety",
  "Problem solving",
];
const DIGITAL_LEVELS = [
  "Proficient user",
  "Proficient user",
  "Proficient user",
  "Proficient user",
  "Proficient user",
];

const SKILLS = [
  {
    label: "Communication skills",
    text: "Pitched and demoed projects to judges and sponsors at 15+ hackathons. Led marketing for Lattic3. Studied in English in international environments in Spain and the Netherlands.",
  },
  {
    label: "Organisational / managerial skills",
    text: "Responsible for the software of RISE's competition rocket. Co-founded two start-ups: secured grant funding, planned a mainnet launch and set the technical direction as CTO.",
  },
  {
    label: "Job-related skills",
    text: "Embedded electronics and signal conditioning (Arduino, ESP32, Raspberry Pi, I2C sensors, charge amplifiers). Feedback control and system modelling (PID, MATLAB, Simulink). Mechanical design and prototyping (Onshape, SolidWorks, KiCad, 3D printing).",
  },
];

const DIGITAL_TOOLS =
  "Programming in Python, C/C++, TypeScript, MATLAB and Solidity. Web development with React, Next.js and PostgreSQL. Git, Foundry, Viem, Claude Code.";

const PROJECTS = [
  {
    title: "Active suspension system",
    context: "A-Level Extended Project",
    url: "https://drive.google.com/drive/folders/1hprdeT0JMgE3-AiZxd2pWb7bdW5ykoQd",
    text: "Active suspension for a 1/10 RC car: an MPU6050 IMU and a PID controller in C++ on an Arduino Nano drive servos that keep all four wheels on uneven ground. Designed and 3D printed the linkages.",
  },
  {
    title: "Piezoelectric accelerometer",
    context: "university team project",
    url: "https://drive.google.com/file/d/12hf3-xHmd9VUs-cSkcsxMcEc7xe-uF2a/view?usp=sharing",
    text: "Electronics and software for a subwoofer accelerometer: a charge amplifier conditioning the piezo signal for an Arduino, calibrated on a shaker against a reference sensor.",
  },
  {
    title: "Autonomous fire detection aircraft",
    context: "high school team project",
    text: "Electronics and build of a fixed-wing drone for early wildfire detection in Catalonia: flight controller, power, GPS and Raspberry Pi.",
  },
];

export default function EuropassCvPage() {
  return (
    <main className={styles.page}>
      <div className={styles.row}>
        <div className={`${styles.label} ${styles.labelCaps}`}>
          Personal information
        </div>
        <h1 className={styles.name}>{RESUME_DATA.name}</h1>
      </div>
      <div className={styles.row} style={{ marginTop: 8 }}>
        <div className={styles.photoCell}>
          <img className={styles.photo} src="/image.png" alt="Kirill Rybkov" />
        </div>
        <ul className={styles.contact}>
          {CONTACT.map((item) => (
            <li key={item.value}>
              {item.icon}
              {item.href ? <a href={item.href}>{item.value}</a> : item.value}
            </li>
          ))}
        </ul>
      </div>

      <div className={`${styles.row} ${styles.sectionHead}`} style={{ marginTop: 16 }}>
        <div className={`${styles.label} ${styles.labelCaps}`}>
          Personal statement
        </div>
        <p className={`${styles.text} ${styles.statement}`}>{STATEMENT}</p>
      </div>

      <SectionHead title="Work experience" />
      {WORK.map((entry) => (
        <EntryRow key={entry.org} entry={entry} />
      ))}

      <SectionHead title="Education and training" />
      {EDUCATION.map((entry) => (
        <EntryRow key={entry.org} entry={entry} />
      ))}

      <SectionHead title="Personal skills" />
      <div className={`${styles.row} ${styles.skillRow}`}>
        <div className={styles.label}>Mother tongue(s)</div>
        <p className={styles.text}>Russian</p>
      </div>

      <div className={styles.row}>
        <div className={styles.label}>Other language(s)</div>
        <div className={styles.grid}>
          <div className={`${styles.gridHead} ${styles.span2}`}>Understanding</div>
          <div className={`${styles.gridHead} ${styles.span2}`}>Speaking</div>
          <div className={styles.gridHead}>Writing</div>
          <div className={styles.gridSub}>Listening</div>
          <div className={styles.gridSub}>Reading</div>
          <div className={styles.gridSub}>Spoken interaction</div>
          <div className={styles.gridSub}>Spoken production</div>
          <div className={styles.gridSub} />
        </div>
      </div>
      {LANGUAGES.map((language) => (
        <div key={language.name} className={styles.row}>
          <div className={`${styles.label} ${styles.langName}`}>
            {language.name}
          </div>
          <div className={styles.grid} style={{ borderTop: 0 }}>
            {language.levels.map((level, i) => (
              <div key={i} className={styles.gridValue}>
                {level}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className={`${styles.row} ${styles.skillRow}`}>
        <div />
        <p className={styles.legend}>
          Levels: A1 and A2: Basic user - B1 and B2: Independent user - C1 and
          C2: Proficient user
          <br />
          Common European Framework of Reference for Languages
        </p>
      </div>

      {SKILLS.map((skill) => (
        <div key={skill.label} className={`${styles.row} ${styles.skillRow}`}>
          <div className={styles.label}>{skill.label}</div>
          <p className={styles.text}>{skill.text}</p>
        </div>
      ))}

      <div className={`${styles.row} ${styles.skillRow}`}>
        <div className={styles.label}>Digital skills</div>
        <div>
          <div className={styles.grid}>
            <div className={`${styles.gridHead}`} style={{ gridColumn: "span 5" }}>
              Self-assessment
            </div>
            {DIGITAL_AREAS.map((area) => (
              <div key={area} className={styles.gridSub}>
                {area}
              </div>
            ))}
            {DIGITAL_LEVELS.map((level, i) => (
              <div key={i} className={styles.gridValue}>
                {level}
              </div>
            ))}
          </div>
          <p className={styles.legend}>
            Levels: Basic user - Independent user - Proficient user
            <br />
            Digital competences - Self-assessment grid
          </p>
          <p className={styles.text} style={{ marginTop: 4 }}>
            {DIGITAL_TOOLS}
          </p>
        </div>
      </div>

      <SectionHead title="Additional information" />
      <div className={`${styles.row} ${styles.skillRow}`}>
        <div className={styles.label}>Projects</div>
        <div>
          {PROJECTS.map((project) => (
            <p key={project.title} className={styles.item}>
              <span className={styles.itemTitle}>
                {project.url ? (
                  <a href={project.url}>{project.title}</a>
                ) : (
                  project.title
                )}
              </span>{" "}
              ({project.context}). {project.text}
            </p>
          ))}
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.label}>Honours and awards</div>
        <div>
          {RESUME_DATA.hackathons.map((h) => (
            <p key={h.hackathon} className={styles.item}>
              <span className={styles.itemTitle}>
                {h.achievement.replace(" | ", ", ")}
              </span>
              , <a href={h.hackathonUrl}>{h.hackathon}</a>:{" "}
              <a href={h.projectUrl}>{h.projectName}</a>. {h.description}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}

function SectionHead({ title }: { title: string }) {
  return (
    <div className={`${styles.row} ${styles.sectionHead}`}>
      <div className={`${styles.label} ${styles.labelCaps}`}>{title}</div>
      <div className={styles.sectionRule} />
    </div>
  );
}

function EntryRow({ entry }: { entry: Entry }) {
  return (
    <div className={`${styles.row} ${styles.entry}`}>
      <div className={styles.label}>{entry.dates}</div>
      <div>
        <p className={styles.position}>
          <span>{entry.title}</span>
          {entry.eqf && <span className={styles.eqf}>{entry.eqf}</span>}
        </p>
        <p className={styles.employer}>
          {entry.orgUrl ? <a href={entry.orgUrl}>{entry.org}</a> : entry.org}
          {entry.place && `, ${entry.place}`}
        </p>
        <ul className={styles.bullets}>
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {entry.sector && (
          <p className={styles.sector}>
            <span className={styles.sectorLabel}>Business or sector</span>{" "}
            {entry.sector}
          </p>
        )}
      </div>
    </div>
  );
}
