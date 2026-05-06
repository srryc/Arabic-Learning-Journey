import { useState, useEffect, useCallback, useRef } from "react";
import { level3Questions } from "../data/level3Data";
import { speakArabic } from "../utils/speech";
import { playCorrectSound, playWrongSound, playLevelCompleteSound } from "../utils/sounds";
import StarRating from "../components/StarRating";
import ConfettiEffect from "../components/ConfettiEffect";

interface Level3ScreenProps {
  onComplete: (stars: number) => void;
  onHome: () => void;
}

export default function Level3Screen({ onComplete, onHome }: Level3ScreenProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [wrongSelected, setWrongSelected] = useState<Set<number>>(new Set());
  const [solved, setSolved] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const advancingRef = useRef(false);

  const current = level3Questions[questionIndex];
  const correctSet = new Set(current.correct);

  const resetRound = useCallback(() => {
    setSelected(new Set());
    setWrongSelected(new Set());
    setSolved(false);
    advancingRef.current = false;
  }, []);

  useEffect(() => {
    resetRound();
  }, [questionIndex, resetRound]);

  const handleSpeakClick = () => {
    try { speakArabic(current.target); } catch (e) { console.warn("Speech failed silently:", e); }
  };

  const handleCardClick = (index: number) => {
    if (solved || advancingRef.current || selected.has(index)) return;

    const isCorrect = correctSet.has(index);

    if (isCorrect) {
      playCorrectSound();
      const newSelected = new Set(selected);
      newSelected.add(index);
      setSelected(newSelected);

      const allFound = current.correct.every((i) => newSelected.has(i));
      if (allFound) {
        advancingRef.current = true;
        setSolved(true);
        playLevelCompleteSound();
        setConfetti(true);
        setTimeout(() => setConfetti(false), 100);
        const newStars = Math.min(stars + 1, 5);
        setStars(newStars);
        setTimeout(() => {
          try { speakArabic("ممتاز! لقد أتممت المستوى"); } catch (e) { console.warn("Speech failed silently:", e); }
        }, 600);
        setTimeout(() => {
          if (questionIndex >= level3Questions.length - 1) {
            onComplete(newStars);
          } else {
            setQuestionIndex((q) => q + 1);
          }
        }, 1600);
      }
    } else {
      playWrongSound();
      setTimeout(() => {
        try { speakArabic("حاول مرة أخرى"); } catch (e) { console.warn("Speech failed silently:", e); }
      }, 600);
      const newWrong = new Set(wrongSelected);
      newWrong.add(index);
      setWrongSelected(newWrong);
      setTimeout(() => {
        setWrongSelected((prev) => {
          const next = new Set(prev);
          next.delete(index);
          return next;
        });
      }, 600);
    }
  };

  return (
    <div className="level-screen level3-screen">
      <ConfettiEffect trigger={confetti} type="small" />

      <div className="level-header">
        <button className="back-btn" onClick={onHome}>← الرئيسية</button>
        <h2 className="level-title">مستوى التمييز البصري</h2>
        <StarRating total={5} earned={stars} />
      </div>

      <p className="level3-instruction-text">
        اضغط على كل الكلمات المطابقة للكلمة أعلاه
      </p>

      <div className="level3-target-card">
        <div className="level3-target-word">{current.target}</div>
        <button
          className="speak-btn"
          onClick={handleSpeakClick}
          aria-label="استمع للكلمة"
          title="استمع إلى النطق"
        >
          🔊
        </button>
      </div>

      <div className="level3-grid" key={questionIndex}>
        {current.grid.map((word, i) => {
          const isCorrectSelected = selected.has(i);
          const isWrong = wrongSelected.has(i);

          let cardClass = "level3-grid-card";
          if (isCorrectSelected) cardClass += " level3-grid-card--correct";
          if (isWrong) cardClass += " level3-grid-card--wrong";

          return (
            <button
              key={`${questionIndex}-${i}`}
              className={cardClass}
              onClick={() => handleCardClick(i)}
              disabled={isCorrectSelected || solved}
            >
              {word}
            </button>
          );
        })}
      </div>

      <div className="level3-footer">
        <span className="level3-progress-badge">
          {questionIndex + 1} / {level3Questions.length}
        </span>
        <span className="level3-found-text">
          تم إيجاد {selected.size} من {current.correct.length} كلمات
        </span>
      </div>

      {solved && (
        <div className="level3-feedback level3-feedback--correct">
          🌟 رائع! وجدت كل الكلمات المتطابقة!
        </div>
      )}
    </div>
  );
}
