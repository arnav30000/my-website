import Image from "next/image";
import { archiveProjects, workProjects, type WorkProject } from "@/data/work";
import styles from "./Work.module.css";

function ProjectCover({ project }: { project: WorkProject }) {
  if (project.slug === "hari") {
    return (
      <div className={styles.evidence} aria-hidden="true">
        <div className={styles.folder}>
          <div className={styles.folderPaper} />
          <div className={styles.folderFront}>
            <span className={styles.fileTag}>Investigation</span>
            <span className={styles.fileName}>Case File<br /><i>No. 001</i></span>
            <span className={styles.fileStamp}>Missing</span>
          </div>
        </div>
        <Image className={styles.keycard} src="/work/hari-keycard.webp" alt="" width={918} height={594} sizes="(max-width: 640px) 48vw, 26vw" />
      </div>
    );
  }
  if (project.slug === "lastingwords") {
    return (
      <div className={styles.letter} aria-hidden="true">
        <div className={styles.envelopeBack} />
        <div className={styles.stationery}>
          <span className={styles.letterTitle}>LastingWords</span>
          <span className={styles.letterRule} />
          <Image src={project.image.src} alt="" width={project.image.width} height={project.image.height} sizes="(max-width: 640px) 75vw, 32vw" />
        </div>
        <div className={styles.envelopeFront} />
        <div className={styles.envelopeSeal}>LW</div>
      </div>
    );
  }
  const coverCaption = project.links[0] ? new URL(project.links[0].href).hostname.replace(/^www\./, "") : project.title;
  return (
    <div className={project.slug === "duniya" ? styles.duniya : styles.training} aria-hidden="true">
      <div className={styles.browser}>
        <div className={styles.browserBar}><i /><i /><i /><span>{coverCaption}</span></div>
        <Image src={project.image.src} alt="" width={project.image.width} height={project.image.height} sizes="(max-width: 640px) 85vw, 42vw" />
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className="shell">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.kicker}>01 / Portfolio</p>
            <h2 id="work-title" className={styles.title}>Selected <em>work.</em></h2>
          </div>
          <p className={styles.scope}>{String(workProjects.length).padStart(2, "0")} case studies</p>
        </div>
        <div className={styles.exhibition}>
          {workProjects.map((project) => (
            <article key={project.slug} className={styles.exhibit}>
              <a className={styles.projectLink} href={`/work/${project.slug}`}>
                <div className={styles.cover} style={{ viewTransitionName: `project-${project.slug}` }}><ProjectCover project={project} /></div>
                <div className={styles.caption}>
                  <div>
                    <p className={styles.category}>{project.discipline}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="sr-only">Read case study</span>
                  <span className={styles.openArrow} aria-hidden="true">↗</span>
                </div>
              </a>
              <p className={styles.summary}>{project.summary}</p>
            </article>
          ))}
        </div>
        <div id="archive" className={styles.archive}>
          <h3>Project <em>archive.</em></h3>
          <div className={styles.archiveTable}>
            {archiveProjects.map((project) => (
              <details key={project.title} className={styles.archiveRow}>
                <summary>
                  <span>{project.title}</span>
                  <small>{project.field}</small>
                  <b aria-hidden="true" />
                </summary>
                <div className={styles.archiveContent}>
                  <p>{project.detail}</p>
                  <p className={styles.tech}>{project.technologies.join(" / ")}</p>
                  {project.links && <div className={styles.externalLinks}>{project.links.map((link) => <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}</div>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
