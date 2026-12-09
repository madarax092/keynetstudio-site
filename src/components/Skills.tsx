import { site } from "@/content/site";
import shared from "./Section.module.css";

export function Skills() {
  return (
    <section id="skills" className={shared.section} aria-labelledby="skills-heading">
      <div className={shared.inner}>
        <h2 id="skills-heading" className={shared.heading}>
          Skills
        </h2>
        <div className={shared.groups}>
          {Object.entries(site.skills).map(([group, items]) => (
            <div key={group}>
              <h3 className={shared.subheading}>{group}</h3>
              <ul className={shared.chips} role="list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
