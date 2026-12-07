import { GlobeIcon } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { RESUME_DATA } from "./resume-data";

/**
 * The academic cut of RESUME_DATA, written for recommendation letters: the
 * reader is a lecturer, so education and the engineering work lead and the
 * contact block prints as plain text. Anything not overridden here is shared
 * with the site. Same house style as resume-data.tsx.
 */
export const ACADEMIC_RESUME_DATA = {
  ...RESUME_DATA,
  contact: {
    email: "",
    social: [
      {
        name: "Website",
        url: "https://krlberg.dev/",
        icon: GlobeIcon,
        printLabel: "krlberg.dev",
      },
      {
        name: "GitHub",
        url: "https://github.com/Krlberg",
        icon: GitHubIcon,
        printLabel: "github.com/Krlberg",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kirillrybkov/",
        icon: LinkedInIcon,
        printLabel: "linkedin.com/in/kirillrybkov",
      },
    ],
  },

  education: {
    university: RESUME_DATA.education.university,
    secondary: {
      ...RESUME_DATA.education.secondary,
      summary:
        "A-Levels: Russian A*, Extended Project A*, Mathematics A, Physics A, Computer Science A",
    },
  },
};
