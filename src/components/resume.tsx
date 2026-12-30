import { RESUME_DATA } from "@/data/resume-data";
import { PrintButton, OpenSectionsForPrint } from "@/components/print-button";
import type { Tailor } from "@/lib/tailor";

function years(start: string, end: string) {
  if (!start) return end;
  return start === end ? start : `${start}–${end}`;
}

// The resume. With `tailor`, it is the version behind one tracked link: the
// headline matches the role it was sent for, Work starts open, and the skills
// that posting asks for come first.
export function Resume({ tailor }: { tailor?: Tailor | null }) {
  const { contact } = RESUME_DATA;
  const lead = tailor?.skills ?? [];
  const leadKeys = new Set(lead.map((x) => x.toLowerCase()));
  const restSkills = RESUME_DATA.skills.filter((x) => !leadKeys.has(x.toLowerCase()));
  return (
    <main className="retro">
      <header>
        <h1>{RESUME_DATA.name}</h1>
        <p className="muted">
          {tailor?.headline || "IT Support and Robotics Technician"} ·{" "}
          <a href={RESUME_DATA.locationLink}>{RESUME_DATA.location}</a>
        </p>
        {tailor ? (
          <p className="open-to">
            Prepared for the {tailor.role} role at {tailor.company}.
            {tailor.note ? ` ${tailor.note}` : ""}
          </p>
        ) : null}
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

      <details open={!!tailor}>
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

      <details open={!!tailor}>
        <summary>Skills</summary>
        <div className="details-body">
          <p>
            {lead.length ? (
              <>
                <strong>{lead.join(" · ")}</strong>
                {restSkills.length ? " · " : ""}
              </>
            ) : null}
            {restSkills.join(" · ")}
          </p>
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
