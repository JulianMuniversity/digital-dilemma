import FadeIn from './FadeIn';

export default function StartScreen({ onStart }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl text-center">
        <FadeIn>
          <div className="text-7xl mb-6">⚖️</div>
        </FadeIn>

        <FadeIn delay={200}>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-green bg-clip-text text-transparent">
            Das Digitale Dilemma
          </h1>
        </FadeIn>

        <FadeIn delay={400}>
          <p className="text-xl text-text-secondary mb-3">
            Ein interaktives Lernartefakt
          </p>
          <p className="text-base text-text-secondary/70 mb-10 max-w-lg mx-auto leading-relaxed">
            Drei Perspektiven. Vier Entscheidungen. Eine Zukunft.
            <br />
            Erkunde die Spannungsfelder zwischen Digital Democracy,
            Techno-Optimismus und Dark Enlightenment.
          </p>
        </FadeIn>

        <FadeIn delay={600}>
          <button
            onClick={onStart}
            className="group relative px-10 py-4 bg-accent-blue hover:bg-accent-blue/80 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent-blue/25 cursor-pointer"
          >
            Simulation starten
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </FadeIn>

        <FadeIn delay={800}>
          <div className="mt-16 flex justify-center gap-8 text-text-secondary/50 text-sm">
            <span>🗳️ Digital Democracy</span>
            <span>🚀 Techno-Optimismus</span>
            <span>👁️ Dark Enlightenment</span>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
