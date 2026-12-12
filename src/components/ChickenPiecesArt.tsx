export function ChickenPiecesArt() {
  return (
    <div className="relative w-full aspect-[4/3] bg-zinc-900 rounded-xl overflow-hidden flex flex-col justify-between p-6 text-zinc-100 border border-zinc-800">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 25%, rgba(185, 28, 28, 0.45), transparent 55%), radial-gradient(circle at 20% 85%, rgba(217, 119, 6, 0.35), transparent 50%)',
        }}
      />

      <div className="relative flex items-center justify-between text-xs text-zinc-400">
        <span>Live Charcoal Cuts</span>
        <span className="font-mono tabular-nums">6 Cuts</span>
      </div>

      <div className="relative my-auto py-3 flex items-center justify-center">
        <svg
          viewBox="0 0 280 120"
          className="w-full max-w-[240px] h-auto"
          fill="none"
          aria-hidden="true"
        >
          {/* Charcoal grill grates */}
          <line x1="20" y1="86" x2="260" y2="86" stroke="#52525b" strokeWidth="2" strokeLinecap="round" />
          <line x1="34" y1="96" x2="246" y2="96" stroke="#3f3f46" strokeWidth="2" strokeLinecap="round" />
          {/* Glowing embers */}
          <circle cx="72" cy="106" r="5" fill="#dc2626" opacity="0.85" />
          <circle cx="110" cy="108" r="7" fill="#ea580c" opacity="0.75" />
          <circle cx="145" cy="105" r="6" fill="#dc2626" opacity="0.9" />
          <circle cx="182" cy="108" r="5" fill="#f59e0b" opacity="0.7" />
          <circle cx="212" cy="106" r="6" fill="#dc2626" opacity="0.8" />
          {/* Skewers */}
          <line x1="24" y1="54" x2="256" y2="54" stroke="#a1a1aa" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="256" cy="54" r="5" stroke="#a1a1aa" strokeWidth="2" />
          {/* Chicken cuts silhouettes */}
          <rect x="46" y="40" width="38" height="28" rx="10" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1.2" strokeOpacity="0.4" />
          <rect x="98" y="38" width="44" height="32" rx="12" fill="#c2410c" stroke="#fdba74" strokeWidth="1.2" strokeOpacity="0.4" />
          <rect x="156" y="42" width="32" height="24" rx="8" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.2" strokeOpacity="0.4" />
          <rect x="200" y="41" width="34" height="26" rx="9" fill="#b45309" stroke="#fcd34d" strokeWidth="1.2" strokeOpacity="0.4" />
          {/* Smoke wisps */}
          <path d="M65 30 C61 20, 72 16, 68 6" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M122 28 C118 18, 130 14, 125 4" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M174 32 C170 22, 180 18, 176 8" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-300">
        <span>Leg · Chest · Wings · Domchi · Potta · Kaleji</span>
      </div>
    </div>
  );
}
