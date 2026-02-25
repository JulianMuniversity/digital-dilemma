import { PERSPECTIVES, PERSPECTIVE_COMMENTARIES } from '../data/scenarios';
import FadeIn from './FadeIn';
import PerspectiveTag from './PerspectiveTag';

export default function PerspectiveCommentary({
  chosenPerspective,
  scenarioTitle,
  onContinue,
}) {
  const allPerspectives = ['democracy', 'techno', 'dark'];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Feedback der Perspektivenvertreter
          </h2>
          <p className="text-text-secondary mb-8">
            So reagieren die Vertreter der drei Perspektiven auf deine Entscheidung:
          </p>
        </FadeIn>

        <div className="space-y-4 mb-8">
          {allPerspectives.map((pId, index) => {
            const isChosen = pId === chosenPerspective;
            const commentary = PERSPECTIVE_COMMENTARIES[pId];
            const text = isChosen
              ? commentary.approve(scenarioTitle)
              : commentary.critique(scenarioTitle);

            const borderColors = {
              democracy: 'border-democracy/30',
              techno: 'border-techno/30',
              dark: 'border-dark/30',
            };

            return (
              <FadeIn key={pId} delay={200 + index * 200}>
                <div
                  className={`p-6 rounded-xl border bg-surface ${borderColors[pId]}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <PerspectiveTag perspective={pId} />
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        isChosen
                          ? 'bg-accent-green/20 text-accent-green'
                          : 'bg-accent-red/20 text-accent-red'
                      }`}
                    >
                      {isChosen ? '✓ Zustimmung' : '✗ Kritik'}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {text}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={900}>
          <button
            onClick={onContinue}
            className="w-full py-4 bg-surface hover:bg-surface-light border border-surface-light rounded-xl font-semibold transition-all duration-300 hover:border-accent-blue/50 cursor-pointer"
          >
            Weiter →
          </button>
        </FadeIn>
      </div>
    </div>
  );
}
