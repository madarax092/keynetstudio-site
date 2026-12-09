import type { Project } from "@/content/site";
import { Logo } from "./Logo";
import styles from "./Projects.module.css";
import shared from "./Section.module.css";

const STATUS_LABEL: Record<Project["status"], string> = {
  "in-progress": "In progress",
  shipped: "Shipped",
};

// Labels come only from the confirmed KiloTap facts.
const DIAGRAM_LABEL =
  "Diagram of the KiloTap Flutter mobile app. A seller app, where sellers book scrap pickups, and a buyer and collector app, where buyers and collectors accept them, both connect to a Firebase backend.";

function Diagram() {
  return (
    <div className={styles.diagramWrap}>
      <p className={styles.diagramCaption} aria-hidden="true">
        Flutter mobile app
      </p>
      <div className={styles.diagram} role="img" aria-label={DIAGRAM_LABEL}>
        <div className={styles.node}>
          <span className={styles.nodeTitle}>Seller app</span>
          <span className={styles.nodeNote}>Sellers book scrap pickups</span>
        </div>
        <span className={`${styles.arrow} ${styles.arrowIn}`} aria-hidden="true" />
        <div className={`${styles.node} ${styles.nodeCore}`}>
          <span className={styles.nodeTitle}>Firebase</span>
          <span className={styles.nodeNote}>Backend</span>
        </div>
        <span className={`${styles.arrow} ${styles.arrowOut}`} aria-hidden="true" />
        <div className={styles.node}>
          <span className={styles.nodeTitle}>Buyer / collector app</span>
          <span className={styles.nodeNote}>Buyers and collectors accept them</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { name, status, summary, facts, stack, repoUrl, screenshots, visual = "badge" } = project;
  return (
    <article className={styles.card}>
      <div className={styles.visual}>
        {screenshots.length > 0 ? (
          <div className={styles.shots}>
            {screenshots.map((s) => (
              <div className={styles.phone} key={s.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} width={270} height={560} loading="lazy" />
              </div>
            ))}
          </div>
        ) : visual === "diagram" ? (
          <Diagram />
        ) : (
          <div className={styles.badgePanel}>
            <Logo variant="lockup" size={72} className={styles.badgeLogo} />
          </div>
        )}
      </div>
      <div className={styles.body}>
        <span className={styles.status}>{STATUS_LABEL[status]}</span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.summary}>{summary}</p>
        <ul className={styles.facts}>
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <ul className={styles.stack} aria-label="Tech stack">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {repoUrl && (
          <a className={styles.link} href={repoUrl} target="_blank" rel="noopener noreferrer">
            View on GitHub
            <span className={shared.srOnly}> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
