import { site } from "@/content/site";
import styles from "./About.module.css";
import shared from "./Section.module.css";

export function About() {
  const { about, certifications } = site;
  return (
    <section id="about" className={shared.section} aria-labelledby="about-heading">
      <div className={shared.inner}>
        <h2 id="about-heading" className={shared.heading}>
          {about.heading}
        </h2>
        <div className={styles.grid}>
          <div>
            {about.paragraphs.map((p) => (
              <p key={p} className={styles.paragraph}>
                {p}
              </p>
            ))}
            <ul className={styles.facts} role="list">
              <li>{about.education}</li>
              <li>{about.role}</li>
            </ul>
          </div>
          <div className={styles.certs}>
            <h3 className={shared.subheading}>Certifications</h3>
            <ul className={styles.certList} role="list">
              {certifications.map((c) => (
                <li key={c.name} className={styles.cert}>
                  <span className={styles.certName}>{c.name}</span>
                  <span className={styles.certMeta}>
                    Certiport IT Specialist · {c.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
