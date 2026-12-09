import { useClock } from '../../hooks/useClock';

export default function ClockChip() {
  const { time, date } = useClock();

  return (
    <div className="clock-chip" aria-label={`Local time: ${time}, ${date}`}>
      <span className="clock-label">Local time</span>
      <span className="clock-time">{time}</span>
      <span className="clock-sep" aria-hidden="true">•</span>
      <span className="clock-date">{date}</span>
    </div>
  );
}
