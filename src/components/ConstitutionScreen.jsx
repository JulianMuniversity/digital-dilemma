import { generateConstitution, generateManifesto } from '../data/constitution';
import FadeIn from './FadeIn';
import PerspectiveTag from './PerspectiveTag';

export default function ConstitutionScreen({ role, decisions, onContinue }) {
  const isGovernance = role === 'governance';
  const result = isGovernance
    ? generateConstitution(decisions)
    : generateManifesto(decisions);

  const bgAccent = {
    democracy: 'from-democracy/10 to-transparent',
    techno: 'from-techno/10 to-transparent',
    dark: 'from-dark/10 to-transparent',
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <FadeIn>
          <div className="text-center mb-10">
            <div className="text-5xl mb-4">
              {isGovernance ? '📜' : '🏢'}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              {isGovernance
                ? 'Die Verfassung von Nova Polis'
                : 'Das NexaTech Manifest'}
            </h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              Basierend auf deinen Entscheidungen wurde dieses Dokument
              generiert. Es spiegelt dein Werteprofil wider.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div
            className={`bg-gradient-to-b ${bgAccent[result.dominant]} p-8 rounded-2xl border border-surface-light mb-6`}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-text-secondary">Dominante Perspektive:</span>
              <PerspectiveTag perspective={result.dominant} />
            </div>
            <p className="text-text-secondary leading-relaxed italic border-l-2 border-accent-blue/30 pl-4">
              „{result.preamble}"
            </p>
          </div>
        </FadeIn>

        <div className="space-y-4 mb-8">
          {(isGovernance ? result.articles : result.items).map((item, index) => (
            <FadeIn key={index} delay={400 + index * 150}>
              <div className="bg-surface rounded-xl p-6 border border-surface-light">
                {isGovernance && (
                  <div className="text-xs text-accent-blue font-medium mb-2 tracking-wider uppercase">
                    Artikel {item.number}
                  </div>
                )}
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={1000}>
          <div className="bg-surface-light/30 rounded-xl p-5 mb-8 border border-surface-light">
            <p className="text-xs text-text-secondary/70 text-center">
              💡 Dieses Dokument wurde dynamisch aus deinen Entscheidungen
              generiert. Andere Entscheidungen hätten zu anderen{' '}
              {isGovernance ? 'Verfassungsartikeln' : 'Unternehmenswerten'}{' '}
              geführt.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={1100}>
          <button
            onClick={onContinue}
            className="w-full py-4 bg-accent-blue hover:bg-accent-blue/80 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/25 cursor-pointer"
          >
            Zukunftsperspektive 2040 ansehen →
          </button>
        </FadeIn>
      </div>
    </div>
  );
}
