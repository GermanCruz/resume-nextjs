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
  summary:
    "I simplify complex IT problems so businesses can focus on growth.",
  avatarUrl: "https://avatars.githubusercontent.com/u/19968028?v=4",
  personalWebsiteUrl: "https://german-cruz.notion.site/german-cruz/Howdy-935cd4f92a214580b93f6ece3efc0d0a",
  contact: {
    email: "germancruz2017@gmail.com",
    tel: "+1 510 225 5740",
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
  caseStudies: [
    {
      title: "Keeping live robot data collection running",
      company: "Tesla (Optimus Robotics)",
      problem:
        "Live robotics data captures needed every station working, and faults had to be fixed while the session ran.",
      action:
        "Led structured troubleshooting during live operations, isolated issues with root-cause analysis, worked with engineering, and set hardware deployment standards.",
      result:
        "System downtime fell by 30%, and data-ingestion performance improved by 15%.",
    },
    {
      title: "Refreshing 100+ city computers",
      company: "City of San Leandro via Robert Half",
      problem:
        "Municipal departments, including public-safety staff, needed their computers replaced.",
      action:
        "Coordinated deployment, configuration, replacement and troubleshooting for each workstation, then handed each one off to its user in person.",
      result:
        "Completed a hardware refresh of more than 100 computers across city departments.",
    },
    {
      title: "Automating identity and device tasks",
      company: "Renascent Technologies",
      problem:
        "Repetitive account, endpoint and asset-management tasks were done by hand.",
      action:
        "Built Okta Workflows automations and PowerShell scripts, and used Kandji to enroll Macs and deploy apps, settings and policies.",
      result:
        "Repetitive admin work ran automatically, and Macs were set up from managed policies.",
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
      school: "Chabot College",
      degree: "In Progress",
      start: "2018",
      end: "Present",
    },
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
        "Led structured troubleshooting during live robotics operations, reducing system downtime by 30%.",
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
        "Completed a hardware refresh of more than 100 computers across municipal departments.",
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
    {
      company: "T-Mobile USA",
      link: "https://www.t-mobile.com/",
      badges: ["Mobile Expert"],
      title: "Full-Time",
      logo: "",
      start: "2018",
      end: "2022",
      bullets: [
        "Matched customers to devices and plans and handled activations, data transfers and troubleshooting.",
        "Led Sprint and T-Mobile merger work. Winners Circle recipient.",
      ],
    },
    {
      company: "Alameda County ITD",
      link: "https://itd.acgov.org/",
      badges: ["Technical Specialist I"],
      title: "Web Development Intern",
      logo: "",
      start: "2016",
      end: "2017",
      bullets: [
        "Helped build ACPaveMyPath, a web app for high school and college students, in the county's internship program.",
      ],
    },
  ],
  skills: [
    "Okta",
    "Okta Workflows",
    "Kandji",
    "Microsoft 365",
    "Google Workspace",
    "Active Directory",
    "Group Policy",
    "Windows 11",
    "macOS",
    "Ubuntu / Linux",
    "Imaging and deployment",
    "VMware",
    "PowerShell",
    "DHCP, DNS, static IP",
    "VLANs and managed switches",
    "Robotics hardware",
    "Teleoperation and VR stations",
    "Conference room AV",
    "Bilingual English and Spanish",
  ],
  projects: [
    {
      title: "Home lab",
      techStack: ["Ubuntu", "Tailscale", "Networking"],
      description:
        "An Ubuntu server on a Mac mini with a Tailscale-only private network, built to work behind cellular home internet with no public IP. In progress.",
    },
    {
      title: "Website and Google profile for a moving company",
      techStack: ["Web", "Google Business Profile", "Client work"],
      description:
        "A phone-friendly website, Google Business Profile and review-request flow for a local moving company. Launching January 2027.",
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
