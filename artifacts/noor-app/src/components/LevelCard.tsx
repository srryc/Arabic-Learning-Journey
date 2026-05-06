interface LevelCardProps {
  icon: string;
  title: string;
  description: string;
  locked: boolean;
  complete: boolean;
  stars: number;
  onClick: () => void;
}

export default function LevelCard({
  icon,
  title,
  description,
  locked,
  complete,
  stars,
  onClick,
}: LevelCardProps) {
  return (
    <button
      className={`level-card ${locked ? "level-card--locked" : ""} ${complete ? "level-card--complete" : ""}`}
      onClick={locked ? undefined : onClick}
      disabled={locked}
      aria-label={locked ? `${title} - مقفل` : title}
    >
      {locked && (
        <div className="level-card__lock-overlay">
          <span className="level-card__lock-icon">🔒</span>
        </div>
      )}
      <div className="level-card__icon">{icon}</div>
      <h3 className="level-card__title">{title}</h3>
      <p className="level-card__desc">{description}</p>
      <div className="level-card__stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`level-card__star ${i < stars ? "level-card__star--earned" : ""}`}
          >
            ⭐
          </span>
        ))}
      </div>
      {complete && <div className="level-card__badge">✅ مكتمل</div>}
    </button>
  );
}
