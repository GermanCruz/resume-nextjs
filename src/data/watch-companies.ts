// Companies the job watcher checks every hour, by the public job-board API
// their careers page uses. A wrong board name only shows up as "not_found"
// in the watcher's report (GET /api/job-watch?key=...): fix or remove it here.
//
// ats: "greenhouse" -> boards-api.greenhouse.io/v1/boards/<board>/jobs
//      "lever"      -> api.lever.co/v0/postings/<board>
//      "ashby"      -> api.ashbyhq.com/posting-api/job-board/<board>

export type Ats = "greenhouse" | "lever" | "ashby";
export type WatchCompany = { name: string; ats: Ats; board: string };

export const WATCH_COMPANIES: WatchCompany[] = [
  // Humanoid and robotics
  { name: "Figure", ats: "greenhouse", board: "figureai" },
  { name: "Formic", ats: "greenhouse", board: "formic" },
  { name: "Scout AI", ats: "greenhouse", board: "scoutai" },
  { name: "Apptronik", ats: "greenhouse", board: "apptronik" },
  { name: "Agility Robotics", ats: "lever", board: "agilityrobotics" },
  { name: "Tutor Intelligence", ats: "lever", board: "tutorintelligence" },
  { name: "1X", ats: "ashby", board: "1x" },
  { name: "Physical Intelligence", ats: "ashby", board: "physicalintelligence" },
  { name: "Skild AI", ats: "ashby", board: "skild" },
  { name: "Dyna Robotics", ats: "ashby", board: "dyna-robotics" },
  { name: "Embo", ats: "ashby", board: "embo" },
  { name: "Watney", ats: "ashby", board: "watney" },
  // Autonomous vehicles
  { name: "Waymo", ats: "greenhouse", board: "waymo" },
  { name: "Nuro", ats: "greenhouse", board: "nuro" },
  { name: "Aurora", ats: "greenhouse", board: "aurorainnovation" },
  { name: "Zoox", ats: "lever", board: "zoox" },
  { name: "Kodiak", ats: "lever", board: "kodiak" },
  { name: "May Mobility", ats: "ashby", board: "maymobility" },
  // Data centers and AI infrastructure
  { name: "CoreWeave", ats: "greenhouse", board: "coreweave" },
  { name: "Gimlet Labs", ats: "ashby", board: "gimlet" },
  { name: "Baseten", ats: "ashby", board: "baseten" },
  // AI and tech companies with in-office IT teams
  { name: "Anthropic", ats: "greenhouse", board: "anthropic" },
  { name: "Scale AI", ats: "greenhouse", board: "scaleai" },
  { name: "Databricks", ats: "greenhouse", board: "databricks" },
  { name: "Samsara", ats: "greenhouse", board: "samsara" },
  { name: "Verkada", ats: "greenhouse", board: "verkada" },
  { name: "Anduril", ats: "greenhouse", board: "anduril" },
  { name: "Brave", ats: "greenhouse", board: "brave" },
  { name: "Faire", ats: "greenhouse", board: "faire" },
  { name: "Flexport", ats: "greenhouse", board: "flexport" },
  { name: "Plaid", ats: "lever", board: "plaid" },
  { name: "OpenAI", ats: "ashby", board: "openai" },
  { name: "Cognition", ats: "ashby", board: "cognition" },
  { name: "Socure", ats: "ashby", board: "socure" },
  { name: "Front", ats: "ashby", board: "frontcareers" },
  { name: "Ramp", ats: "ashby", board: "ramp" },
  { name: "Notion", ats: "ashby", board: "notion" },
  { name: "Perplexity", ats: "ashby", board: "perplexity" },
];
