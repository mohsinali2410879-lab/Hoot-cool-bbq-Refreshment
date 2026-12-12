import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Phone, Truck } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { MenuSection } from './components/MenuSection';
import { VoicePromoSection } from './components/VoicePromoSection';
import { DeliveryLocationSection } from './components/DeliveryLocationSection';
import { CartEntry, OrderDrawer } from './components/OrderDrawer';
import { DELIVERY_AREAS, MenuItem, RESTAURANT_INFO } from './data/menu';

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedAreaId, setSelectedAreaId] = useState(DELIVERY_AREAS[0].id);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const quantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of cart) {
      map[entry.item.id] = entry.quantity;
    }
    return map;
  }, [cart]);

  const totalCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const handleAddItem = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f8f8fa] text-zinc-900">
      <Navbar cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
                <div className="space-y-5">
                  <p className="text-xs font-medium text-zinc-500">
                    Babu Plaza, Dhok Awan · Near Imtiaz Mall · DHA Phase 2, Islamabad
                  </p>

                  <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.08] text-balance">
                    Hot Cool BBQ, Fresh Fish &amp; Refreshments
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                    Aaiye Hot Cool BBQ par — jahan milta hai zabardast charcoal Tikka, Seekh
                    Kabab, fresh Grill aur Fried Fish, crispy street snacks, aur garma-garam Doodh
                    Patti Chai. 2 km ki range mein fast home delivery.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore Full Menu</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href={RESTAURANT_INFO.telHref}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-white border border-zinc-300 hover:border-zinc-900 text-zinc-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-4 h-4 text-red-700" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{RESTAURANT_INFO.phoneRaw}</span>
                    </a>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-red-700" aria-hidden="true" />
                    <span>2 km Home Delivery</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                    <span>Shop 13, 14, 15, Babu Plaza</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Aap ki aamad ka shukriya</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                {heroImgFailed ? (
                  <div className="w-full h-full min-h-[300px] rounded-2xl bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-end text-white">
                    <p className="text-xs text-zinc-400">Live Charcoal Sigri</p>
                    <p className="font-display text-2xl font-bold mt-1">
                      Tikka, Malai Boti &amp; Seekh Kabab
                    </p>
                  </div>
                ) : (
                  <div className="relative w-full h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-200">
                    <img
                      src={RESTAURANT_INFO.heroImage}
                      alt="Charcoal BBQ skewers with Chicken Tikka, Seekh Kabab, and Malai Boti sizzling over live coals"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6">
                      <p className="text-xs text-zinc-300">
                        Live Charcoal Grill · Fresh Fish · Evening Tea
                      </p>
                      <p className="font-display text-lg font-semibold text-white mt-0.5">
                        Fresh off the coals at Babu Plaza, DHA Phase 2
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Full-Width 4-Column Highlights Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-zinc-200 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
              <a
                href="#cat-tikka-boti"
                className="p-5 hover:bg-zinc-50 transition-colors block"
              >
                <p className="font-mono tabular-nums text-xs text-zinc-400">01</p>
                <p className="font-display text-base font-semibold text-zinc-900 mt-1">
                  BBQ &amp; Seekh Kabab
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Chicken Tikka, Kalmi, Malai Boti &amp; Reshmi Kabab
                </p>
              </a>

              <a
                href="#cat-fish-special"
                className="p-5 hover:bg-zinc-50 transition-colors block"
              >
                <p className="font-mono tabular-nums text-xs text-zinc-400">02</p>
                <p className="font-display text-base font-semibold text-zinc-900 mt-1">
                  Fish Special
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Grill Fish, Lahori Fried Fish &amp; Fish Pakora
                </p>
              </a>

              <a
                href="#cat-snacks-fried"
                className="p-5 hover:bg-zinc-50 transition-colors block"
              >
                <p className="font-mono tabular-nums text-xs text-zinc-400">03</p>
                <p className="font-display text-base font-semibold text-zinc-900 mt-1">
                  Snacks &amp; Chai
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Samosa, Naan Pakora, Fries &amp; Doodh Patti Chai
                </p>
              </a>

              <a
                href="#delivery"
                className="p-5 hover:bg-zinc-50 transition-colors block"
              >
                <p className="font-mono tabular-nums text-xs text-zinc-400">04</p>
                <p className="font-display text-base font-semibold text-zinc-900 mt-1">
                  2 km Home Delivery
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Free doorstep dispatch · Call 03025846170
                </p>
              </a>
            </div>
          </div>
        </section>

        <MenuSection
          quantities={quantities}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
        />

        <VoicePromoSection />

        <DeliveryLocationSection
          selectedAreaId={selectedAreaId}
          onSelectArea={setSelectedAreaId}
          onOpenCart={() => setIsCartOpen(true)}
        />
      </main>

      <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <p className="font-display text-lg font-bold text-white">
              {RESTAURANT_INFO.brandFull}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {RESTAURANT_INFO.address}
            </p>
            <p className="text-xs text-zinc-400">
              2 km Home Delivery · Aap ki aamad ka shukriya
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 text-sm">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-400">Quick Links</p>
              <ul className="space-y-1.5 text-zinc-300">
                <li>
                  <a href="#menu" className="hover:text-white transition-colors">
                    Full Menu
                  </a>
                </li>
                <li>
                  <a href="#cat-fish-special" className="hover:text-white transition-colors">
                    Fish Special
                  </a>
                </li>
                <li>
                  <a href="#voice-promo" className="hover:text-white transition-colors">
                    Voice Promo Studio
                  </a>
                </li>
                <li>
                  <a href="#delivery" className="hover:text-white transition-colors">
                    2 km Delivery Checker
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-400">Order &amp; Contact</p>
              <p>
                <a
                  href={RESTAURANT_INFO.telHref}
                  className="font-mono tabular-nums text-white hover:underline underline-offset-4"
                >
                  {RESTAURANT_INFO.phoneRaw}
                </a>
              </p>
              <p>
                <a
                  href={RESTAURANT_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  Message on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} {RESTAURANT_INFO.brandFull}</span>
          <span>DHA Phase 2, Islamabad</span>
        </div>
      </footer>

      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        selectedAreaId={selectedAreaId}
        onSelectArea={setSelectedAreaId}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
