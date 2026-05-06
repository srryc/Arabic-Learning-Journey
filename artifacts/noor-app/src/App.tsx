import { useState, useCallback } from "react";
import HomeScreen from "./screens/HomeScreen";
import Level1Screen from "./screens/Level1Screen";
import Level2Screen from "./screens/Level2Screen";
import Level3Screen from "./screens/Level3Screen";
import CompletionScreen from "./screens/CompletionScreen";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { loadProgress, saveProgress, defaultProgress, NoorProgress } from "./utils/progress";
import "./styles/global.css";

type Screen =
  | { id: "home" }
  | { id: "level1" }
  | { id: "level2" }
  | { id: "level3" }
  | { id: "completion"; level: number; stars: number };

export default function App() {
  const [progress, setProgress] = useState<NoorProgress>(loadProgress);
  const [screen, setScreen] = useState<Screen>({ id: "home" });

  const goHome = useCallback(() => setScreen({ id: "home" }), []);

  const startLevel = useCallback((level: number) => {
    if (level === 1) setScreen({ id: "level1" });
    else if (level === 2) setScreen({ id: "level2" });
    else if (level === 3) setScreen({ id: "level3" });
  }, []);

  const completeLevel = useCallback(
    (level: number, stars: number) => {
      setProgress((prev) => {
        const updated: NoorProgress = {
          ...prev,
          totalSessions: prev.totalSessions + 1,
        };
        if (level === 1) {
          updated.level1Stars = Math.max(prev.level1Stars, stars);
          updated.level1Complete = true;
          if (prev.unlockedLevel < 2) updated.unlockedLevel = 2;
        } else if (level === 2) {
          updated.level2Stars = Math.max(prev.level2Stars, stars);
          updated.level2Complete = true;
          if (prev.unlockedLevel < 3) updated.unlockedLevel = 3;
        } else if (level === 3) {
          updated.level3Stars = Math.max(prev.level3Stars, stars);
          updated.level3Complete = true;
        }
        saveProgress(updated);
        return updated;
      });
      setScreen({ id: "completion", level, stars });
    },
    []
  );

  const handleProgressReset = useCallback(() => {
    setProgress({ ...defaultProgress });
    setScreen({ id: "home" });
  }, []);

  return (
    <div className="app" dir="rtl" lang="ar">
      {screen.id === "home" && (
        <HomeScreen
          progress={progress}
          onStartLevel={startLevel}
          onProgressReset={handleProgressReset}
        />
      )}
      {screen.id === "level1" && (
        <ErrorBoundary>
          <Level1Screen onComplete={(s) => completeLevel(1, s)} onHome={goHome} />
        </ErrorBoundary>
      )}
      {screen.id === "level2" && (
        <ErrorBoundary>
          <Level2Screen onComplete={(s) => completeLevel(2, s)} onHome={goHome} />
        </ErrorBoundary>
      )}
      {screen.id === "level3" && (
        <ErrorBoundary>
          <Level3Screen onComplete={(s) => completeLevel(3, s)} onHome={goHome} />
        </ErrorBoundary>
      )}
      {screen.id === "completion" && (
        <ErrorBoundary>
          <CompletionScreen
            levelTitle={
              screen.level === 1
                ? "مستوى الحروف"
                : screen.level === 2
                ? "مستوى الكلمات"
                : "مستوى التمييز البصري"
            }
            stars={screen.stars}
            onNext={() => startLevel(screen.level + 1)}
            onHome={goHome}
            isAllDone={screen.level === 3}
          />
        </ErrorBoundary>
      )}
    </div>
  );
}
