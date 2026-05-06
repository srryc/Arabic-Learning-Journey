interface StarRatingProps {
  total: number;
  earned: number;
}

export default function StarRating({ total, earned }: StarRatingProps) {
  return (
    <div className="star-rating">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`star-rating__star ${i < earned ? "star-rating__star--earned" : ""}`}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
