import { Metadata } from "next";
import { ACADEMIC_RESUME_DATA as DATA } from "@/data/resume-data-academic";
import { WorkExperience } from "../components/WorkExperience";
import { Education } from "../components/Education";
import { Skills } from "../components/Skills";
import { Header } from "../components/Header";
import { Hackathons } from "../components/Hackathons";

/**
 * The CV handed to lecturers writing a recommendation letter. Unlisted like
 * /jane-street: not linked from the site, not in the sitemap, noindex.
 * Education leads, then the team and engineering work a lecturer can speak
 * to, with the hackathons after.
 */
export const metadata: Metadata = {
  title: "Kirill Rybkov CV",
  robots: { index: false, follow: false },
};

export default function AcademicResumePage() {
  const { university, secondary } = DATA.education;

  return (
    <main
      className="print:max-w-letter container relative mx-auto scroll-my-12 overflow-auto p-4 print:!px-6 print:!pb-0 print:!pt-3 md:p-16"
      id="main-content"
    >
      <section
        className="resume-roomy mx-auto w-full max-w-3xl space-y-8 bg-white print:space-y-4"
        aria-label="Resume content"
      >
        <Header data={DATA} avatarClassName="size-32 print:size-28" />

        <div className="space-y-8 print:space-y-4">
          <Education institutions={[university, secondary]} />

          <WorkExperience work={DATA.work} title="Experience" />

          <WorkExperience work={DATA.engineeringProjects} title="Projects" />

          <Hackathons projects={DATA.hackathons} printCount printCards />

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
