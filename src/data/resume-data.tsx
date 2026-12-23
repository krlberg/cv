import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { SendIcon } from "lucide-react";

/**
 * House style: standard sentence case for copy, proper nouns and product names
 * written the way their owners write them, acronyms uppercase. Everything is
 * rendered as authored; there is no CSS text-transform.
 */
export const RESUME_DATA = {
  name: "Kirill Rybkov",
  initials: "KR",
  locations: [
    {
      label: "🇳🇱 Enschede, Netherlands",
      url: "https://www.google.com/maps/place/Enschede",
    },
  ],
  about:
    "Second-year Bachelor Advanced Technology student at the University of Twente. Wrote my first code on an Arduino at 10 and won my first blockchain hackathon at 14. Now Chief of Software at RISE and co-founder of Risk on Radar.",
  avatarUrl: "./image.png",
  contact: {
    email: "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/Krlberg",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kirillrybkov/",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://x.com/krlberg",
        icon: XIcon,
      },
      {
        name: "Telegram",
        url: "https://t.me/krlberg",
        icon: SendIcon,
      },
    ],
  },

  skillCategories: [
    {
      id: "software",
      title: "Programming and tools",
      skills: [
        { label: "Python", url: "https://www.python.org/" },
        { label: "C/C++", url: "https://isocpp.org/" },
        {
          label: "MATLAB",
          url: "https://www.mathworks.com/products/matlab.html",
        },
        { label: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
        { label: "Git", url: "https://github.com/Krlberg" },
        {
          label: "Claude Code",
          url: "https://www.claude.com/product/claude-code",
        },
      ],
    },
    {
      id: "robotics",
      title: "Robotics and embedded",
      skills: [
        { label: "F Prime", url: "https://fprime.jpl.nasa.gov/" },
        { label: "Arduino/ESP32", url: "https://www.arduino.cc/" },
        { label: "Raspberry Pi", url: "https://www.raspberrypi.com/" },
        {
          label: "IMU sensing",
          url: "https://en.wikipedia.org/wiki/Inertial_measurement_unit",
        },
        {
          label: "PID control",
          url: "https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller",
        },
        {
          label: "Simulink",
          url: "https://www.mathworks.com/products/simulink.html",
        },
        {
          label: "RC electronics",
          url: "https://en.wikipedia.org/wiki/Electronic_speed_control",
        },
      ],
    },
    {
      id: "ml",
      title: "Machine learning",
      skills: [
        {
          label: "LLM extraction pipelines (LangExtract)",
          url: "https://github.com/google/langextract",
        },
        {
          label: "NLP",
          url: "https://en.wikipedia.org/wiki/Natural_language_processing",
        },
      ],
    },
    {
      id: "mechanical",
      title: "CAD and fabrication",
      skills: [
        { label: "Onshape", url: "https://www.onshape.com/en/" },
        { label: "SolidWorks", url: "https://www.solidworks.com/" },
        { label: "KiCad", url: "https://www.kicad.org/" },
        {
          label: "3D printing",
          url: "https://en.wikipedia.org/wiki/3D_printing",
        },
      ],
    },
    {
      id: "blockchain",
      title: "Blockchain (smart contracts)",
      skills: [
        { label: "Solidity", url: "https://soliditylang.org/" },
        { label: "Foundry", url: "https://www.getfoundry.sh/" },
        { label: "Viem", url: "https://v1.viem.sh/docs/getting-started.html" },
      ],
    },
  ],

  // CEFR levels. Spanish is B1 except spoken production and writing (A2).
  languages: ["Russian (native)", "English (C2)", "Spanish (A2-B1)"],

  // Reverse-chronological by start date.
  work: [
    {
      company: "RISE",
      link: "https://www.riseteam.nl/",
      badges: ["C++", "F Prime"],
      title: "Chief of Software",
      start: "Sep 2026",
      end: undefined,
      // Facts from enos-fsw (FlightMain, FlightConfig). The sensors are still
      // simulated, so this describes the flight logic, not a flown rocket.
      description:
        "I lead the software for ENOS, the RISE student rocketry team's rocket for the European Rocketry Challenge (EuRoC), and wrote its flight state machine in C++ on NASA's F Prime framework. It takes the rocket from safe and armed through launch, burnout and apogee to both parachute deployments and landing, with a backup trigger for every stage.",
    },
    {
      company: "Risk on Radar",
      link: "https://riskonradar.com",
      articleLink: "https://www.linkedin.com/company/riskonradar/",
      articleLabel: "LinkedIn",
      badges: [
        "Python",
        "LLMs",
        "NLP",
        "Evaluation",
        "Entrepreneurship",
        "FMEA",
        "Reliability",
      ],
      title: "Co-founder & CTO",
      start: "Apr 2026",
      end: undefined,
      description:
        "A reliability platform that turns scattered knowledge on why engineered parts fail into a living failure database for FMEA and root-cause analysis. As CTO I designed the app's architecture and built the LangExtract-based LLM pipeline that pulls failures from research papers and checks every quote by code, plus an evaluation harness that scores it on 30 papers against an adjudicated, quote-verified reference table.",
    },
    {
      company: "Lattic3",
      link: "https://lattic3.xyz",
      articleLink: "https://www.radixdlt.com/blog/meet-the-project-lattic3",
      articleLabel: "Radix feature",
      badges: ["Blockchain", "DeFi", "Leverage", "Flash loans"],
      title: "Co-founder, strategy design",
      start: "Oct 2024",
      end: "Aug 2025",
      description:
        "Started as Radish, our 2nd place project at EBC10, and grew into a decentralised finance app on the Radix blockchain that turns leveraged lending into one click. I designed the strategy behind its Yield Multiplier: a looping position that multiplies lending returns, opened in a single transaction with a flash loan. My co-founder wrote the smart contracts (programs that run on the blockchain). We received $20k in Radix grants and launched it across 18 asset pairs.",
    },
  ],

  engineeringProjects: [
    {
      company: "Ball-on-seesaw cascade control",
      link: undefined,
      badges: ["ESP32", "PID", "Control", "LLM agent"],
      title: "University team project",
      start: "",
      end: "",
      description: (
        <p>
          Cascade PID control on an ESP32-S3 that moves a ping-pong ball 20 cm
          along a seesaw and settles it within 5 s. The controller designed on
          paper met the spec in only 3 of 10 rig runs, and hand-tuning proved
          inefficient, so we built a test harness where an LLM agent, as a
          black-box optimiser, tuned the parameters from each new rig result.
          After about 650 runs, 10 of 10 met the spec, with mean settling time
          down about 50% and overshoot about 40%.
        </p>
      ),
    },
    {
      company: "Active suspension system",
      link: "https://github.com/Krlberg/active-suspension",
      badges: ["Arduino", "IMU", "PID", "CAD", "3D printing"],
      title: "A-Level Extended Project, graded A*",
      start: "",
      end: "",
      description: (
        <p>
          Active suspension system for a 1/10 off-road RC car that keeps it
          from rolling over or losing traction on uneven ground. An Arduino Nano
          reads the tilt from an MPU6050 IMU, and a PID controller I wrote in
          C++ drives servos that shift the car&apos;s centre of mass. I designed
          and 3D printed the linkages and mounts, then tuned it on rough terrain.
        </p>
      ),
    },
    {
      company: "Autonomous fire detection aircraft",
      link: undefined,
      badges: ["UAV", "Flight controller", "GPS", "Raspberry Pi"],
      title: "High school team project",
      start: "",
      end: "",
      description: (
        <p>
          Fixed-wing drone designed to spot wildfires early in Catalonia. I was
          in charge of the electronics and the build, which meant wiring up the
          SpeedyBee flight controller, power system, GPS, receiver and a
          Raspberry Pi, and fitting it all into the airframe.
        </p>
      ),
    },
    {
      company: "Piezoelectric accelerometer",
      link: "https://drive.google.com/file/d/12hf3-xHmd9VUs-cSkcsxMcEc7xe-uF2a/view?usp=sharing",
      badges: ["Charge amplifier", "Arduino", "Signal conditioning"],
      title: "University team project",
      start: "",
      end: "",
      description: (
        <p>
          An accelerometer for measuring subwoofer vibrations, built from a piezo ring and a brass mass inside a 3D
          printed housing. I worked on the electronics and software. The piezo
          only gives off a tiny charge, so I used a charge amplifier to turn it
          into a voltage, biased to 2.5 V so it fits the Arduino&apos;s 0 to 5 V
          input and filtered to the subwoofer&apos;s frequency range. We then
          calibrated it on a shaker against a reference accelerometer.
        </p>
      ),
    },
  ],

  events: [
    {
      company: "Y Combinator Startup School",
      link: "https://events.ycombinator.com/startup-school-2026",
      badges: [],
      title: "San Francisco, United States",
      start: "Jul 2026",
      end: "Jul 2026",
      description:
        "Selected from 30,000+ applicants for Y Combinator's two-day founder event: founder talks and networking.",
    },
  ],

  education: {
    university: {
      school: "University of Twente",
      schoolUrl: "https://www.utwente.nl/en/",
      degree: "Bachelor of Science in Advanced Technology",
      degreeUrl:
        "https://www.utwente.nl/en/education/bachelor/programmes/advanced-technology/",
      start: "Sep 2025",
      end: "Sep 2028",
      gpa: "7.42 / 10 (preliminary)",
      summary: "Elective module: Systems and Control (SysCo)",
      courseGroups: [],
    },
    secondary: {
      school: "The British School of Barcelona",
      schoolUrl: "https://www.britishschoolbarcelona.com/",
      degree: "A-Levels and IGCSE",
      degreeUrl: "",
      start: "Sep 2021",
      end: "Jun 2025",
      summary:
        "A-Levels: Russian A*, Extended Project Qualification A*, Mathematics A, Physics A, Computer Science A",
      courseGroups: [],
    },
  },

  /**
   * Courses grouped by discipline rather than by year or semester. Completed
   * entries come from the transcript of records; the rest from the 2025-2026
   * AT programme curriculum. Grades are deliberately not stored here.
   *
   * Descriptions are my own one-line summaries, not official UT text: Osiris
   * is client-rendered with no public API, so nothing could be sourced
   * verbatim. Correct anything that reads wrong.
   */
  curriculum: {
    totalCredits: 180,
    completedCredits: 60,
    disciplines: [
      {
        id: "maths",
        title: "Mathematics & computation",
        blurb: "The analytical backbone, and the numerical tools built on it.",
        courses: [
          {
            name: "Calculus 1",
            ec: 4,
            done: true,
            desc: "Limits, differentiation, integration and series in one variable.",
          },
          {
            name: "Calculus 2",
            ec: 4,
            done: true,
            desc: "Multivariable calculus: partial derivatives, multiple integrals, vector fields.",
          },
          {
            name: "Linear Algebra",
            ec: 3,
            done: true,
            desc: "Vectors, matrices, eigenvalues and linear transformations.",
          },
          {
            name: "Error Analysis & Programming Skills",
            ec: 3,
            done: true,
            desc: "Measurement uncertainty and error propagation, taught alongside MATLAB.",
          },
          {
            name: "Statistics for Engineers",
            ec: 3,
            done: false,
            desc: "Probability, distributions, hypothesis testing and regression.",
          },
          {
            name: "Finite Element Methods",
            ec: 4,
            done: false,
            desc: "Numerical solution of field and structural problems by discretisation.",
          },
          {
            name: "Machine Learning",
            ec: 3,
            done: false,
            desc: "Supervised and unsupervised learning applied to engineering data.",
          },
          {
            name: "Computational Thinking",
            ec: 4,
            done: false,
            desc: "Chosen elective: decomposing problems into algorithms and data structures.",
          },
        ],
      },
      {
        id: "mechanics",
        title: "Mechanics & dynamics",
        blurb: "How bodies move and how systems respond over time.",
        courses: [
          {
            name: "Mechanics",
            ec: 4,
            done: true,
            desc: "Statics and dynamics of rigid bodies: forces, moments, motion.",
          },
          {
            name: "Mechanics Lab",
            ec: 4,
            done: true,
            desc: "Experimental verification of mechanics theory in the lab.",
          },
          {
            name: "System Dynamics 1",
            ec: 3,
            done: true,
            desc: "Modelling dynamic systems and their response in the time domain.",
          },
          {
            name: "System Dynamics 2",
            ec: 4,
            done: true,
            desc: "Frequency-domain analysis, transfer functions and feedback.",
          },
          {
            name: "System Dynamics 3",
            ec: 4,
            done: false,
            desc: "Continues System Dynamics 1 and 2: modelling and validating physical systems.",
          },
        ],
      },
      {
        id: "signals",
        title: "Signals & modelling",
        blurb: "Describing systems well enough to predict what they will do.",
        courses: [
          {
            name: "Signals",
            ec: 4,
            done: false,
            desc: "Continuous and discrete signals, Fourier analysis, sampling and filtering.",
          },
          {
            name: "Engineering System Dynamics",
            ec: 5,
            done: false,
            desc: "Systems and Control module: modelling multi-domain dynamic systems.",
          },
          {
            name: "Control Engineering",
            ec: 5,
            done: false,
            desc: "Systems and Control module: feedback design, stability and controller tuning.",
          },
        ],
      },
      {
        id: "electronics",
        title: "Electronics & fields",
        blurb: "Circuits, measurement, and the electromagnetics underneath.",
        courses: [
          {
            name: "Basic Electronics and Instrumentation",
            ec: 4,
            done: true,
            desc: "Analogue circuits, op-amps, and turning sensor output into measurement.",
          },
          {
            name: "Electro- and Magnetostatics",
            ec: 5,
            done: false,
            desc: "Static electric and magnetic fields; Maxwell in the steady state.",
          },
          {
            name: "Electro- and Magnetodynamics",
            ec: 3,
            done: false,
            desc: "Time-varying fields, waves and propagation.",
          },
        ],
      },
      {
        id: "materials",
        title: "Materials & physics",
        blurb: "What materials are made of, how they behave, why they fail.",
        courses: [
          {
            name: "Structures and Properties of Materials",
            ec: 3,
            done: true,
            desc: "Crystal structure, defects, and how microstructure sets mechanical behaviour.",
          },
          {
            name: "Properties of Polymer Materials",
            ec: 3,
            done: true,
            desc: "Polymer chains, thermal transitions and viscoelastic response.",
          },
          {
            name: "Quantum Matter and Devices",
            ec: 4,
            done: true,
            desc: "Quantum mechanics applied to semiconductors and solid-state devices.",
          },
          {
            name: "Classical Thermodynamics",
            ec: 4,
            done: true,
            desc: "Energy, entropy, and the laws governing heat and work.",
          },
          {
            name: "Diffraction Lab",
            ec: 1,
            done: true,
            desc: "Diffraction methods for determining crystal structure.",
          },
        ],
      },
      {
        id: "projects",
        title: "Projects",
        blurb: "The build-something-and-defend-it half of the degree.",
        courses: [
          {
            name: "Project Accelerometer",
            ec: 4,
            done: true,
            desc: "The piezoelectric accelerometer build listed under engineering projects above.",
          },
          {
            name: "Project Energy Transition",
            ec: 6,
            done: true,
            desc: "Semester project on sustainable energy systems and their trade-offs.",
          },
          {
            name: "Project SMS",
            ec: 3,
            done: false,
            desc: "Signals, models and systems applied in a design project.",
          },
          {
            name: "Project Antenna",
            ec: 3,
            done: false,
            desc: "Design, simulation and measurement of an antenna.",
          },
          {
            name: "Project Systems and Control",
            ec: 5,
            done: false,
            desc: "Systems and Control module: designing and validating a controlled system.",
          },
          {
            name: "Preparation Bachelor Assignment",
            ec: 3,
            done: false,
            desc: "Scoping and planning the final bachelor project.",
          },
          {
            name: "BSc Assignment",
            ec: 0,
            done: false,
            desc: "The final project, assessed on scientific/design work, communication and process.",
          },
        ],
      },
      {
        id: "context",
        title: "Engineering in context",
        blurb: "The strand on impact, ethics, and turning work into product.",
        courses: [
          {
            name: "Challenges in Science and Engineering 1",
            ec: 2,
            done: true,
            desc: "Engineering in societal context: ethics, impact, professional practice.",
          },
          {
            name: "Challenges in Science & Engineering 2",
            ec: 1,
            done: false,
            desc: "Continuation of the engineering-in-context strand.",
          },
          {
            name: "Entrepreneurship & Innovation Management",
            ec: 6,
            done: false,
            desc: "Taking a technical idea toward a viable product and business.",
          },
        ],
      },
    ],
  },
  hackathons: [
    {
      hackathon: "ETHLisbon 2022",
      hackathonUrl: "https://taikai.network/ethlisbon/hackathons/ethlisbon-2022",
      projectName: "Lekker Finance",
      projectUrl:
        "https://taikai.network/ethlisbon/hackathons/ethlisbon-2022/projects/cl9tpj350446301zcoiepyje5/idea",
      achievement: "Finalist | $10k",
      teamSize: 4,
      role: "Design",
      description:
        "One-click leveraged trading. Positions that used to take several transactions open in a single one.",
      techStack: ["Euler", "Sommelier Finance", "DeFi", "Leverage"],
    },
    {
      hackathon: "EBC10 Radix",
      hackathonUrl: "https://eblockchainconvention.com/hackathon/",
      projectName: "Radish (later Lattic3)",
      projectUrl: "https://github.com/Lattic3-RDX/lending-dapp",
      achievement: "2nd place | $5k",
      teamSize: 2,
      role: "Frontend",
      description:
        "A lending app on the Radix blockchain where users combine several assets as collateral for a loan.",
      techStack: ["Next.js", "Radix", "Lending"],
    },
    {
      hackathon: "LUKSO BuildUP #2",
      hackathonUrl:
        "https://medium.com/lukso/buildup-2-hackathon-winners-0f784793bc43",
      projectName: "LUKSO Lending Protocol",
      projectUrl: "https://llp-woad.vercel.app/",
      achievement: "3rd place | 5k€",
      teamSize: 1,
      role: "Full stack",
      description:
        "An early lending app on the LUKSO blockchain. Users lock up its coin and borrow a dollar-priced one against it.",
      techStack: ["Solidity", "LUKSO", "Lending"],
    },
    {
      hackathon: "xStocks Cannes",
      hackathonUrl: "https://xstocks-market-open.devpost.com/",
      projectName: "Paragon",
      projectUrl: "https://devpost.com/software/paragon-h8isc4",
      achievement: "Discretionary prize | $3.3k",
      teamSize: 3,
      role: "Full stack",
      description:
        "Leveraged stock trading on the Ink blockchain. Leverage floats between 2x and 5x, with no forced liquidations.",
      techStack: ["Solidity", "TypeScript", "Full stack"],
    },
    {
      hackathon: "ETHOxford 2025",
      hackathonUrl: "https://dorahacks.io/hackathon/eth-oxford-2025",
      projectName: "Protein Mango",
      projectUrl: "https://dorahacks.io/buidl/22626",
      achievement: "Flare bounties | $3k",
      teamSize: 3,
      role: "Frontend",
      description:
        "Earthquake insurance that checks each claim against earthquake data and pays out immediately.",
      techStack: ["Flare", "Mina"],
    },
    {
      hackathon: "ETHGlobal Road to Web3",
      hackathonUrl: "https://ethglobal.com/events/roadtoweb3",
      projectName: "The Loan Stream",
      projectUrl: "https://ethglobal.com/showcase/the-loan-stream-vp2cc",
      achievement: "Bounties | $2.8k",
      teamSize: 4,
      role: "Design, frontend",
      description:
        "Loans against crypto holdings, paid out as a continuous per-second stream instead of a lump sum.",
      techStack: ["Superfluid", "Chainlink", "Uniswap"],
    },
    {
      hackathon: "Chainlink Hacker House 2023",
      hackathonUrl:
        "https://taikai.network/chainlink/hackathons/hackerhouse-sc23",
      projectName: "DecentPort",
      projectUrl:
        "https://taikai.network/chainlink/hackathons/hackerhouse-sc23/projects/cln77ho7m004bvx0108a91vv1/idea",
      achievement: "2nd place | $2.5k",
      teamSize: 2,
      role: "Solidity",
      description:
        "A blockchain game where players build and upgrade a sea port by trading, with provably random rewards.",
      techStack: ["Solidity", "Chainlink VRF"],
    },
    {
      hackathon: "ETHGlobal Brussels",
      hackathonUrl: "https://ethglobal.com/events/brussels",
      projectName: "Scrbl",
      projectUrl: "https://ethglobal.com/showcase/scrbl-6d9uh",
      achievement: "Worldcoin pool prize",
      teamSize: 3,
      role: "Solidity",
      description:
        "Loans backed by a verified identity. A credit score tied to it lets borrowers put up less collateral.",
      techStack: ["Pyth", "Chainlink", "World ID"],
    },
    {
      hackathon: "ETHGlobal HackMoney 2026",
      hackathonUrl: "https://ethglobal.com/events/hackmoney2026",
      projectName: "Oshio",
      projectUrl: "https://ethglobal.com/showcase/oshio-99nv7",
      achievement: "Sui bounty | $1k",
      teamSize: 1,
      role: "Full stack",
      description:
        "A simpler margin-trading app on the Sui blockchain. One screen to open a position, with the risk shown before confirming.",
      techStack: ["Sui", "Pyth", "Next.js"],
    },
    {
      hackathon: "Chainlink Convergence",
      hackathonUrl: "https://chain.link/hackathon",
      projectName: "Aletheia",
      projectUrl: "https://aletheia-gilt.vercel.app",
      achievement: "World ID prize | $500",
      teamSize: 1,
      role: "Full stack",
      description:
        "Prediction markets settled by AI. Several models must agree on each result, and only verified humans can open a market.",
      techStack: ["Tenderly", "Chainlink CRE", "World ID"],
    },
  ],
} as const;
