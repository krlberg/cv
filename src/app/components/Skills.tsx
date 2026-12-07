"use client";

import { badgeVariants } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type SkillLink = {
  label: string;
  url: string;
};
type SkillCategory = readonly SkillLink[];
type Skills = {
  blockchain: SkillCategory;
  frontend: SkillCategory;
  focus: SkillCategory;
};
type SkillGroup = {
  id: string;
  title: string;
  skills: SkillCategory;
};

interface SkillsListProps {
  title: string;
  skills: SkillCategory;
  className?: string;
  printInline?: boolean;
}

function SkillsList({
  title,
  skills,
  className,
  printInline,
}: SkillsListProps) {
  return (
    <div className="mb-4 last:mb-0 print:mb-1">
      {/* Print, when asked: one comma-separated line per category instead of chips. */}
      {printInline && (
        <p className="resume-details hidden font-mono text-foreground/70 print:block">
          <span className="font-semibold text-foreground">{title}:</span>{" "}
          {skills.map((skill, index) => (
            <span key={skill.label}>
              {index > 0 && ", "}
              <a href={skill.url}>{skill.label}</a>
            </span>
          ))}
        </p>
      )}
      <h3
        className={cn(
          "resume-details font-mono text-foreground/50",
          printInline && "print:hidden",
        )}
      >
        {title}
      </h3>
      <ul
        className={cn(
          "flex list-none flex-wrap gap-1 p-0",
          printInline && "print:hidden",
          className,
        )}
        aria-label={`${title} skills`}
      >
        {skills.map((skill) => (
          <li key={skill.label}>
            <a
              href={skill.url}
              target="_blank"
              rel="noopener noreferrer"
              className={badgeVariants({ variant: "secondary" })}
              aria-label={`Skill: ${skill.label}`}
            >
              {skill.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface SkillsProps {
  skills?: Skills;
  categories?: readonly SkillGroup[];
  className?: string;
  sectionTitle?: string;
  /** Print each category as a single line of text rather than chips. */
  printInline?: boolean;
  categoryTitles?: {
    blockchain?: string;
    frontend?: string;
    focus?: string;
  };
}

export function Skills({
  skills,
  categories,
  className,
  sectionTitle = "Core stack",
  printInline = false,
  categoryTitles,
}: SkillsProps) {
  const resolvedCategories =
    categories ??
    (skills
      ? [
          {
            id: "blockchain",
            title: categoryTitles?.blockchain ?? "Blockchain",
            skills: skills.blockchain,
          },
          {
            id: "frontend",
            title: categoryTitles?.frontend ?? "Frontend",
            skills: skills.frontend,
          },
          {
            id: "focus",
            title: categoryTitles?.focus ?? "Focus areas",
            skills: skills.focus,
          },
        ]
      : []);

  return (
    <Section className={className}>
      <h2 className="resume-section-title mb-2 font-bold" id="skills-section">
        {sectionTitle}
      </h2>
      {resolvedCategories.map((category) => (
        <SkillsList
          key={category.id}
          title={category.title}
          skills={category.skills}
          printInline={printInline}
        />
      ))}
    </Section>
  );
}
