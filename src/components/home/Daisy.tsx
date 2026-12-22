const PETALS = 13;

export default function Daisy() {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true">
      {Array.from({ length: PETALS }, (_, i) => (
        <g key={i} transform={`rotate(${Math.round((i * 36000) / PETALS) / 100})`}>
          <ellipse
            className="petal"
            style={{ animationDelay: `${i * 38}ms` }}
            cx="0" cy="-59" rx="15" ry="37"
            fill="#fff" stroke="#d8d5c8" strokeWidth="1.5"
          />
        </g>
      ))}
      <circle r="27" fill="#e9a91c" />
      <circle r="20" fill="#f7bf33" />
    </svg>
  );
}
