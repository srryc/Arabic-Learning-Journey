interface ProgressBarProps {
  percent: number;
}

export default function ProgressBar({ percent }: ProgressBarProps) {
  return (
    <div className="global-progress-bar">
      <div className="global-progress-bar__track">
        <div
          className="global-progress-bar__fill"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="global-progress-bar__label">{percent}%</span>
    </div>
  );
}
