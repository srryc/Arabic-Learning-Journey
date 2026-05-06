import { useState, useRef } from "react";
import { level2Questions } from "../data/level2Data";
import { speakArabic } from "../utils/speech";
import { playCorrectSound, playWrongSound, playLevelCompleteSound } from "../utils/sounds";
import StarRating from "../components/StarRating";
import ConfettiEffect from "../components/ConfettiEffect";

interface Level2ScreenProps {
  onComplete: (stars: number) => void;
  onHome: () => void;
}

export default function Level2Screen({ onComplete, onHome }: Level2ScreenProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [confetti, setConfetti] = useState(false);
  const isBusy = useRef(false);

  const current = level2Questions[questionIndex];

  const handleSpeakClick = () => {
    try { speakArabic(current.audio); } catch (e) { console.warn("Speech failed silently:", e); }
  };

  const handleChoice = (word: string) => {
    if (selectedChoice !== null || isBusy.current) return;
    isBusy.current = true;
    setSelectedChoice(word);
    const correct = word === current.correctWord;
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

      const isLast = questionIndex >= level2Questions.length - 1;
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
    <div className="level-screen level2-screen">
      <ConfettiEffect trigger={confetti} type="small" />

      <div className="level-header">
        <button className="back-btn" onClick={onHome}>← الرئيسية</button>
        <h2 className="level-title">مستوى الكلمات</h2>
        <StarRating total={5} earned={stars} />
      </div>

      <div className="level2-question-card">
        <span className="level2-image">{current.image}</span>
        <p className="level2-prompt">اختر الكلمة المناسبة للصورة:</p>
        <button
          className="speak-btn"
          onClick={handleSpeakClick}
          aria-label="استمع للكلمة"
          title="استمع إلى النطق"
        >
          🔊
        </button>
      </div>

      <div className="level2-choices" key={questionIndex}>
        {current.choices.map((word) => {
          let cardClass = "level2-choice-card";
          if (selectedChoice === word) {
            cardClass += isCorrect ? " level2-choice-card--correct" : " level2-choice-card--wrong";
          }
          return (
            <button
              key={`${questionIndex}-${word}`}
              className={cardClass}
              onClick={() => handleChoice(word)}
              disabled={selectedChoice !== null}
            >
              {word}
            </button>
          );
        })}
      </div>

      <div className="level2-progress">
        <div className="level2-progress-bar">
          <div
            className="level2-progress-bar__fill"
            style={{ width: `${((questionIndex + 1) / level2Questions.length) * 100}%` }}
          />
        </div>
        <span className="level2-progress-text">
          {questionIndex + 1} / {level2Questions.length}
        </span>
      </div>
    </div>
  );
}
