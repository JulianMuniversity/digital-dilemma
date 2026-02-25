import { PERSPECTIVES } from '../data/scenarios';
import FadeIn from './FadeIn';
import PerspectiveTag from './PerspectiveTag';

export default function ReflectionScreen({ role, decisions, onRestart }) {
  const counts = { democracy: 0, techno: 0, dark: 0 };
  decisions.forEach((d) => counts[d]++);
  const total = decisions.length;

  const perspectiveOrder = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([id, count]) => ({ id, count, pct: Math.round((count / total) * 100) }));

  const barColors = {
    democracy: 'bg-democracy',
    techno: 'bg-techno',
    dark: 'bg-dark',
  };

  const reflectionQuestions = [
    'Welche Entscheidung fiel dir am schwersten – und warum?',
    'Hätten sich deine Entscheidungen geändert, wenn du die andere Rolle gewählt hättest?',
    'Welche Perspektive findest du am überzeugendsten – und welche am gefährlichsten?',
    'Gibt es einen Kompromiss zwischen den drei Perspektiven, den du für tragfähig hältst?',
    'Wie beeinflusst dein eigener beruflicher/persönlicher Kontext deine Bewertung?',
  ];

  const courseConnections = [
    {
      concept: 'Epistemologische Crux (Ulrich)',
      connection:
        'Jede Perspektive beansprucht eine andere Form von "Wissen" als Grundlage für Entscheidungen – Bürgerwissen, technisches Expertenwissen oder Elite-Weisheit.',
    },
    {
      concept: 'Axiologische Crux (Ulrich)',
      connection:
        'Die Wertekonflikte in dieser Simulation spiegeln Ulrichs "unendliches Dreieck" wider: Zwischen dem was ist, was sein soll und was sein kann.',
    },
    {
      concept: 'Ethische Theorien (Gal et al., 2022)',
      connection:
        'Die Digital-Democracy-Perspektive betont deontologische Prinzipien (Rechte, Pflichten), Techno-Optimismus tendiert zum Konsequentialismus (Ergebnisorientierung), und Dark Enlightenment argumentiert mit einer spezifischen Form der Tugendethik (Exzellenz der Wenigen).',
    },
    {
      concept: 'Giving Voice to Values (GVV)',
      connection:
        'Die Szenarien konfrontierten dich mit Situationen, in denen du deine Werte artikulieren und verteidigen musstest – das Kernprinzip von GVV.',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <div className="text-5xl mb-4">🪞</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Reflexion</h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              Dein Entscheidungsprofil und Impulse zur Vertiefung
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="bg-surface rounded-2xl p-8 border border-surface-light mb-8">
            <h3 className="font-bold text-lg mb-6">Dein Perspektiven-Profil</h3>
            <div className="space-y-4">
              {perspectiveOrder.map((p) => (
                <div key={p.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <PerspectiveTag perspective={p.id} />
                    <span className="text-sm text-text-secondary">
                      {p.count} von {total} ({p.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-3 bg-surface-light rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColors[p.id]} rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-text-secondary leading-relaxed">
              {perspectiveOrder[0].pct >= 75
                ? `Du hast dich klar für die Perspektive "${PERSPECTIVES[perspectiveOrder[0].id].name}" entschieden. Das zeigt eine starke Wertebindung – birgt aber auch die Gefahr blinder Flecken.`
                : perspectiveOrder[0].pct >= 50
                  ? `Dein Profil zeigt eine Tendenz zur "${PERSPECTIVES[perspectiveOrder[0].id].name}"-Perspektive, aber du bist offen für andere Ansätze. Ein reflektierter Balanceakt.`
                  : 'Dein Profil zeigt eine bemerkenswerte Balance zwischen den Perspektiven. Du wägst situativ ab – eine Stärke, die aber auch Unentschlossenheit bedeuten kann.'}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="bg-surface rounded-2xl p-8 border border-surface-light mb-8">
            <h3 className="font-bold text-lg mb-4">Kursbezüge</h3>
            <div className="space-y-4">
              {courseConnections.map((cc, index) => (
                <div
                  key={index}
                  className="bg-surface-light/30 rounded-xl p-4 border border-surface-light"
                >
                  <p className="text-sm font-medium text-accent-blue mb-1">
                    {cc.concept}
                  </p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {cc.connection}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={600}>
          <div className="bg-surface rounded-2xl p-8 border border-surface-light mb-8">
            <h3 className="font-bold text-lg mb-4">Reflexionsfragen</h3>
            <ul className="space-y-3">
              {reflectionQuestions.map((q, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed"
                >
                  <span className="text-accent-purple font-bold mt-0.5">
                    {index + 1}.
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={800}>
          <div className="bg-gradient-to-r from-accent-blue/10 via-accent-purple/10 to-accent-green/10 rounded-2xl p-8 border border-surface-light mb-8">
            <h3 className="font-bold text-lg mb-3">Quellen &amp; Vertiefung</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                → Gal, U., Jensen, T. B., &amp; Stein, M.-K. (2022). Research
                perspectives: Toward theoretical rigor in ethical analysis of
                algorithmic decision-making systems. <em>Information Systems
                Journal</em>.
              </li>
              <li>
                → Herwix, A. et al. (2022). Ethics in Information Systems and
                Design Science Research. <em>DESRIST 2022</em>.
              </li>
              <li>
                → Gentile, M. C. (2010). <em>Giving Voice to Values</em>. Yale
                University Press.
              </li>
              <li>
                → Ulrich, P. (2008). <em>Integrative Wirtschaftsethik</em>.
                Haupt Verlag.
              </li>
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={1000}>
          <div className="flex gap-4">
            <button
              onClick={onRestart}
              className="flex-1 py-4 bg-surface hover:bg-surface-light border border-surface-light rounded-xl font-semibold transition-all duration-300 hover:border-accent-blue/50 cursor-pointer"
            >
              🔄 Andere Rolle ausprobieren
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={1200}>
          <p className="text-center text-xs text-text-secondary/50 mt-12">
            Das Digitale Dilemma – Lernartefakt | Ethik in der
            Wirtschaftsinformatik
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
