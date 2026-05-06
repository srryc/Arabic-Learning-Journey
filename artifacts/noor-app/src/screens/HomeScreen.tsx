import { useState } from "react";
import ProgressBar from "../components/ProgressBar";
import LevelCard from "../components/LevelCard";
import { NoorProgress, getOverallPercent, resetProgress } from "../utils/progress";

interface HomeScreenProps {
  progress: NoorProgress;
  onStartLevel: (level: number) => void;
  onProgressReset: () => void;
}

export default function HomeScreen({ progress, onStartLevel, onProgressReset }: HomeScreenProps) {
  const [showSettings, setShowSettings] = useState(false);
  const percent = getOverallPercent(progress);

  const handleReset = () => {
    resetProgress();
    onProgressReset();
    setShowSettings(false);
  };

  return (
    <div className="home-screen">
      {/* Animated background */}
      <div className="home-bg" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className={`home-bg__shape home-bg__shape--${(i % 4) + 1}`} />
        ))}
      </div>

      {/* Settings gear */}
      <button
        className="home-settings-btn"
        onClick={() => setShowSettings(true)}
        aria-label="الإعدادات"
      >
        ⚙️
      </button>

      {/* Top progress bar */}
      <ProgressBar percent={percent} />

      {/* Logo & title */}
      <header className="home-header">
        <div className="home-logo">
          <span className="home-logo__star">✨</span>
          <h1 className="home-logo__name">أريام</h1>
        </div>
        <p className="home-subtitle">رفيقك في رحلة القراءة</p>
        <button className="home-start-btn pulse" onClick={() => onStartLevel(1)}>
          ابدأ الآن
        </button>
      </header>

      {/* Level cards */}
      <section className="home-levels">
        <LevelCard
          icon="📖"
          title="مستوى الحروف المتشابهة"
          description="تعرّف على الحروف المتشابهة وميّز بينها"
          locked={false}
          complete={progress.level1Complete}
          stars={progress.level1Stars}
          onClick={() => onStartLevel(1)}
        />
        <LevelCard
          icon="🖼️"
          title="مستوى الكلمات"
          description="صل الكلمة بالصورة الصحيحة"
          locked={progress.unlockedLevel < 2}
          complete={progress.level2Complete}
          stars={progress.level2Stars}
          onClick={() => onStartLevel(2)}
        />
        <LevelCard
          icon="👁️"
          title="التمييز البصري"
          description="ابحث عن الكلمات المتطابقة"
          locked={progress.unlockedLevel < 3}
          complete={progress.level3Complete}
          stars={progress.level3Stars}
          onClick={() => onStartLevel(3)}
        />
      </section>

      {/* Credits footer */}
      <footer className="home-credits">
        <div className="home-credits__inner">
          <p className="home-credits__row">
            <span className="home-credits__label">إعداد الطلاب:</span>
            <span className="home-credits__value">ايمن | راما</span>
          </p>
          <p className="home-credits__row">
            <span className="home-credits__label">إشراف:</span>
            <span className="home-credits__value">الدكتورة اسمهان حاجو</span>
          </p>
        </div>
      </footer>

      {/* Settings modal */}
      {showSettings && (
        <div className="modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal__title">الإعدادات</h2>
            <p className="modal__text">هل تريد إعادة ضبط تقدمك؟</p>
            <button className="modal__reset-btn" onClick={handleReset}>
              إعادة ضبط التقدم 🔄
            </button>
            <button className="modal__close-btn" onClick={() => setShowSettings(false)}>
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
