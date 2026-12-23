import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";

export function Languages({ languages }: { languages: readonly string[] }) {
  return (
    <Section aria-labelledby="languages-section">
      <h2 className="resume-section-title font-bold" id="languages-section">
        Languages
      </h2>
      <ul className="flex list-none flex-wrap gap-1 p-0">
        {languages.map((language) => (
          <li key={language}>
            <Badge variant="secondary" className="align-middle">
              {language}
            </Badge>
          </li>
        ))}
      </ul>
    </Section>
  );
}
