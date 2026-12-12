import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { DELIVERY_AREAS, RESTAURANT_INFO } from '../data/menu';
import { DeliveryMapGraphic } from './DeliveryMapGraphic';

interface DeliveryLocationSectionProps {
  selectedAreaId: string;
  onSelectArea: (areaId: string) => void;
  onOpenCart: () => void;
}

export function DeliveryLocationSection({
  selectedAreaId,
  onSelectArea,
  onOpenCart,
}: DeliveryLocationSectionProps) {
  const [copied, setCopied] = useState(false);

  const selectedArea =
    DELIVERY_AREAS.find((a) => a.id === selectedAreaId) ?? DELIVERY_AREAS[0];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="delivery" className="py-16 sm:py-20 border-t border-zinc-200 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: 2 km Delivery Checker */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-red-700">
                Home Delivery Service · 2 km Range
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 text-balance">
                Check Your 2 km Delivery Coverage
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                We deliver hot charcoal BBQ, fish, snacks, and fresh chai straight to your doorstep
                within a 2 km radius of Babu Plaza, Dhok Awan (near Imtiaz Mall, DHA Phase 2,
                Islamabad).
              </p>
            </div>

            <div className="space-y-3">
              <label
                htmlFor="delivery-zone-select"
                className="block text-xs font-medium text-zinc-700"
              >
                Select your sector or landmark
              </label>
              <select
                id="delivery-zone-select"
                value={selectedAreaId}
                onChange={(e) => onSelectArea(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-700"
              >
                {DELIVERY_AREAS.map((area) => (
                  <option key={area.id} value={area.id}>
                    {area.name} — {area.distanceKm.toFixed(1)} km
                  </option>
                ))}
              </select>
            </div>

            <div className="p-5 rounded-xl bg-white border border-zinc-200 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  <Truck
                    className={`w-4 h-4 shrink-0 ${
                      selectedArea.withinRange ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {selectedArea.withinRange
                      ? 'Covered for Home Delivery'
                      : 'Outside 2 km Delivery Range'}
                  </span>
                </div>
                <span className="font-mono tabular-nums text-xs font-medium text-zinc-600">
                  {selectedArea.etaMinutes}
                </span>
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed">{selectedArea.note}</p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="px-4 py-2 min-h-[40px] rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Open Order Bag
                </button>
                <a
                  href={RESTAURANT_INFO.telHref}
                  className="px-4 py-2 min-h-[40px] rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Architectural Delivery Map & Storefront Address */}
          <div id="location" className="lg:col-span-6 space-y-6">
            <DeliveryMapGraphic
              selectedDistanceKm={selectedArea.distanceKm}
              selectedAreaName={selectedArea.name}
              withinRange={selectedArea.withinRange}
            />

            <div className="p-6 rounded-xl bg-white border border-zinc-200 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-zinc-500">
                    Visit Our Kitchen &amp; Seating
                  </p>
                  <h3 className="font-display text-lg font-bold text-zinc-900">
                    {RESTAURANT_INFO.brandFull}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-200 flex flex-wrap items-center gap-3">
                <a
                  href={RESTAURANT_INFO.telHref}
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{RESTAURANT_INFO.phoneRaw}</span>
                </a>

                <a
                  href={`${RESTAURANT_INFO.whatsappBase}?text=${encodeURIComponent(
                    'Assalam-o-Alaikum, I would like to place an order from Hot Cool BBQ & Refreshments.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>WhatsApp Order</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
