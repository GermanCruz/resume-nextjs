import { GitHubIcon } from "../components/icons/GitHubIcon";
import { LinkedInIcon } from "../components/icons/LinkedInIcon";
import { XIcon } from "../components/icons/XIcon";

export const RESUME_DATA = {
  name: "German Cruz",
  initials: "gm",
  location: "California",
  locationLink: "https://www.google.com/maps/place/San+Lorenzo",
  about:
    "Business-oriented Systems Administrator with experience in the semiconductor industry. Versed in modern System Administration by leveraging quantitative and qualitative properties to execute formal system specifications.",
  summary:
    "I simplify complex IT problems so businesses can focus on growth.",
  avatarUrl: "https://avatars.githubusercontent.com/u/19968028?v=4",
  personalWebsiteUrl: "https://german-cruz.notion.site/german-cruz/Howdy-935cd4f92a214580b93f6ece3efc0d0a",
  contact: {
    email: "test@gmail.com",
    tel: "+1 510 000-0000",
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
      {
        name: "X",
        url: "https://twitter.com/tester1cr",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "Chabot College",
      degree: "In Progress",
      start: "2018",
      end: "Present",
    },
  ],
  work: [

    {
      company: "Cognizant",
      link: "https://www.cognizant.com/us/en",
      badges: ["Technical Field Specialist"],
      title: "Full-Time",
      logo: "",
      start: "2025",
      end: "Present",
      description: "Technical Specialist for Google on behalf of Cognizant.",
    },

    {
      company: "Tesla",
      link: "https://www.tesla.com/",
      badges: ["Data Collection Operator"],
      title: "Full-Time",
      logo: "", // Add logo if available
      start: "March 2025",
      end: "June 2025",
      description: ("Led the deployment of specific workflows to improve efficiency and reduce errors during crucial live data captures."
      ),
    },
    
    {
      company: "Bay Seal Company",
      link: "https://www.bayseal.com/",
      badges: ["IT Support Specialist"],
      title: "Full-Time",
      logo: "", // Add logo if available
      start: "2024",
      end: "2025",
      description: ("Managed the end-to-end hardware and software deployment life cycle for users across four corporate entities, including the administration of ERP systems and critical shipping software technologies."
      ),
    },

    {
      company: "City Of San Leandro on behalf of Robert Half",
      link: "https://www.roberthalf.com/us/en",
      badges: ["IT Technician"],
      title: "Full-time - Contract",
      logo: "", // Add logo if available 
      start: "2023",
      end: "2024",
      description: ("Supported City Of San Leandro Information Technology needs."
      ),

    },
  
    {
      company: "Renascent Technology, LLC",
      link: "https://german-cruz.notion.site/german-cruz/Howdy-935cd4f92a214580b93f6ece3efc0d0a",
      badges: ["IT Support Engineer"],
      title: "Full-Time - Hybrid",
      logo: "", // Add logo if available
      start: "2022",
      end: "2023",
      description: ("Offered professional guidance in the troubleshooting of specific computer software applications."
      ),
    },
     

    {
      company: "T-Mobile USA",
      link: "https://www.t-mobile.com/",
      badges: ["Bilingual Sales Expert"],
      title: "Full-Time Employment",
      logo: "", // Add logo if available
      start: "2018",
      end: "2022",
      description: ("Orchestrated technical solutions for complex network coverage needs sharing insights into product road maps and future technologies."
      ),
    },

    {
      company: "Alameda County ITD",
      link: "https://itd.acgov.org/",
      badges: ["Technical Specialist I"],
      title: "Web Development Intern",
      logo: "",
      start: "2017",
      end: "2018",
      description: (""
       ),
    },

    {
      company: "Alameda County ITD",
      link: "https://itd.acgov.org/",
      badges: ["Technical Specialist I"],
      title: "Web Development Intern",
      logo: "",
      start: "2016",
      end: "2017",
      description: (""
       ),
    },

  ],
  skills: [
    "Security",
    "Programming",
    "Systems and networks",
    "Data analysis",
    "Cloud computing",
    "Networking",
    "Documentation",
    "Bilingual",
    "Public speaking",
  ],
  projects: [
    {
      title: "ACPaveMyPath",
      techStack: ["HTML", "CSS", "JS"],
      description:
        "A WEB APP THAT EMPOWERS HIGH SCHOOL & COLLEGE STUDENTS.",
      link: {
        label: "Creator",
        href: "https://www.flickr.com/photos/alcoitd/25287367239/in/album-72157665703786985/",
      },
    },  
    
    {
      title: "Rate Plan Function",
      techStack:["C++, NotePad++"],
      description: 
        "A menu driven program that makes a function call for each selection the user makes.",
      link: {
        label: "Programmer",
        href: "https://github.com/GermanCruz/RatePlanFunction",
      },
    },

      {
      title: "iOS Shortcut - Auto-close Browser Tabs",
      techStack: ["iOS", "Shortcuts", "iPhone 15 Pro Max"],
      description:
        "A simple iOS shortcut to automate closing browser tabs.",
      link: {
        label: "Creator",
        href: "https://medium.com/p/2e25e1729b36",
      },
    },  

  ]
} as const;
