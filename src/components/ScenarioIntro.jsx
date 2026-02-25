import FadeIn from './FadeIn';
import ProgressBar from './ProgressBar';

export default function ScenarioIntro({ scenario, scenarioIndex, total, onContinue }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <FadeIn>
          <ProgressBar
            current={scenarioIndex + 1}
            total={total}
            label="Entscheidung"
          />
        </FadeIn>

        <FadeIn delay={100}>
          <div className="text-sm text-accent-blue font-medium mb-2 tracking-wider uppercase">
            Szenario {scenarioIndex + 1}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {scenario.title}
          </h2>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="bg-surface rounded-2xl p-8 mb-6 border border-surface-light">
            <p className="text-lg leading-relaxed text-text-primary/90">
              {scenario.narrative}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={500}>
          <div className="bg-surface-light/50 rounded-xl p-6 mb-8 border border-surface-light">
            <div className="flex items-start gap-3">
              <span className="text-accent-amber text-xl mt-0.5">⚠️</span>
              <div>
                <p className="text-sm font-medium text-accent-amber mb-1">Kontext</p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {scenario.context}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={700}>
          <button
            onClick={onContinue}
            className="w-full py-4 bg-surface hover:bg-surface-light border border-surface-light rounded-xl font-semibold transition-all duration-300 hover:border-accent-blue/50 cursor-pointer"
          >
            Optionen ansehen →
          </button>
        </FadeIn>
      </div>
    </div>
  );
}
