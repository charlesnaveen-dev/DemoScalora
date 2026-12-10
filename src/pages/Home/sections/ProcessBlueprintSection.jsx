import { useId } from 'react';
import { Code2, Compass, Layers, TrendingUp } from 'lucide-react';
import { processBlueprintContent } from '../homeSectionsData';

const STAGE_ICONS = {
  discover: Compass,
  define: Layers,
  build: Code2,
  evolve: TrendingUp,
};

export default function ProcessBlueprintSection({ id = 'how-we-work' }) {
  const headingId = useId();

  return (
    <section id={id} className="home-process" aria-labelledby={headingId}>
      <div className="container">
        <header className="home-process__header" data-reveal>
          <span className="home-eyebrow">
            <span className="home-eyebrow__dot" aria-hidden="true" />
            <span>{processBlueprintContent.eyebrow}</span>
          </span>
          <h2 id={headingId} className="home-process__heading">
            {processBlueprintContent.heading}
          </h2>
          <p className="home-process__subtext">{processBlueprintContent.subtext}</p>
        </header>

        <ol className="home-process__grid" data-reveal-group>
          {processBlueprintContent.steps.map((step) => {
            const Icon = STAGE_ICONS[step.id] || Compass;
            return (
              <li key={step.id} className="home-process__card" data-reveal-item>
                <div className="home-process__card-top">
                  <span className="home-process__icon-wrap" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.65} className="home-process__icon" />
                  </span>
                  <span className="tabular-num home-process__num">{step.num}</span>
                </div>

                <div className="home-process__card-body">
                  <span className="home-process__stage">{step.stage}</span>
                  <h3 className="home-process__card-title">{step.title}</h3>
                  <p className="home-process__card-desc">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
