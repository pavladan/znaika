interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { owl: 48, text: 'text-game-base' },
    md: { owl: 72, text: 'text-game-xl' },
    lg: { owl: 96, text: 'text-game-2xl' },
  }

  const s = sizes[size]

  return (
    <div className="flex items-center gap-3">
      <svg
        width={s.owl}
        height={s.owl}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body */}
        <ellipse cx="50" cy="62" rx="30" ry="34" fill="#FFCA28" />
        {/* Head */}
        <circle cx="50" cy="35" r="26" fill="#FFCA28" />
        {/* Ears (tufts) */}
        <polygon points="28,15 22,2 35,12" fill="#F9A825" />
        <polygon points="72,15 78,2 65,12" fill="#F9A825" />
        {/* Face - white area */}
        <ellipse cx="50" cy="40" rx="18" ry="16" fill="#FFF8F0" />
        {/* Left eye */}
        <circle cx="41" cy="36" r="9" fill="white" />
        <circle cx="41" cy="36" r="6" fill="#2D3748" />
        <circle cx="43" cy="34" r="2" fill="white" />
        {/* Right eye */}
        <circle cx="59" cy="36" r="9" fill="white" />
        <circle cx="59" cy="36" r="6" fill="#2D3748" />
        <circle cx="61" cy="34" r="2" fill="white" />
        {/* Glasses left */}
        <circle cx="41" cy="36" r="10" fill="none" stroke="#42A5F5" strokeWidth="2.5" />
        {/* Glasses right */}
        <circle cx="59" cy="36" r="10" fill="none" stroke="#42A5F5" strokeWidth="2.5" />
        {/* Glasses bridge */}
        <line x1="51" y1="36" x2="49" y2="36" stroke="#42A5F5" strokeWidth="2.5" />
        {/* Beak */}
        <polygon points="50,46 45,51 55,51" fill="#FF7043" />
        {/* Book */}
        <rect x="24" y="74" width="52" height="22" rx="4" fill="#42A5F5" />
        <rect x="24" y="74" width="26" height="22" rx="4" fill="#1976D2" />
        <line x1="50" y1="74" x2="50" y2="96" stroke="white" strokeWidth="1.5" />
        {/* Book lines */}
        <line x1="30" y1="80" x2="44" y2="80" stroke="white" strokeWidth="1.5" opacity="0.6" />
        <line x1="30" y1="85" x2="44" y2="85" stroke="white" strokeWidth="1.5" opacity="0.6" />
        <line x1="30" y1="90" x2="44" y2="90" stroke="white" strokeWidth="1.5" opacity="0.6" />
        <line x1="56" y1="80" x2="70" y2="80" stroke="white" strokeWidth="1.5" opacity="0.6" />
        <line x1="56" y1="85" x2="70" y2="85" stroke="white" strokeWidth="1.5" opacity="0.6" />
        <line x1="56" y1="90" x2="70" y2="90" stroke="white" strokeWidth="1.5" opacity="0.6" />
        {/* Wings */}
        <ellipse cx="22" cy="65" rx="10" ry="18" fill="#F9A825" transform="rotate(-15 22 65)" />
        <ellipse cx="78" cy="65" rx="10" ry="18" fill="#F9A825" transform="rotate(15 78 65)" />
        {/* Feet */}
        <ellipse cx="40" cy="96" rx="8" ry="4" fill="#FF7043" />
        <ellipse cx="60" cy="96" rx="8" ry="4" fill="#FF7043" />
      </svg>

      {showText && (
        <div>
          <div className={`font-extrabold ${s.text} text-game-text leading-none`}>
            Знайка
          </div>
          <div className="text-secondary font-bold text-game-sm leading-tight">
            Учимся играя!
          </div>
        </div>
      )}
    </div>
  )
}
