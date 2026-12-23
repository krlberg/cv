"use client";

import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { RESUME_DATA } from "@/data/resume-data";
import { cn } from "@/lib/utils";

export type HackathonProject = {
  readonly hackathon: string;
  readonly hackathonUrl: string;
  readonly projectName: string;
  readonly projectUrl: string;
  readonly achievement: string;
  readonly teamSize: number;
  readonly role: string;
  readonly description: string;
  readonly techStack: readonly string[];
};

/** "Design and frontend, team of 4." for the printed bullets. */
function roleLine({ role, teamSize }: HackathonProject) {
  const team = teamSize === 1 ? "solo" : `team of ${teamSize}`;
  return `${role.replace(", ", " and ")}, ${team}.`;
}

function StackTags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="mt-2 flex list-none flex-wrap gap-1 p-0 print:mt-1 print:gap-0.5">
      {tags.map((tag) => (
        <li key={tag}>
          <Badge variant="secondary" className="align-middle">
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

function HackathonItem({ project }: { project: HackathonProject }) {
  return (
    <article className="rounded-lg border border-border p-3 transition-colors hover:border-foreground/25 print:border-border print:p-2">
      <div className="flex items-start justify-between gap-3 print:gap-2">
        <div className="space-y-1">
          <h3 className="resume-body font-semibold leading-tight">
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {project.projectName}
            </a>
          </h3>
          <p className="resume-details font-mono text-foreground/70">
            <a
              href={project.hackathonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-foreground"
            >
              {project.hackathon}
            </a>
            , {project.role}
          </p>
        </div>
        <Badge className="align-middle" variant="outline">
          {project.achievement}
        </Badge>
      </div>
      <p className="resume-details mt-2 text-pretty font-mono text-foreground/70 print:mt-1">
        {project.description}
      </p>
      <StackTags tags={project.techStack} />
    </article>
  );
}

export function Hackathons({
  projects = RESUME_DATA.hackathons,
  countLabel = "15+ hackathons",
  printCount = false,
  printCards = false,
}: {
  projects?: readonly HackathonProject[];
  countLabel?: string;
  /** Keep the count next to the title on paper too. */
  printCount?: boolean;
  /** Print the cards (two columns) instead of the one-line bullets. */
  printCards?: boolean;
} = {}) {
  return (
    <Section className="print:space-y-2">
      <div className="flex items-baseline justify-between gap-3 print:break-after-avoid">
        <h2 className="resume-section-title font-bold" id="hackathon-projects">
          Hackathon projects
        </h2>
        <p
          className={cn(
            "resume-details font-mono text-foreground/50",
            !printCount && "print:hidden",
          )}
        >
          {countLabel}
        </p>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 gap-3 md:grid-cols-2",
          printCards ? "print:grid-cols-2 print:gap-2" : "print:hidden",
        )}
        role="feed"
        aria-labelledby="hackathon-projects"
      >
        {projects.map((project) => (
          <HackathonItem
            key={`${project.hackathon}-${project.projectName}`}
            project={project}
          />
        ))}
      </div>

      {/* Print: one bullet each. The cards are for reading, this is for the resume. */}
      <ul
        className={cn(
          "hidden list-disc space-y-0.5 pl-4 marker:text-foreground/40",
          !printCards && "print:block",
        )}
      >
        {projects.map((project) => (
          <li
            key={`print-${project.hackathon}-${project.projectName}`}
            className="resume-details pl-0.5 font-mono text-foreground/70 print:break-inside-avoid"
          >
            <a
              href={project.projectUrl}
              className="font-semibold text-foreground underline decoration-foreground/30 underline-offset-2"
            >
              {project.projectName}
            </a>{" "}
            — {project.description} {roleLine(project)}{" "}
            <span className="whitespace-nowrap">
              (
              <a
                href={project.hackathonUrl}
                className="underline decoration-foreground/30 underline-offset-2"
              >
                {project.hackathon}
              </a>
              , {project.achievement.replace(" | ", ", ")})
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Hackathons;
