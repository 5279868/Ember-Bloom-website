import { useId } from 'react'

/** Simplified street sketch: the real address street plus its nearest cross street on Portland's grid. */
export default function MapThumb({ location }) {
  const id = useId()
  const { street, cross, vertical, name, address } = location
  return (
    <svg viewBox="0 0 320 170" role="img" aria-label={`Map sketch showing ${name} on ${street}`} className="block w-full bg-[#efe4d2]" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="46" height="38" patternUnits="userSpaceOnUse" x={address.length * 3} y="9">
          <rect width="46" height="38" fill="#fdf8ee" />
          <rect x="4" y="4" width="38" height="30" rx="2" fill="#ecdfca" />
          <rect x="7" y="7" width="14" height="10" fill="#e0cfb4" />
          <rect x="25" y="19" width="13" height="12" fill="#e0cfb4" />
        </pattern>
      </defs>
      <rect width="320" height="170" fill={`url(#${id})`} />
      <rect x={vertical ? 30 : 214} y={vertical ? 24 : 104} width="72" height="50" rx="3" fill="#c6d0a6" />
      {vertical ? <path d="M160 0v170" stroke="#fff" strokeWidth="17" /> : (
        <>
          <path d="M160 0v170" stroke="#fff" strokeWidth="11" />
          <path d="M0 92h320" stroke="#fff" strokeWidth="17" />
        </>
      )}
      <g fontFamily="Inter Variable, Inter, sans-serif" fontSize="11" fontWeight="600" fill="#5f4a3c">
        {vertical ? <text transform="translate(164 158) rotate(-90)">{street}</text> : (
          <>
            <text x="14" y="96">{street}</text>
            <text transform="translate(164 162) rotate(-90)" fontSize="10">{cross}</text>
          </>
        )}
      </g>
      <g className="origin-[160px_84px] transition-transform duration-300 group-hover:-translate-y-1">
        <ellipse cx="160" cy="87" rx="9" ry="3" fill="#3c1a0b" opacity=".25" />
        <path d="M160 86c-13-16-19-25-19-34a19 19 0 0 1 38 0c0 9-6 18-19 34z" fill="#92400e" />
        <ellipse cx="160" cy="51" rx="6" ry="8.500" transform="rotate(24 160 51)" fill="#fffbeb" />
        <path d="M162.500 44c-3.500 4 .5 7.500-4 14" fill="none" stroke="#92400e" strokeWidth="1.600" />
      </g>
    </svg>
  )
}
