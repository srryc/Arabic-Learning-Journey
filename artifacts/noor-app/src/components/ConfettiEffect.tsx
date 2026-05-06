import { useEffect } from "react";
import confetti from "canvas-confetti";

interface ConfettiEffectProps {
  trigger: boolean;
  type?: "small" | "big" | "grand";
}

export default function ConfettiEffect({ trigger, type = "small" }: ConfettiEffectProps) {
  useEffect(() => {
    if (!trigger) return;

    const colors = ["#A8D8EA", "#FFD3B5", "#FFAAA5", "#B5EAD7", "#FFD700"];

    if (type === "small") {
      confetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.7 },
        colors,
      });
    } else if (type === "big") {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors,
      });
      setTimeout(() => {
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors,
        });
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors,
        });
      }, 300);
    } else if (type === "grand") {
      const end = Date.now() + 3000;
      const interval = setInterval(() => {
        if (Date.now() > end) {
          clearInterval(interval);
          return;
        }
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.65 },
          colors,
        });
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.65 },
          colors,
        });
      }, 350);
    }
  }, [trigger, type]);

  return null;
}
