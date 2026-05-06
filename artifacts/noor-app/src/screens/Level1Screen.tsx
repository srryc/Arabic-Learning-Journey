import { useState, useRef } from "react";
import { level1Questions } from "../data/level1Data";
import { speakArabic } from "../utils/speech";
import { playCorrectSound, playWrongSound, playLevelCompleteSound } from "../utils/sounds";
import StarRating from "../components/StarRating";
import ConfettiEffect from "../components/ConfettiEffect";

interface Level1ScreenProps {
  onComplete: (stars: number) => void;
  onHome: () => void;
}

export default function Level1Screen({ onComplete, onHome }: Level1ScreenProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [confetti, setConfetti] = useState(false);
  const isBusy = useRef(false);

  const current = level1Questions[questionIndex % level1Questions.length];

  const handleSpeakClick = () => {
    try { speakArabic(current.targetName); } catch (e) { console.warn("Speech failed silently:", e); }
  };

  const handleChoice = (letter: string) => {
    if (selectedChoice !== null || isBusy.current) return;
    isBusy.current = true;
    setSelectedChoice(letter);
    const correct = letter === current.correct;
    setIsCorrect(correct);

    if (correct) {
      playCorrectSound();
      setConfetti(true);
      setTimeout(() => setConfetti(false), 100);
      const newStars = Math.min(stars + 1, 5);
      setStars(newStars);
      setTimeout(() => {
        try { speakArabic("أحسنت!"); } catch (e) { console.warn("Speech failed silently:", e); }
      }, 600);

      const isLast = newStars >= 5 || questionIndex >= 4;
      if (isLast) {
        playLevelCompleteSound();
        setTimeout(() => {
          try { speakArabic("ممتاز! لقد أتممت المستوى"); } catch (e) { console.warn("Speech failed silently:", e); }
        }, 1000);
        setTimeout(() => {
          isBusy.current = false;
          onComplete(newStars);
        }, 1400);
      } else {
        setTimeout(() => {
          setQuestionIndex((q) => q + 1);
          setSelectedChoice(null);
          setIsCorrect(null);
          isBusy.current = false;
        }, 950);
      }
    } else {
      playWrongSound();
      setTimeout(() => {
        try { speakArabic("حاول مرة أخرى"); } catch (e) { console.warn("Speech failed silently:", e); }
      }, 600);
      setTimeout(() => {
        setSelectedChoice(null);
        setIsCorrect(null);
        isBusy.current = false;
      }, 750);
    }
  };

  return (
    <div className="level-screen level1-screen">
      <ConfettiEffect trigger={confetti} type="small" />

      <div className="level-header">
        <button className="back-btn" onClick={onHome}>← الرئيسية</button>
        <h2 className="level-title">مستوى الحروف المتشابهة</h2>
        <StarRating total={5} earned={stars} />
      </div>

      <div className="level1-target-card">
        <p className="level1-prompt">اختر الحرف المطابق:</p>
        <div className="level1-target-letter">{current.target}</div>
        <button
          className="speak-btn"
          onClick={handleSpeakClick}
          aria-label="استمع للحرف"
          title="استمع إلى النطق"
        >
          🔊
        </button>
      </div>

      <div className="level1-choices" key={questionIndex}>
        {current.choices.map((choice) => {
          let cardClass = "level1-choice-card";
          if (selectedChoice === choice.letter) {
            cardClass += isCorrect ? " level1-choice-card--correct" : " level1-choice-card--wrong";
          }
          return (
            <button
              key={`${questionIndex}-${choice.letter}`}
              className={cardClass}
              onClick={() => handleChoice(choice.letter)}
              disabled={selectedChoice !== null}
            >
              <span className="level1-choice-letter">{choice.letter}</span>
            </button>
          );
        })}
      </div>

      <div className="level1-progress-text">
        السؤال {questionIndex + 1} من 5
      </div>
    </div>
  );
}
