import { awards, education, experience, organizations, skills } from "../data/resume";
import type { TimelineGroup } from "../data/types";

function TimelineSection({ title, groups }: { title: string; groups: TimelineGroup[] }) {
  return (
    <section className="timeline">
      <div className="title-wrapper">
        <div className="icon-box">
          <ion-icon name="book-outline"></ion-icon>
        </div>
        <h3 className="h3">{title}</h3>
      </div>

      <ol className="timeline-list">
        {groups.map((group) => (
          <li className="timeline-item" key={group.org}>
            <h4 className="h4 timeline-item-title">
              {group.roles.length === 1 ? `${group.roles[0].title} @ ${group.org}` : group.org}
            </h4>

            {(() => {
              const period = group.period ?? (group.roles.length === 1 ? group.roles[0].period : "");
              if (!period && !group.location) return null;
              return (
                <span>
                  {period}
                  {period && group.location ? " · " : ""}
                  {group.location ?? ""}
                </span>
              );
            })()}

            {group.roles.length === 1 ? (
              group.roles[0].bullets && (
                <div className="timeline-text">
                  <ul className="courses">
                    {group.roles[0].bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              )
            ) : (
              group.roles.map((role) => (
                <div key={role.title}>
                  <h5 className="h5 timeline-item-sub-title">
                    {role.title} ({role.period})
                  </h5>
                  {role.bullets && (
                    <div className="timeline-text">
                      <ul className="courses">
                        {role.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Resume() {
  return (
    <article className="resume active" data-page="resume">
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>
          <h3 className="h3">Education</h3>
        </div>

        <ol className="timeline-list">
          {education.map((ed) => (
            <li className="timeline-item" key={ed.school}>
              <h4 className="h4 timeline-item-title">{ed.school}</h4>
              <span>{ed.period}</span>
              {ed.degree && <p className="timeline-text">{ed.degree}</p>}
              {ed.details && (
                <div className="timeline-text">
                  Here are some of my recent courses:
                  <ul className="courses">
                    {ed.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <TimelineSection title="Experience" groups={experience} />
      <TimelineSection title="Organizations" groups={organizations} />

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>
          <h3 className="h3">Awards</h3>
        </div>

        <ol className="timeline-list">
          {awards.map((award) => (
            <li className="timeline-item" key={award.title}>
              <h4 className="h4 timeline-item-title">{award.title}</h4>
              {award.period && <span>{award.period}</span>}
              {award.text && <p className="timeline-text">{award.text}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section className="skill">
        <h3 className="h3 skills-title">My skills</h3>

        <ul className="skills-list content-card">
          {skills.map((skill) => (
            <li className="skills-item" key={skill.name}>
              <div className="title-wrapper">
                <h4 className="h4">{skill.name}</h4>
                <data value={skill.percent}>{skill.percent}%</data>
              </div>
              <div className="skill-progress-bg">
                <div className="skill-progress-fill" style={{ width: `${skill.percent}%` }}></div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
