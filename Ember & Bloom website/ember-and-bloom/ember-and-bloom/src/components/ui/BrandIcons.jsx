// Lucide no longer ships brand marks, so these three are drawn in its line style.
const Svg = (props) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5" {...props} />

export const Instagram = () => <Svg><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.200 6.800h.01" /></Svg>
export const TikTok = () => <Svg><path d="M14 3v12.500a4 4 0 1 1-4-4" /><path d="M14 3c.3 3 2.300 5 5.500 5.200" /></Svg>
export const Facebook = () => <Svg><path d="M17 3h-2.500A4.500 4.500 0 0 0 10 7.500V21M6.500 12H15" /></Svg>
