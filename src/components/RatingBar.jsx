export default function RatingBar({ value, max = 5 }) {
  const pct = (value / max) * 100
  return (
    <div className="rating-bar-wrap">
      <div className="rating-bar">
        <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="rating-val">{value}</span>
    </div>
  )
}
