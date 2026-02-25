import { ROLES } from '../data/scenarios';
import FadeIn from './FadeIn';

export default function RoleSelect({ onSelect }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Wähle deine Rolle
          </h2>
          <p className="text-text-secondary text-center mb-12 max-w-xl mx-auto">
            Deine Perspektive bestimmt den Kontext deiner Entscheidungen –
            aber die ethischen Dilemmata bleiben die gleichen.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          {Object.values(ROLES).map((role, index) => (
            <FadeIn key={role.id} delay={200 + index * 150}>
              <button
                onClick={() => onSelect(role.id)}
                className="w-full text-left p-8 bg-surface rounded-2xl border border-surface-light hover:border-accent-blue/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-accent-blue/10 group cursor-pointer"
              >
                <div className="text-5xl mb-4">{role.icon}</div>
                <h3 className="text-2xl font-bold mb-1 group-hover:text-accent-blue transition-colors">
                  {role.title}
                </h3>
                <p className="text-accent-blue/70 text-sm font-medium mb-3">
                  {role.subtitle}
                </p>
                <p className="text-text-secondary leading-relaxed">
                  {role.description}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
