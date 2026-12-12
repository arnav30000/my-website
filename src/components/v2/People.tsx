import Link from "next/link";
import { competitions, education, experience, skillCategories, social } from "@/data/resume";
import { droneVideos } from "@/data/interests";
import { ContactSheet } from "./ContactSheet";
import { BriefLink, Inquiry } from "./Inquiry";
import s from "./People.module.css";

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true" className={s.arrow}>{down ? "↓" : "↗"}</span>;
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={s.about}>
      <div className="shell">
        <div className={s.aboutIntro}>
          <div className={s.sideNote}>
            <p className={s.kicker}>About</p>
            <a className={s.textLink} href={social.resumePdf} download>Download CV <Arrow down /></a>
          </div>
          <div>
            <h2 id="about-title" className={s.bioTitle}>I’m Arnav, a software engineer in <em>Cork, Ireland.</em></h2>
            <p className={s.bio}>I study computer science at University College Cork. My work moves between interfaces, backend systems and applied AI. I like projects where I can follow an idea all the way from the first screen to the code that makes it work.</p>
          </div>
        </div>
        <div className={s.record}>
          <h3 className={s.kicker}>Experience &amp; education</h3>
          <div className={s.recordRows}>
            {experience.map((role) => (
              <details className={s.recordRow} key={role.company}>
                <summary>
                  <span className={s.recordName}>{role.company}<small>{role.role} · {role.location}</small></span>
                  <span className={s.recordDate}>{role.start} – {role.end}</span><span className={s.twist} aria-hidden="true">+</span>
                </summary>
                <div className={s.recordBody}>
                  <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  {role.link && <a className={s.textLink} href={role.link}>{role.company === "Duniya Limited" ? "Duniya" : "ELDTCertify"} <Arrow /></a>}
                </div>
              </details>
            ))}
            <details className={s.recordRow}>
              <summary>
                <span className={s.recordName}>{education.institution}<small>{education.degree}</small></span>
                <span className={s.recordDate}>{education.start} – {education.end} expected</span><span className={s.twist} aria-hidden="true">+</span>
              </summary>
              <div className={s.recordBody}>
                <p>Recipient of the {education.scholarship}.</p>
                <p>{education.notes} Coursework includes {education.modules.join(", ").toLowerCase()}.</p>
              </div>
            </details>
            <details className={s.recordRow}>
              <summary>
                <span className={s.recordName}>CTFs &amp; technical background<small>Competition results, languages and tools</small></span>
                <span className={s.twist} aria-hidden="true">+</span>
              </summary>
              <div className={s.recordBody}>
                <ul className={s.compResults}>{competitions.map((item) => (
                  <li key={item.id}><strong>{item.name} {item.year}</strong><span>{item.rank}{item.rankSuffix} {item.result.toLowerCase()} · {item.context}{item.score && ` · ${item.score}`}{item.team && ` · Team ${item.team}`}</span></li>
                ))}</ul>
                <dl className={s.skillList}>{skillCategories.map((group) => (
                  <div key={group.name}><dt>{group.name}</dt><dd>{group.skills.join(", ")}</dd></div>
                ))}</dl>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Beyond() {
  return (
    <section id="beyond" aria-labelledby="beyond-title" className={s.beyond}>
      <div className="shell">
        <div className={s.albumHeading}>
          <div><p className={s.kicker}>Beyond the screen</p><h2 id="beyond-title" className={s.display}>Camera <em>roll.</em></h2></div>
          <p className={s.introText}>A few things that caught my eye on foot and from the air. When the camera stays home, there’s basketball.</p>
        </div>
        <ContactSheet />
        <div className={s.filmRow}>
          <h3 className={s.kicker}>Drone films <small>DJI Mini 4 Pro</small></h3>
          <ul>{droneVideos.map((video) => (
            <li key={video.id}><a href={`https://youtu.be/${video.youtubeId}`} aria-label={`${video.location} — watch ${video.title} on YouTube`}>{video.location} <Arrow /></a></li>
          ))}</ul>
        </div>
      </div>
    </section>
  );
}

const offerings = [
  { name: "Websites & digital experiences", body: "A responsive site with its own visual identity, from the first layout through deployment.", project: "Duniya", slug: "duniya" },
  { name: "Applications & internal tools", body: "Turn a repeated task into a working product with accounts, data storage and a clear workflow.", project: "LastingWords", slug: "lastingwords" },
  { name: "Interactive prototypes & games", body: "Build a playable idea, test the mechanics and give people something they can try in a browser.", project: "HARI", slug: "hari" },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={s.services}>
      <div className={`shell ${s.servicesLayout}`}>
        <div className={s.servicesIntro}>
          <p className={s.kicker}>Work with me</p>
          <h2 id="services-title" className={s.display}>What I{" "}<br /><em>can build.</em></h2>
          <p className={s.introText}>Hire me to design and build a website, a product prototype or an internal tool for your team.</p>
          <div className={s.serviceActions}>
            <BriefLink />
            <a className={s.textLink} href={`mailto:${social.email}`}>Email me <Arrow /></a>
          </div>
        </div>
        <div>{offerings.map((item) => (
          <article key={item.slug} className={s.offering}>
            <h3>{item.name}</h3>
            <p>{item.body}</p>
            <Link className={s.textLink} href={`/work/${item.slug}`}>See {item.project} <span aria-hidden="true">→</span></Link>
          </article>
        ))}</div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={s.contact}>
      <div className="shell">
        <p className={s.kicker}>Contact</p>
        <h2 id="contact-title" className={s.contactTitle}>What are you<br /><em>working on?</em></h2>
        <div className={s.contactBody}>
          <div>
            <p className={s.introText}>Have an idea, an open role or a question about my work? Send me a note.</p>
            <a className={s.emailLink} href={`mailto:${social.email}`}>{social.email} <Arrow /></a>
            <div className={s.professionalLinks}>
              {social.github && <a className={s.textLink} href={social.github}>GitHub <Arrow /></a>}
              <a className={s.textLink} href={social.linkedin}>LinkedIn <Arrow /></a>
              <a className={s.textLink} href={social.resumePdf} download>CV <Arrow down /></a>
            </div>
          </div>
          <Inquiry email={social.email} />
        </div>
      </div>
    </section>
  );
}
