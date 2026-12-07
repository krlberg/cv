import { Metadata } from "next";
import { JANE_STREET_RESUME_DATA as DATA } from "@/data/resume-data-jane-street";
import { WorkExperience } from "../components/WorkExperience";
import { Education } from "../components/Education";
import { Skills } from "../components/Skills";
import { Header } from "../components/Header";
import { Hackathons } from "../components/Hackathons";

/**
 * The resume as sent to Jane Street (SEE, London 2027). It lives here so it
 * can share the components, but it is unlisted: not linked from the site, not
 * in the sitemap, and marked noindex. Education leads and the hackathons move
 * up, since that is where the finance and programming work is.
 */
export const metadata: Metadata = {
  title: "Kirill Rybkov CV",
  robots: { index: false, follow: false },
};

// No bottom padding on paper: the content runs to within a few pixels of the
// second page's end, and the padding alone would push out a blank third page.
export default function JaneStreetResumePage() {
  const { university, secondary } = DATA.education;

  return (
    <main
      className="print:max-w-letter container relative mx-auto scroll-my-12 overflow-auto p-4 print:!px-6 print:!pb-0 print:!pt-3 md:p-16"
      id="main-content"
    >
      <section
        className="mx-auto w-full max-w-3xl space-y-8 bg-white print:space-y-1.5"
        aria-label="Resume content"
      >
        <Header data={DATA} />

        <div className="space-y-8 print:space-y-1.5">
          <Education institutions={[university, secondary]} />

          <WorkExperience work={DATA.work} title="Experience" />

          <Hackathons
            projects={DATA.hackathons}
            countLabel={DATA.hackathonCount}
            printCount
          />

          <WorkExperience work={DATA.engineeringProjects} title="Projects" />

          <Skills
            categories={DATA.skillCategories}
            sectionTitle="Skills"
            printInline
          />
        </div>
      </section>
    </main>
  );
}
