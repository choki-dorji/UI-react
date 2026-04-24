export default function ProgressBar({ value = 0, label = "Progress" }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="progress-row"><span>{label}</span><span>{v}%</span></div>
      <div className="progress"><span style={{ width: `${v}%` }} /></div>
    </div>
  );
}
