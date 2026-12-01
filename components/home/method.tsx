import { SectionHead } from "@/components/home/section-head";
import { method } from "@/content/site";

export function Method() {
  return (
    <section className="section" id="methode" aria-labelledby="methode-titre">
      <div className="wrap">
        <SectionHead id="methode" title={method.title} lead={method.lead} />
        <ol className="etapes">
          {method.steps.map((step, index) => (
            <li key={step.name} className="etape">
              <p className="n">
                {method.stepWord} {index + 1}
              </p>
              <h3 className="t-h3">{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
