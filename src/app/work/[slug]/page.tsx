import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { socialImage } from "@/lib/site";
import { notFound } from "next/navigation";
import { workProjects, type WorkProject } from "@/data/work";
import styles from "./study.module.css";
import EvidenceDesk from "./EvidenceDesk";

export const dynamicParams = false;
export function generateStaticParams() {
  return workProjects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  const project = workProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = findProject(params.slug);
  const path = `/work/${project.slug}`;
  const fullTitle = project.subtitle ? `${project.title}: ${project.subtitle}` : project.title;
  const title = `${fullTitle} — Arnav Bhushan`;
  return {
    title: { absolute: title },
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article", title, description: project.summary, url: path,
      images: [{ url: socialImage(project.image.src), width: project.image.width, height: project.image.height, alt: project.image.alt }],
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [socialImage(project.image.src)] },
  };
}

function Inspection({ project }: { project: WorkProject }) {
  return (
    <fieldset className={styles.inspector} style={{ "--count": project.nodes.length } as CSSProperties}>
      <legend>{project.inspectionTitle}</legend>
      <div className={styles.nodes}>
        {project.nodes.map((node, index) => {
          const id = `node-${index}`;
          return (
            <div className={styles.node} key={node.name}>
              <input type="radio" id={id} name="inspection-node" aria-describedby={`${id}-detail`} defaultChecked={index === 0} />
              <label htmlFor={id} style={{ "--position": index + 1 } as CSSProperties}>
                <span className={styles.nodeDot} />{node.name}
              </label>
              <p id={`${id}-detail`} className={styles.nodeDetail}>{node.detail}</p>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = findProject(params.slug);
  const next = workProjects[(workProjects.indexOf(project) + 1) % workProjects.length];
  const otherImages = project.slug === "lastingwords";
  return (
    <main id="main-content" className={styles.study}>
      <div className="shell">
        <a className={styles.back} href="/#work"><span aria-hidden="true">←</span> Selected work</a>
        <div className={styles.intro}>
          <div>
            <p className={styles.meta}>{[project.discipline, project.subtitle].filter(Boolean).join(" / ")}</p>
            <h1>{project.title}<em>.</em></h1>
            <p className={styles.lead}>{project.summary}</p>
          </div>
          <div className={styles.projectDetails}>
            <dl><dt>My role</dt><dd>{project.role}</dd><dt>Built with</dt><dd>{project.technologies.join(" / ")}</dd></dl>
            <div className={styles.links}>{project.links.map((link) => <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}</div>
          </div>
        </div>
        <figure className={styles.heroImage} data-project={project.slug} style={{ viewTransitionName: `project-${project.slug}` }}>
          <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 1600px) 84vw, 1310px" priority />
          <figcaption>{project.slug === "hari" ? "Case file #001 / Public briefing" : project.slug === "lastingwords" ? "Product capture / Compose a message" : "Production capture / Homepage"}</figcaption>
        </figure>
        {project.slug === "hari" && <EvidenceDesk />}
        <section className={styles.build} aria-labelledby="build-title">
          <h2 id="build-title">Behind<br className={styles.break} /> the <em>build.</em></h2>
          <div className={styles.notes}>
            <h3>My contribution</h3><p>{project.contribution}</p>
            <h3>Design decisions</h3><p>{project.decision}</p>
            <Inspection project={project} />
          </div>
        </section>
        {otherImages && <details className={styles.gallery}>
          <summary>View two more product captures</summary>
          <div>{[
            { src: "03-dashboard", alt: "LastingWords dashboard with compose, messages and profile actions.", caption: "Account dashboard" },
            { src: "01-signin", alt: "LastingWords account sign-in screen.", caption: "Account sign-in" },
          ].map((shot) => <figure key={shot.src}>
            <Image src={`/screenshots/lastingwords/lastingwords-${shot.src}.webp`} alt={shot.alt} width={1600} height={889} sizes="(max-width: 720px) 88vw, 40vw" />
            <figcaption>{shot.caption}</figcaption>
          </figure>)}</div>
        </details>}
        <nav className={styles.studyNav} aria-label="Case study navigation">
          <a className={styles.back} href="/#work">← All projects</a>
          <Link href={`/work/${next.slug}`}><span className={styles.meta}>Next project</span><strong>{next.title} <span aria-hidden="true">↗</span></strong></Link>
        </nav>
      </div>
    </main>
  );
}
