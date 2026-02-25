import { useState, useCallback } from 'react';
import { SCENARIOS } from './data/scenarios';
import StartScreen from './components/StartScreen';
import RoleSelect from './components/RoleSelect';
import ScenarioIntro from './components/ScenarioIntro';
import DecisionScreen from './components/DecisionScreen';
import PerspectiveCommentary from './components/PerspectiveCommentary';
import ConstitutionScreen from './components/ConstitutionScreen';
import FutureVision from './components/FutureVision';
import ReflectionScreen from './components/ReflectionScreen';

const SCREENS = {
  START: 'start',
  ROLE_SELECT: 'role_select',
  SCENARIO_INTRO: 'scenario_intro',
  DECISION: 'decision',
  COMMENTARY: 'commentary',
  CONSTITUTION: 'constitution',
  FUTURE: 'future',
  REFLECTION: 'reflection',
};

function App() {
  const [screen, setScreen] = useState(SCREENS.START);
  const [role, setRole] = useState(null);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [decisions, setDecisions] = useState([]);
  const [lastDecision, setLastDecision] = useState(null);

  const scenarios = role ? SCENARIOS[role] : [];
  const currentScenario = scenarios[scenarioIndex];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleStart = useCallback(() => {
    setScreen(SCREENS.ROLE_SELECT);
    scrollToTop();
  }, []);

  const handleRoleSelect = useCallback((selectedRole) => {
    setRole(selectedRole);
    setScenarioIndex(0);
    setDecisions([]);
    setScreen(SCREENS.SCENARIO_INTRO);
    scrollToTop();
  }, []);

  const handleScenarioContinue = useCallback(() => {
    setScreen(SCREENS.DECISION);
    scrollToTop();
  }, []);

  const handleDecision = useCallback(
    (perspective) => {
      setLastDecision(perspective);
      setDecisions((prev) => [...prev, perspective]);
      setScreen(SCREENS.COMMENTARY);
      scrollToTop();
    },
    []
  );

  const handleCommentaryContinue = useCallback(() => {
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex((prev) => prev + 1);
      setScreen(SCREENS.SCENARIO_INTRO);
    } else {
      setScreen(SCREENS.CONSTITUTION);
    }
    scrollToTop();
  }, [scenarioIndex, scenarios.length]);

  const handleConstitutionContinue = useCallback(() => {
    setScreen(SCREENS.FUTURE);
    scrollToTop();
  }, []);

  const handleFutureContinue = useCallback(() => {
    setScreen(SCREENS.REFLECTION);
    scrollToTop();
  }, []);

  const handleRestart = useCallback(() => {
    setScreen(SCREENS.ROLE_SELECT);
    setRole(null);
    setScenarioIndex(0);
    setDecisions([]);
    setLastDecision(null);
    scrollToTop();
  }, []);

  return (
    <div className="min-h-screen">
      {screen === SCREENS.START && <StartScreen onStart={handleStart} />}

      {screen === SCREENS.ROLE_SELECT && (
        <RoleSelect onSelect={handleRoleSelect} />
      )}

      {screen === SCREENS.SCENARIO_INTRO && currentScenario && (
        <ScenarioIntro
          scenario={currentScenario}
          scenarioIndex={scenarioIndex}
          total={scenarios.length}
          onContinue={handleScenarioContinue}
        />
      )}

      {screen === SCREENS.DECISION && currentScenario && (
        <DecisionScreen
          scenario={currentScenario}
          scenarioIndex={scenarioIndex}
          total={scenarios.length}
          onDecide={handleDecision}
        />
      )}

      {screen === SCREENS.COMMENTARY && currentScenario && (
        <PerspectiveCommentary
          chosenPerspective={lastDecision}
          scenarioTitle={currentScenario.title}
          onContinue={handleCommentaryContinue}
        />
      )}

      {screen === SCREENS.CONSTITUTION && (
        <ConstitutionScreen
          role={role}
          decisions={decisions}
          onContinue={handleConstitutionContinue}
        />
      )}

      {screen === SCREENS.FUTURE && (
        <FutureVision
          role={role}
          decisions={decisions}
          onContinue={handleFutureContinue}
        />
      )}

      {screen === SCREENS.REFLECTION && (
        <ReflectionScreen
          role={role}
          decisions={decisions}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
