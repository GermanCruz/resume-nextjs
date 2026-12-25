import { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { PrintButton, OpenSectionsForPrint } from "@/components/print-button";

const TITLE = `${RESUME_DATA.name} | IT Support and Robotics Technician`;

export const metadata: Metadata = {
  metadataBase: new URL(RESUME_DATA.siteUrl),
  title: TITLE,
  description: RESUME_DATA.about,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: RESUME_DATA.about,
    url: "/",
    siteName: RESUME_DATA.name,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: RESUME_DATA.about,
  },
};

function years(start: string, end: string) {
  if (!start) return end;
  return start === end ? start : `${start}–${end}`;
}

export default function Page() {
  const { contact } = RESUME_DATA;
  return (
    <main className="retro">
      <header>
        <h1>{RESUME_DATA.name}</h1>
        <p className="muted">
          IT Support and Robotics Technician ·{" "}
          <a href={RESUME_DATA.locationLink}>{RESUME_DATA.location}</a>
        </p>
        <p>{RESUME_DATA.about}</p>
        <p className="open-to">{RESUME_DATA.openTo}</p>
        <p className="links">
          {contact.email ? (
            <>
              <a href={`mailto:${contact.email}`}>email</a>
              <span className="print-only"> {contact.email}</span>
              {" · "}
            </>
          ) : null}
          {contact.tel ? (
            <>
              <a href={`tel:${contact.tel}`}>phone</a>
              <span className="print-only"> {contact.tel}</span>
              {" · "}
            </>
          ) : null}
          {contact.social.map((social) => (
            <span key={social.name}>
              <a href={social.url}>{social.name.toLowerCase()}</a>
              {" · "}
            </span>
          ))}
          <PrintButton />
        </p>
      </header>

      <details>
        <summary>Results</summary>
        <div className="details-body">
          <ul>
            {RESUME_DATA.results.map((result) => (
              <li key={result.text}>
                {result.text} <span className="muted">· {result.company}</span>
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details>
        <summary>Work</summary>
        <div className="details-body">
          {RESUME_DATA.work.map((work) => (
            <div className="job" key={work.company}>
              <div className="when">{years(work.start, work.end)}</div>
              <div>
                <div>
                  <strong>{work.badges.join(", ")}</strong>,{" "}
                  {work.link ? (
                    <a href={work.link}>{work.company}</a>
                  ) : (
                    work.company
                  )}{" "}
                  <span className="muted">({work.title})</span>
                </div>
                <ul className="bullets">
                  {work.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <p className="muted">{RESUME_DATA.earlierWork}</p>
        </div>
      </details>

      <details>
        <summary>Skills</summary>
        <div className="details-body">
          <p>{RESUME_DATA.skills.join(" · ")}</p>
        </div>
      </details>

      <details>
        <summary>Certifications &amp; education</summary>
        <div className="details-body">
          <ul>
            {RESUME_DATA.certifications.map((c) => (
              <li key={c.name}>
                {c.name} <span className="muted">({c.status})</span>
              </li>
            ))}
            {RESUME_DATA.education.map((e) => (
              <li key={e.school}>
                {e.degree}, {e.school}{" "}
                <span className="muted">({years(e.start, e.end)})</span>
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details>
        <summary>Projects</summary>
        <div className="details-body">
          <ul>
            {RESUME_DATA.projects.map((project) => (
              <li key={project.title}>
                {"link" in project ? (
                  <a href={project.link.href}>{project.title}</a>
                ) : (
                  <strong>{project.title}</strong>
                )}
                : {project.description}{" "}
                <span className="muted">[{project.techStack.join(", ")}]</span>
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details>
        <summary>Blog</summary>
        <div className="details-body">
          <ul>
            {RESUME_DATA.blog.map((post) => (
              <li key={post.href}>
                <a href={post.href}>{post.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </details>
      <OpenSectionsForPrint />
    </main>
  );
}
