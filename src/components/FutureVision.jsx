import { useState } from 'react';
import { getFutureData } from '../data/future';
import FadeIn from './FadeIn';
import PerspectiveTag from './PerspectiveTag';

export default function FutureVision({ role, decisions, onContinue }) {
  const [phase, setPhase] = useState('positive');
  const futureData = getFutureData(role, decisions);

  if (phase === 'positive') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <FadeIn>
            <div className="text-center mb-10">
              <div className="text-5xl mb-4">🌟</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                {futureData.positive.title}
              </h2>
              <p className="text-text-secondary">
                {futureData.positive.subtitle}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="text-sm text-text-secondary">Geprägt durch:</span>
              <PerspectiveTag perspective={futureData.dominant} />
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {futureData.positive.stats.map((stat, index) => (
              <FadeIn key={index} delay={400 + index * 150}>
                <div className="bg-surface rounded-xl p-5 border border-surface-light text-center">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-2xl md:text-3xl font-bold text-accent-green mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {stat.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={1000}>
            <button
              onClick={() => setPhase('critical')}
              className="w-full py-4 bg-surface hover:bg-surface-light border border-surface-light rounded-xl font-semibold transition-all duration-300 hover:border-accent-amber/50 cursor-pointer group"
            >
              <span className="text-accent-amber">Aber warte...</span>
              <span className="ml-2 text-text-secondary group-hover:text-text-primary transition-colors">
                Was wurde dafür geopfert? →
              </span>
            </button>
          </FadeIn>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <FadeIn>
          <div className="text-center mb-10">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-accent-red">
              {futureData.critical.title}
            </h2>
            <p className="text-text-secondary">
              {futureData.critical.subtitle}
            </p>
          </div>
        </FadeIn>

        <div className="space-y-6 mb-10">
          {futureData.critical.consequences.map((consequence, index) => (
            <FadeIn key={index} delay={300 + index * 300}>
              <div className="bg-surface rounded-xl p-6 border border-accent-red/20">
                <h3 className="font-bold text-lg text-accent-red mb-2">
                  {consequence.headline}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {consequence.text}
                </p>
                <div className="bg-accent-red/10 rounded-lg px-4 py-2">
                  <p className="text-xs text-accent-red font-medium">
                    📊 {consequence.stat}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={1000}>
          <div className="bg-surface-light/30 rounded-xl p-6 mb-8 border border-surface-light">
            <p className="text-text-secondary text-sm leading-relaxed text-center">
              💭 Jede Entscheidung hat Konsequenzen – auch die, die wir erst
              Jahre später sehen. Die Frage ist nicht, ob wir Kompromisse
              eingehen, sondern welche wir bewusst akzeptieren.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={1200}>
          <button
            onClick={onContinue}
            className="w-full py-4 bg-accent-blue hover:bg-accent-blue/80 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/25 cursor-pointer"
          >
            Zur Reflexion →
          </button>
        </FadeIn>
      </div>
    </div>
  );
}
