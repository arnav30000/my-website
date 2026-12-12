import FoldStudy from "./FoldStudy";
import { Arrow } from "./Mark";
import { CorkTime } from "./CorkTime";

export default function Cover() {
  return (
    <section className="cover" aria-labelledby="cover-name">
      <div className="shell">
        <div className="cover-grid">
          <div className="cover-identity">
            <p className="cover-kicker"><span aria-hidden="true" /> Software engineer &amp; creative developer</p>
            <h1 id="cover-name" aria-label="Arnav Bhushan"><span className="name-line"><span>Arnav</span></span><span className="name-line"><span>Bhushan<span className="cover-dot">.</span></span></span></h1>
            <p className="cover-intro">I turn ideas into <em>things that work.</em></p>
            <div className="cover-actions">
              <a className="work-action" href="#work">View selected work <Arrow direction="down" /></a>
              <a className="contact-action" href="#contact">Get in touch <Arrow /></a>
            </div>
          </div>
          <div className="cover-figure"><FoldStudy /></div>
        </div>
        <div className="cover-strip">
          <span className="cover-place"><span className="location-dot" aria-hidden="true" /> Cork, Ireland <CorkTime /></span>
          <a href="#work">Scroll to explore <Arrow direction="down" /></a>
        </div>
      </div>
    </section>
  );
}

