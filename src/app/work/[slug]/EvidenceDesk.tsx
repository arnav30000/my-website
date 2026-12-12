import Image from "next/image";
import styles from "./evidence.module.css";

const exhibits = [
  {
    id: "keycard", title: "The keycard", src: "/work/hari-keycard.webp", width: 918, height: 594,
    alt: "Purple parody access card with a gold chip, a question mark and the words Currently Missing.",
    heading: "One object starts the case.",
    note: "The briefing gives the mystery a physical object. A familiar access card is easy to recognise, even before the player knows anything about the investigation.",
  },
  {
    id: "briefing", title: "The briefing", src: "/work/hari-briefing.webp", width: 1440, height: 900,
    alt: "The public game briefing showing case file 001, its status, the keycard and Detective Potato.",
    heading: "The case can wait.",
    note: "The briefing introduces the fictional investigation before the first puzzle. Later, a browser checkpoint remembers progress and the server checks answers as the player advances.",
  },
];

export default function EvidenceDesk() {
  return (
    <details className={styles.desk}>
      <summary className={styles.drawer}>
        <span>
          <span className={styles.overline}>HARI / Case file 001</span>
          <strong><span className={styles.openText}>Open</span><span className={styles.closeText}>Close</span> the <em>evidence desk.</em></strong>
        </span>
        <span className={styles.handle} aria-hidden="true" />
      </summary>
      <fieldset className={styles.board}>
        <legend>Inspect the exhibits</legend>
        {exhibits.map((exhibit, index) => (
          <div className={styles.exhibit} key={exhibit.id}>
            <input id={`exhibit-${exhibit.id}`} type="radio" name="evidence" defaultChecked={index === 0} aria-controls={`exhibit-panel-${exhibit.id}`} />
            <label htmlFor={`exhibit-${exhibit.id}`}>
              <span className={styles.thumb}><Image src={exhibit.src} width={72} height={48} alt="" /></span>
              <span><small>Exhibit 0{index + 1}</small>{exhibit.title}</span>
            </label>
            <figure className={styles.display} id={`exhibit-panel-${exhibit.id}`}>
              <div className={styles.mat} data-type={exhibit.id}>
                <Image src={exhibit.src} alt={exhibit.alt} width={exhibit.width} height={exhibit.height} sizes="(max-width: 650px) 82vw, 51vw" />
              </div>
              <figcaption>
                <strong>{exhibit.heading}</strong>
                <p>{exhibit.note}</p>
                <a href={exhibit.src}>View full-size capture <span aria-hidden="true">↗</span></a>
              </figcaption>
            </figure>
          </div>
        ))}
      </fieldset>
    </details>
  );
}
