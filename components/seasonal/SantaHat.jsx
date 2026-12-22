// A small Santa hat drawn in SVG, positioned by the parent through className.
const SantaHat = ({ className = '' }) => (
    <svg viewBox="0 0 64 56" aria-hidden="true" className={`pointer-events-none select-none drop-shadow-md ${className}`}>
        <path
            d="M7 43 C 9 25, 21 7, 38 5 C 49 4, 57 11, 58 22 C 53 16, 47 15, 44 21 C 42 27, 47 36, 53 43 Z"
            fill="#dc2626"
        />
        <path d="M44 21 C 42 27, 47 36, 53 43 L 44 43 C 41 36, 39 28, 44 21 Z" fill="#b91c1c" />
        <path d="M14 30 C 20 18, 28 11, 37 9" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
        <rect x="3" y="40" width="54" height="13" rx="6.5" fill="#f8fafc" />
        <path d="M7 47 h46" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 5" />
        <circle cx="57" cy="24" r="6.5" fill="#f8fafc" />
        <circle cx="55" cy="22" r="2" fill="#ffffff" />
    </svg>
);

export default SantaHat;
