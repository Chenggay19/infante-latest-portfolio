export function ProcessStep({ step, index }) {
  return (
    <article className="process-step">
      <div className="process-step__index">{String(index + 1).padStart(2, "0")}</div>
      <div className="process-step__content">
        <h3>{step.title}</h3>
        <p>{step.description}</p>
        <ul>
          {step.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}


