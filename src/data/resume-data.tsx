import { GitHubIcon } from "../components/icons/GitHubIcon";
import { LinkedInIcon } from "../components/icons/LinkedInIcon";

export const RESUME_DATA = {
  name: "German Cruz",
  initials: "GC",
  // Change this one line when a custom domain is connected in Vercel.
  siteUrl: "https://resume-nextjs-three.vercel.app",
  location: "San Leandro, CA",
  locationLink: "https://www.google.com/maps/place/San+Leandro,+CA",
  about:
    "Hands-on desktop support and IT specialist with 3+ years supporting Windows, macOS and Linux endpoints in robotics, autonomous-vehicle, municipal and multi-company environments.",
  openTo:
    "Open to IT support, endpoint and robotics technician roles. U.S. citizen, open to remote work and relocation.",
  avatarUrl: "https://avatars.githubusercontent.com/u/19968028?v=4",
  contact: {
    // Set in Vercel project settings (CONTACT_EMAIL, CONTACT_TEL) so they
    // stay off the public repository. Without them, the site hides them.
    email: process.env.CONTACT_EMAIL ?? "",
    tel: process.env.CONTACT_TEL ?? "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/GermanCruz",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/german-cruz-01b06a2a7/",
        icon: LinkedInIcon,
      },
    ],
  },
  results: [
    {
      text: "30% less downtime on live robot data collection",
      company: "Tesla (Optimus Robotics)",
    },
    {
      text: "More than 100 city computers refreshed",
      company: "City of San Leandro via Robert Half",
    },
        {
      text: "1st place, Best App/Website, $1,000 prize (2016)",
      company: "PaveMyPath, a site that helps students plan their next steps after school",
    },
  ],
  certifications: [
    {
      name: "CompTIA Security+ CE",
      status: "Active",
    },
  ],
  education: [
    {
      school: "Arroyo High School",
      degree: "High School Diploma",
      start: "",
      end: "2017",
    },
  ],
  work: [
    {
      company: "Confidential Robotics Startup",
      link: "",
      badges: ["Robotics / Teleoperations Technician"],
      title: "Contract",
      logo: "",
      start: "2026",
      end: "2026",
      bullets: [
        "Troubleshot robotic teleoperation stations, diagnosing encoder, servo, camera and gripper control issues during data collection.",
        "Isolated hardware faults with component swaps, cable replacement, continuity testing and launch and preflight error messages.",
        "Documented station readiness, repairs and replacement-part needs for shift handoffs.",
      ],
    },
    {
      company: "TEKsystems for Apple",
      link: "https://www.teksystems.com/",
      badges: ["Data Collection Operator"],
      title: "Contract",
      logo: "",
      start: "2026",
      end: "2026",
      bullets: [
        "Prepared, configured and maintained specialized field hardware, mobile equipment and peripherals for scheduled operations.",
        "Diagnosed hardware, software and connectivity issues and escalated unresolved incidents with clear documentation.",
      ],
    },
    {
      company: "NVIDIA",
      link: "https://www.nvidia.com/",
      badges: ["Autonomous Vehicle Linux Developer"],
      title: "Contract",
      logo: "",
      start: "2026",
      end: "2026",
      bullets: [
        "Supported Linux-based autonomous-vehicle systems, troubleshooting OS, hardware and network issues involving DHCP, DNS and static IP configuration.",
        "Configured and validated systems, peripherals and test equipment with operations and engineering teams.",
      ],
    },
    {
      company: "Cognizant",
      link: "https://www.cognizant.com/us/en",
      badges: ["Technical Field Specialist"],
      title: "Contract",
      logo: "",
      start: "2025",
      end: "2026",
      bullets: [
        "Installed, configured and troubleshot applications, mobile devices and development hardware for technical field programs.",
        "Worked with engineering and support teams to diagnose issues, validate fixes and write detailed technical reports.",
      ],
    },
    {
      company: "Tesla (Optimus Robotics)",
      link: "https://www.tesla.com/",
      badges: ["Data Collection Operator"],
      title: "Full-Time",
      logo: "",
      start: "2025",
      end: "2025",
      bullets: [
        "Led structured troubleshooting during live robotics operations, working with engineering on root causes.",
        "Improved data-ingestion performance by 15% through hardware deployment standards and documented process improvements.",
        "Trained users on hardware and software procedures.",
      ],
    },
    {
      company: "Bay Seal Company",
      link: "https://www.bayseal.com/",
      badges: ["IT Specialist"],
      title: "Full-Time",
      logo: "",
      start: "2024",
      end: "2025",
      bullets: [
        "Supported users across four companies in Windows, Microsoft 365 and Google Workspace, and administered ERP and shipping software.",
        "Built a Dell Image Assist process for Windows 11 deployments and supported Active Directory, Group Policy and VMware.",
        "Owned issues from discovery to resolution, reducing system-related downtime by 50%.",
        "Set up a conference room AV system, from buying the cameras and TV to configuring it.",
      ],
    },
    {
      company: "City of San Leandro via Robert Half",
      link: "https://www.roberthalf.com/us/en",
      badges: ["IT Technician"],
      title: "Contract",
      logo: "",
      start: "2023",
      end: "2024",
      bullets: [
        "Coordinated workstation deployment, configuration and user handoff across city departments.",
        "Resolved desktop, printer, scanner, driver and network issues in person, including for public-safety staff.",
      ],
    },
    {
      company: "Renascent Technologies",
      link: "",
      badges: ["IT Support Engineer"],
      title: "Full-Time - Hybrid",
      logo: "",
      start: "2022",
      end: "2023",
      bullets: [
        "Delivered white-glove support for Windows, macOS and Ubuntu endpoints.",
        "Helped administer Okta and automated repetitive tasks with Okta Workflows and PowerShell.",
        "Used Kandji to enroll and manage Macs and deploy apps, settings and policies.",
      ],
    },
  ],
  earlierWork:
    "Earlier: Mobile Expert at T-Mobile USA (2018 - 2022) and Web Development Intern at Alameda County ITD (2016 - 2017).",
  skills: [
    "Okta",
    "Kandji",
    "Microsoft 365",
    "Active Directory",
    "Windows, macOS and Linux",
    "Imaging and deployment",
    "PowerShell",
    "Networking (DHCP, DNS, VLANs)",
    "Robotics hardware",
    "Bilingual English and Spanish",
  ],
  // Blog posts, newest first. Add one line per post.
  blog: [
    {
      title: "Auto-close browser tabs with an iOS Shortcut",
      href: "https://medium.com/p/2e25e1729b36",
    },
  ],
  projects: [
    {
      title: "Home lab",
      techStack: ["Ubuntu", "Tailscale", "Networking"],
      description:
        "An Ubuntu server on a Mac mini with a Tailscale-only private network, built to work behind cellular home internet with no public IP. In progress.",
    },
    {
      title: "iOS Shortcut - Auto-close Browser Tabs",
      techStack: ["iOS", "Shortcuts"],
      description: "A simple iOS shortcut to automate closing browser tabs.",
      link: {
        label: "Creator",
        href: "https://medium.com/p/2e25e1729b36",
      },
    },
  ],
} as const;
