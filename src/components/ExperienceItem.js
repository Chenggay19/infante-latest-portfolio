import { Chip } from "@/components/Chip";

export function ExperienceItem({ item }) {
  return (
    <article className="experience-item">
      <div className="experience-item__rail">
        <span className="experience-item__year">{item.period}</span>
        <span className="experience-item__company">{item.company}</span>
      </div>

      <div className="experience-item__body">
        <div className="experience-item__header">
          <div>
            <h3>{item.role}</h3>
            <p>{item.summary}</p>
          </div>
          <Chip accent="violet">{item.type}</Chip>
        </div>

        <ul className="experience-item__list">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}


