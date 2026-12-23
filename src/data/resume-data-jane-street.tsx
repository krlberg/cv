import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { RESUME_DATA } from "./resume-data";

/**
 * The Jane Street (SEE, London 2027) cut of RESUME_DATA. Anything not
 * overridden here is shared with the site, so name, location and photo stay in
 * one place. Same house style as resume-data.tsx.
 */
export const JANE_STREET_RESUME_DATA = {
  ...RESUME_DATA,
  contact: {
    email: "",
    social: [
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
    university: {
      ...RESUME_DATA.education.university,
      summary: "Maths: Calculus 2 (8.0), Calculus 1 (6.5), Linear Algebra",
    },
    secondary: {
      ...RESUME_DATA.education.secondary,
      summary: "Maths A, Physics A, Computer Science A, Russian A*, EPQ A*",
    },
  },

  skillCategories: [
    {
      id: "languages",
      title: "Languages",
      skills: [
        { label: "C++", url: "https://isocpp.org/" },
        { label: "Python", url: "https://www.python.org/" },
        { label: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
        { label: "Solidity", url: "https://soliditylang.org/" },
        {
          label: "MATLAB",
          url: "https://www.mathworks.com/products/matlab.html",
        },
      ],
    },
    {
      id: "defi",
      title: "DeFi",
      skills: [
        { label: "Foundry", url: "https://www.getfoundry.sh/" },
        { label: "Viem", url: "https://v1.viem.sh/docs/getting-started.html" },
        { label: "Radix", url: "https://docs.radixdlt.com/" },
        { label: "Pyth", url: "https://www.pyth.network/" },
        { label: "Chainlink", url: "https://chain.link/" },
      ],
    },
    {
      id: "hardware",
      title: "Hardware",
      skills: [
        { label: "Arduino", url: "https://www.arduino.cc/" },
        {
          label: "ESP32",
          url: "https://www.espressif.com/en/products/socs/esp32",
        },
        {
          label: "Signal conditioning",
          url: "https://en.wikipedia.org/wiki/Signal_conditioning",
        },
        { label: "KiCad", url: "https://www.kicad.org/" },
        { label: "SolidWorks", url: "https://www.solidworks.com/" },
        {
          label: "Simulink",
          url: "https://www.mathworks.com/products/simulink.html",
        },
      ],
    },
  ],

  work: [
    {
      company: "RISE",
      link: "https://www.riseteam.nl/",
      badges: ["C++", "F Prime", "State machines"],
      title: "Software Chief, ENOS flight program",
      start: "Sep 2026",
      end: undefined,
      description:
        "Building the C++ flight state machine on NASA's F Prime for ENOS, RISE's rocket for the European Rocketry Challenge (EuRoC): SAFE → ARMED → powered ascent → coast → drogue and main descent → landed. ARM is only accepted with the hardware arm line high and the launch breakwire intact, and launch is detected from the breakwire with a debounced accelerometer backup.",
    },
    {
      company: "Risk on Radar",
      link: "https://riskonradar.com",
      articleLink: "https://www.linkedin.com/company/riskonradar/",
      articleLabel: "LinkedIn",
      badges: ["LLM pipelines", "PostgreSQL", "FMEA"],
      title: "Co-founder & CTO",
      start: "Apr 2026",
      end: undefined,
      description:
        "Turns scattered research on why engineered parts fail into one FMEA database. I'm building the LLM pipeline (prompted, no fine-tuning) that pulls failure-analysis papers from OpenAlex, extracts failure modes, causes, effects and controls as typed claims, drops any claim whose quoted evidence isn't verbatim in the source, and links the rest to a component taxonomy. An eval harness compares models and prompts on verified-claim rate and cost per paper.",
    },
    {
      company: "Lattic3",
      link: "https://lattic3.xyz",
      articleLink: "https://www.radixdlt.com/blog/meet-the-project-lattic3",
      articleLabel: "Radix feature",
      badges: ["Leverage", "Flash loans", "Python"],
      title: "Co-founder, strategy design",
      start: "Oct 2024",
      end: "Aug 2025",
      description:
        "I designed the financial strategy behind the Yield Multiplier, a leveraged lending position on Weft and Root Finance opened in one atomic transaction: flash-borrow the supply asset, deposit it with the user's funds, borrow the debt asset and swap it back to repay the loan. I worked out the rebalancing (supply = equity × L, debt = equity × (L − 1)), the leverage cap 1 / (1 − 0.95 × LTV), net APY = L × r_supply − (L − 1) × r_borrow, and health-ratio alerts ahead of the lender's own liquidation. Funded by $20k in Radix grants and live on mainnet across 18 asset pairs. I also wrote a Python simulator for a delta-neutral carry trade we explored: lend XRD on Root Finance, short it on Surge's perps at 3×, and earn lending APY plus funding.",
    },
  ],

  // The fire detection drone is left out: mostly wiring, little to discuss.
  // The seesaw is left out too, to hold the two pages as sent.
  // The accelerometer is reworded tighter so the whole thing holds two pages.
  engineeringProjects: [
    {
      company: "Global currency index",
      link: undefined,
      badges: ["Python", "FX", "Statistics"],
      title: "Personal project, A-Levels",
      start: "",
      end: "",
      description:
        "Python study of a stablecoin pegged to every currency instead of the dollar. The index's value in a currency is the reciprocal of the geometric mean of that currency's rates against all others (≈ $0.06), so COP/USD-sized rates don't swamp USD/EUR. Over time it lost value against USD, EUR and GBP.",
    },
    ...RESUME_DATA.engineeringProjects
      .filter(
        (project) =>
          project.company !== "Autonomous fire detection aircraft" &&
          project.company !== "Ball-on-seesaw cascade control",
      )
      .map((project) =>
        project.company === "Piezoelectric accelerometer"
          ? {
              ...project,
              description: (
                <p>
                  A subwoofer accelerometer: a piezo ring and brass mass in a 3D
                  printed housing. I did the electronics and software. A charge
                  amplifier turns the piezo&apos;s tiny charge into a voltage,
                  biased to 2.5 V for the Arduino&apos;s 0 to 5 V input and
                  filtered to the subwoofer&apos;s band, then calibrated on a
                  shaker against a reference accelerometer.
                </p>
              ),
            }
          : project,
      ),
  ],

  hackathonCount: "15+ hackathons",
  // Ordered by technical depth rather than prize. Amounts are what we won.
  // LUKSO and Protein Mango are left out: small, or frontend-only for me.
  hackathons: [
    {
      hackathon: "ETHGlobal ETHOnline 2026",
      hackathonUrl: "https://ethglobal.com/events/ethonline2026",
      projectName: "Strikeline",
      projectUrl: "https://github.com/krlberg/strikeline",
      achievement: "Solo",
      teamSize: 1,
      role: "Solo",
      description:
        "Covered calls on 1inch Aqua: each offer is an RMM-01 pricing curve replicating long spot plus a short call, so time decay widens the spread with no transaction, and one wallet can back many offers without owing more than it holds. 147 tests.",
      techStack: ["Solidity", "Options", "1inch Aqua"],
    },
    {
      hackathon: "xStocks EthCC 2026",
      hackathonUrl: "https://xstocks-market-open.devpost.com/",
      projectName: "Paragon",
      projectUrl: "https://devpost.com/software/paragon-h8isc4",
      achievement: "Standout idea | $3.3k",
      teamSize: 2,
      role: "Vault accounting",
      description:
        "Leveraged equities without liquidations. Each tokenised SPY/QQQ pool is split into a stablecoin (the debt) and a leveraged token (the residual equity), so leverage floats between 2× and 5× instead of anyone being margin-called. Fees and a stability pool defend a 125% collateral ratio sized from QQQ's 99.9% one-day VaR. I wrote the vault's mint and redeem accounting.",
      techStack: ["Solidity", "Foundry", "VaR", "Ink"],
    },
    {
      hackathon: "EBC10 Radix",
      hackathonUrl: "https://eblockchainconvention.com/hackathon/",
      projectName: "Radish (later Lattic3)",
      projectUrl: "https://github.com/Lattic3-RDX/lending-dapp",
      achievement: "2nd place | $5k",
      teamSize: 2,
      role: "Lead contributor",
      description:
        "Multi-collateral money market on Radix. Positions are NFT badges, supply and debt are tracked as shares with time-accrued interest, and any borrow or withdrawal that would leave collateral value below debt reverts. Lead contributor; it became Lattic3.",
      techStack: ["Scrypto", "Radix", "Lending"],
    },
    {
      hackathon: "ETHGlobal HackMoney 2026",
      hackathonUrl: "https://ethglobal.com/events/hackmoney2026",
      projectName: "Ōshio",
      projectUrl: "https://ethglobal.com/showcase/oshio-99nv7",
      achievement: "Sui notable project | $1k",
      teamSize: 1,
      role: "Solo",
      description:
        "Margin trading on Sui's DeepBook V3 order book: long or short SUI, DEEP and WAL with leverage. Risk ratio, liquidation price and borrow cost are computed client-side from simulated on-chain state and streamed Pyth prices. Solo build.",
      techStack: ["Sui", "DeepBook", "Pyth", "TypeScript"],
    },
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
        "Tokenised leveraged positions on Euler. A flash swap sources the borrowed asset, so deposit, borrow and swap settle in one transaction instead of a manual loop. Each position is an ERC-20, with a Sommelier vault adaptor so strategies can hold them.",
      techStack: ["Euler", "Sommelier", "Flash swaps"],
    },
    {
      hackathon: "ETHGlobal Road to Web3",
      hackathonUrl: "https://ethglobal.com/events/roadtoweb3",
      projectName: "Thels",
      projectUrl: "https://ethglobal.com/showcase/the-loan-stream-vp2cc",
      achievement: "Superfluid best overall + 3 prizes",
      teamSize: 4,
      role: "Liquidations",
      description:
        "Borrow against a DAO treasury as a per-second payment stream. Chainlink-priced collateral backs USDC flows via Superfluid, with the whole stream booked as debt up front plus a fee and buffer. I worked on liquidations via Uniswap V3.",
      techStack: ["Solidity", "Superfluid", "Chainlink", "Uniswap V3"],
    },
    {
      hackathon: "Chainlink Convergence",
      hackathonUrl: "https://chain.link/hackathon",
      projectName: "Aletheia",
      projectUrl: "https://aletheia-gilt.vercel.app",
      achievement: "3rd, World ID | $500",
      teamSize: 1,
      role: "Solo",
      description:
        "Parimutuel prediction markets, where winners split the losing pool pro rata. Chainlink CRE workflows use multi-LLM consensus to vet new questions and resolve expired markets on-chain, and World ID limits market creation to unique humans. Solo build.",
      techStack: ["Chainlink CRE", "World ID", "Solidity"],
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
        "Under-collateralised lending. A World ID-bound credit score sets the collateral (10–80%) and APR (10–50%); loans sit in an escrow wallet that can only trade on whitelisted DEXs and is unwound if health drops 10 points. I built the pricing, health and scoring logic.",
      techStack: ["Solidity", "Pyth", "World ID"],
    },
  ],
} as const;
