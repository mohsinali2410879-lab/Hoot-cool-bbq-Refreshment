import { RESTAURANT_INFO } from '../data/menu';

interface DeliveryMapGraphicProps {
  selectedDistanceKm: number;
  selectedAreaName: string;
  withinRange: boolean;
}

export function DeliveryMapGraphic({
  selectedDistanceKm,
  selectedAreaName,
  withinRange,
}: DeliveryMapGraphicProps) {
  return (
    <div className="bg-zinc-900 text-zinc-100 rounded-xl p-6 border border-zinc-800">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <p className="text-xs text-zinc-400">Dispatch Hub · DHA Phase 2</p>
          <p className="font-display text-base font-semibold text-white mt-0.5">
            2 km Home Delivery Zone
          </p>
        </div>
        <span className="font-mono tabular-nums text-xs text-zinc-300">
          Radius {RESTAURANT_INFO.deliveryRadiusKm}.0 km
        </span>
      </div>

      <div className="my-5">
        <svg
          viewBox="0 0 420 240"
          className="w-full h-auto rounded-lg bg-zinc-950 border border-zinc-800"
          role="img"
          aria-label="2 km delivery radius around Babu Plaza and Imtiaz Mall in DHA Phase 2 Islamabad"
        >
          {/* Subtle grid */}
          <defs>
            <pattern id="zoneGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#18181b" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="420" height="240" fill="url(#zoneGrid)" />

          {/* GT Road Corridor */}
          <path d="M 0 185 L 420 155" stroke="#27272a" strokeWidth="14" />
          <path d="M 0 185 L 420 155" stroke="#3f3f46" strokeWidth="1" strokeDasharray="6 6" />
          <text x="26" y="172" fill="#71717a" fontSize="9" fontFamily="monospace">
            GT ROAD / DHA GATE CORRIDOR
          </text>

          {/* 2km Delivery Circle */}
          <circle
            cx="210"
            cy="115"
            r="88"
            fill="rgba(185, 28, 28, 0.10)"
            stroke="#dc2626"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <circle
            cx="210"
            cy="115"
            r="44"
            fill="rgba(185, 28, 28, 0.08)"
            stroke="#52525b"
            strokeWidth="1"
          />

          {/* Landmarks */}
          <text x="218" y="40" fill="#a1a1aa" fontSize="9" fontFamily="sans-serif">
            DHA Sector C &amp; D
          </text>
          <text x="135" y="75" fill="#a1a1aa" fontSize="9" fontFamily="sans-serif">
            Imtiaz Mall
          </text>
          <circle cx="164" cy="84" r="3" fill="#a1a1aa" />

          <text x="256" y="138" fill="#a1a1aa" fontSize="9" fontFamily="sans-serif">
            Sector A &amp; B
          </text>
          <text x="315" y="182" fill="#71717a" fontSize="9" fontFamily="sans-serif">
            Giga Mall Side
          </text>

          {/* Center Pin: Babu Plaza */}
          <circle cx="210" cy="115" r="7" fill="#dc2626" />
          <circle cx="210" cy="115" r="3" fill="#ffffff" />
          <text x="222" y="112" fill="#ffffff" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
            Babu Plaza (Shop 13-15)
          </text>
          <text x="222" y="125" fill="#d4d4d8" fontSize="9" fontFamily="sans-serif">
            Dhok Awan · Hot Cool BBQ
          </text>

          {/* Radius scale label */}
          <text x="16" y="24" fill="#d4d4d8" fontSize="10" fontFamily="monospace">
            2.0 KM DELIVERY BOUNDARY
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between gap-4 text-xs pt-3 border-t border-zinc-800">
        <span className="text-zinc-300 truncate">{selectedAreaName}</span>
        <span
          className={`font-mono tabular-nums shrink-0 ${
            withinRange ? 'text-emerald-400' : 'text-amber-400'
          }`}
        >
          {selectedDistanceKm.toFixed(1)} km · {withinRange ? 'Deliverable' : 'Pickup Only'}
        </span>
      </div>
    </div>
  );
}
