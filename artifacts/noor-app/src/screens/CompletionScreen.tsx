import { useEffect, useState } from "react";
import ConfettiEffect from "../components/ConfettiEffect";
import { speakArabic } from "../utils/speech";
import { playLevelCompleteSound } from "../utils/sounds";

interface CompletionScreenProps {
  levelTitle: string;
  stars: number;
  onNext: () => void;
  onHome: () => void;
  isAllDone?: boolean;
}

export default function CompletionScreen({
  levelTitle,
  stars,
  onNext,
  onHome,
  isAllDone,
}: CompletionScreenProps) {
  const [fire, setFire] = useState(false);

  useEffect(() => {
    setFire(true);
    playLevelCompleteSound();
    const text = isAllDone
      ? "أحسنت! لقد أكملت جميع المستويات! أنت بطل!"
      : "لقد أتممت المستوى! أنت رائع!";
    const t = setTimeout(() => {
      try { speakArabic(text); } catch (e) { console.warn("Speech failed silently:", e); }
    }, 600);
    return () => clearTimeout(t);
  }, [isAllDone]);

  return (
    <div className="completion-screen">
      <ConfettiEffect trigger={fire} type={isAllDone ? "grand" : "big"} />

      <div className="completion-card">
        <div className="completion-trophy">{isAllDone ? "🏆" : "🎉"}</div>
        <h2 className="completion-title">
          {isAllDone ? "أحسنت! أكملت كل المستويات!" : `أحسنت! أكملت ${levelTitle}`}
        </h2>
        <div className="completion-stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`completion-star ${i < stars ? "completion-star--earned" : ""}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              ⭐
            </span>
          ))}
        </div>
        <p className="completion-msg">
          {isAllDone
            ? "لقد أتقنت جميع المهارات! استمر في التميز!"
            : "استمر في التعلم والتقدم!"}
        </p>
        <div className="completion-actions">
          {!isAllDone && (
            <button className="btn btn--primary" onClick={onNext}>
              المستوى التالي ▶
            </button>
          )}
          <button className="btn btn--secondary" onClick={onHome}>
            الرئيسية 🏠
          </button>
        </div>
      </div>
    </div>
  );
}
