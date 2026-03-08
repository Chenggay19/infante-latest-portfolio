import Image from "next/image";
import { Chip } from "@/components/Chip";

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__visual">
        <div className={`project-card__mesh project-card__mesh--${project.accent}`} />
        <div className="project-card__frame">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
              className="project-card__image"
            />
          ) : (
            <span>{project.preview}</span>
          )}
        </div>
      </div>

      <div className="project-card__content">
        <div className="project-card__meta">
          <span>{project.role}</span>
          {project.year != null && project.year !== "" && <span>{project.year}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
      </div>
    </article>
  );
}


