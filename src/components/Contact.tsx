import { site, type Site } from "@/content/site";
import { ObfuscatedEmail } from "./ObfuscatedEmail";
import styles from "./Contact.module.css";
import shared from "./Section.module.css";

type ContactProps = {
  links?: Site["links"];
  /** Defaults to the site's resume; pass null to render no CV link. */
  resume?: Site["resume"] | null;
  /** Defaults to the site's availability line; pass null to render none. */
  availability?: Site["availability"] | null;
};

export function Contact({
  links = site.links,
  resume = site.resume,
  availability = site.availability,
}: ContactProps) {
  return (
    <section id="contact" className={shared.section} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <h2 id="contact-heading" className={styles.heading}>
          Contact
        </h2>
        <p className={styles.lead}>
          Want to work together or have a question? Send me a message.
        </p>
        {availability ? <p className={styles.availability}>{availability}</p> : null}
        <ul className={styles.list} role="list">
          {links.linkedin ? (
            <li className={styles.item}>
              <a
                className={styles.link}
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn<span className={shared.srOnly}> (opens in a new tab)</span>
              </a>
            </li>
          ) : null}
          <li className={styles.item}>
            <a
              className={styles.link}
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub<span className={shared.srOnly}> (opens in a new tab)</span>
            </a>
          </li>
          {resume?.href ? (
            <li className={styles.item}>
              <a className={styles.link} href={resume.href} download>
                {resume.label ?? "Download CV"}
              </a>
            </li>
          ) : null}
          <li className={styles.item}>
            <ObfuscatedEmail parts={links.emailParts} />
          </li>
        </ul>
      </div>
    </section>
  );
}
