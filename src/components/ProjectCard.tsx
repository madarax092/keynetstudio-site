import type { Project } from "@/content/site";
import styles from "./Projects.module.css";
import shared from "./Section.module.css";

const STATUS_LABEL: Record<Project["status"], string> = {
  "in-progress": "In progress",
  shipped: "Shipped",
};

export function ProjectCard({ project }: { project: Project }) {
  const { name, status, summary, facts, stack, repoUrl, screenshots } = project;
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
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.placeholderName}>{name}</span>
            <span className={styles.placeholderNote}>Screenshots coming soon</span>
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
