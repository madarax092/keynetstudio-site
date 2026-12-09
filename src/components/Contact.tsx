import { site, type Site } from "@/content/site";
import { ObfuscatedEmail } from "./ObfuscatedEmail";
import styles from "./Contact.module.css";
import shared from "./Section.module.css";

export function Contact({ links = site.links }: { links?: Site["links"] }) {
  return (
    <section id="contact" className={shared.section} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <h2 id="contact-heading" className={styles.heading}>
          Contact
        </h2>
        <p className={styles.lead}>
          Want to work together or have a question? Send me a message.
        </p>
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
          <li className={styles.item}>
            <ObfuscatedEmail parts={links.emailParts} />
          </li>
        </ul>
      </div>
    </section>
  );
}
