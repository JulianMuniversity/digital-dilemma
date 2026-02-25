import { useState } from 'react';
import FadeIn from './FadeIn';
import ProgressBar from './ProgressBar';

export default function DecisionScreen({
  scenario,
  scenarioIndex,
  total,
  onDecide,
}) {
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
    setTimeout(() => {
      onDecide(scenario.options[selected].perspective);
    }, 600);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 transition-opacity duration-500 ${confirmed ? 'opacity-0' : 'opacity-100'}`}>
      <div className="max-w-3xl w-full">
        <FadeIn>
          <ProgressBar
            current={scenarioIndex + 1}
            total={total}
            label="Entscheidung"
          />
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            {scenario.title}
          </h2>
          <p className="text-text-secondary mb-8">
            Wie entscheidest du?
          </p>
        </FadeIn>

        <div className="space-y-4 mb-8">
          {scenario.options.map((option, index) => (
            <FadeIn key={option.id} delay={200 + index * 100}>
              <button
                onClick={() => setSelected(index)}
                className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                  selected === index
                    ? 'border-accent-blue/50 bg-surface shadow-lg scale-[1.01]'
                    : 'border-surface-light bg-surface/50 hover:bg-surface hover:border-surface-light'
                }`}
              >
                <h3 className="font-semibold text-lg mb-2">{option.label}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {option.description}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={600}>
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 cursor-pointer ${
              selected !== null
                ? 'bg-accent-blue hover:bg-accent-blue/80 text-white hover:shadow-lg hover:shadow-accent-blue/25'
                : 'bg-surface-light text-text-secondary/50 cursor-not-allowed'
            }`}
          >
            Entscheidung bestätigen
          </button>
        </FadeIn>
      </div>
    </div>
  );
}
