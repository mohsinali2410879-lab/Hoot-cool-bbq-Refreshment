import { useState, FormEvent } from 'react';
import { Minus, Plus, Trash2, X, Phone, CheckCircle2, MessageCircle } from 'lucide-react';
import { DELIVERY_AREAS, MenuItem, RESTAURANT_INFO } from '../data/menu';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  selectedAreaId: string;
  onSelectArea: (areaId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

interface ConfirmedReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  areaName: string;
  fulfillment: 'delivery' | 'pickup';
  items: CartEntry[];
  totalPkr: number;
  notes: string;
  whatsappUrl: string;
}

export function OrderDrawer({
  isOpen,
  onClose,
  cart,
  selectedAreaId,
  onSelectArea,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  if (!isOpen) return null;

  const selectedArea =
    DELIVERY_AREAS.find((a) => a.id === selectedAreaId) ?? DELIVERY_AREAS[0];
  const subtotalPkr = cart.reduce((sum, entry) => sum + entry.item.pricePkr * entry.quantity, 0);
  const canDeliver = selectedArea.withinRange;
  const effectiveFulfillment = canDeliver ? fulfillment : 'pickup';

  const buildWhatsAppMessage = (orderRef: string) => {
    const lines = [
      `*New Order (${orderRef}) — ${RESTAURANT_INFO.brandFull}*`,
      `Mode: ${effectiveFulfillment === 'delivery' ? 'Home Delivery (2 km)' : 'Self Pickup at Babu Plaza'}`,
      `Area: ${selectedArea.name}`,
      customerName ? `Name: ${customerName.trim()}` : '',
      customerPhone ? `Phone: ${customerPhone.trim()}` : '',
      effectiveFulfillment === 'delivery' && streetAddress
        ? `Address: ${streetAddress.trim()}`
        : '',
      '',
      '*Items:*',
      ...cart.map(
        (c) => `• ${c.quantity}x ${c.item.name} (${c.item.portion}) — Rs. ${c.item.pricePkr * c.quantity}`
      ),
      '',
      `*Estimated Total:* Rs. ${subtotalPkr} (Cash on Delivery / Pickup)`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ].filter(Boolean);

    return `${RESTAURANT_INFO.whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (cart.length === 0) {
      setFormError('Please add at least one menu item before placing your order.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and mobile number so our kitchen can confirm.');
      return;
    }
    if (effectiveFulfillment === 'delivery' && !streetAddress.trim()) {
      setFormError('Please enter your house, apartment, or shop address within 2 km.');
      return;
    }

    const orderCode = `HC-${Math.floor(1000 + Math.random() * 9000)}`;
    const whatsappUrl = buildWhatsAppMessage(orderCode);

    setReceipt({
      orderCode,
      customerName: customerName.trim(),
      phone: customerPhone.trim(),
      address: streetAddress.trim(),
      areaName: selectedArea.name,
      fulfillment: effectiveFulfillment,
      items: [...cart],
      totalPkr: subtotalPkr,
      notes: notes.trim(),
      whatsappUrl,
    });
    onClearCart();
  };

  const handleStartNew = () => {
    setReceipt(null);
    setFormError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag and checkout"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-zinc-200 shadow-2xl">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-900">
              {receipt ? 'Order Summary Prepared' : 'Your Order Bag'}
            </h2>
            <p className="text-xs text-zinc-500">
              2 km Home Delivery · Cash on Delivery · {RESTAURANT_INFO.phoneDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {receipt ? (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Order #{receipt.orderCode} Ready for Dispatch</span>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Send your order directly on WhatsApp or call{' '}
                  <span className="font-mono font-medium text-zinc-900">
                    {RESTAURANT_INFO.phoneDisplay}
                  </span>{' '}
                  to confirm live grill preparation.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Customer</span>
                  <span className="font-medium text-zinc-900">{receipt.customerName}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Mobile</span>
                  <span className="font-mono tabular-nums text-zinc-900">{receipt.phone}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Service</span>
                  <span className="font-medium text-zinc-900">
                    {receipt.fulfillment === 'delivery' ? '2 km Home Delivery' : 'Babu Plaza Pickup'}
                  </span>
                </div>
                <div className="flex justify-between gap-4 text-zinc-600">
                  <span className="shrink-0">Sector / Area</span>
                  <span className="text-right text-zinc-900">{receipt.areaName}</span>
                </div>
                {receipt.address && (
                  <div className="flex justify-between gap-4 text-zinc-600">
                    <span className="shrink-0">Address</span>
                    <span className="text-right text-zinc-900">{receipt.address}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-b border-zinc-200 py-4 space-y-2.5">
                {receipt.items.map((entry) => (
                  <div key={entry.item.id} className="flex justify-between text-sm">
                    <span className="text-zinc-700">
                      <span className="font-mono tabular-nums font-medium">{entry.quantity}x</span>{' '}
                      {entry.item.name}
                    </span>
                    <span className="font-mono tabular-nums text-zinc-900">
                      Rs. {entry.item.pricePkr * entry.quantity}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-zinc-100 flex justify-between font-semibold text-zinc-900">
                  <span>Estimated Total</span>
                  <span className="font-mono tabular-nums">Rs. {receipt.totalPkr}</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={receipt.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </a>
                <a
                  href={RESTAURANT_INFO.telHref}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-zinc-300 hover:bg-zinc-50 text-zinc-900 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={handleStartNew}
                  className="w-full py-2 text-xs font-medium text-zinc-600 hover:text-zinc-900 underline underline-offset-4 cursor-pointer"
                >
                  Start another order
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-base font-semibold text-zinc-900">
                Your order bag is empty
              </p>
              <p className="text-sm text-zinc-500 max-w-xs mx-auto">
                Add Chicken Tikka, Seekh Kababs, Grill Fish, Samosas, or Doodh Patti Chai from the
                menu to build your delivery order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-4 py-2 min-h-[40px] rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-zinc-200">
                {cart.map(({ item, quantity }) => (
                  <li key={item.id} className="py-3.5 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-900 truncate">{item.name}</p>
                      <p className="text-xs text-zinc-500">
                        {item.portion} ·{' '}
                        <span className="font-mono tabular-nums">Rs. {item.pricePkr}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center border border-zinc-200 rounded-lg">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-mono tabular-nums font-semibold text-zinc-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-zinc-400 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmitOrder} className="space-y-4 pt-4 border-t border-zinc-200">
                <div>
                  <span className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Order Type
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-zinc-100 rounded-lg">
                    <button
                      type="button"
                      disabled={!canDeliver}
                      onClick={() => setFulfillment('delivery')}
                      className={`py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        effectiveFulfillment === 'delivery'
                          ? 'bg-white text-zinc-900 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      } ${!canDeliver ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      Home Delivery (2 km)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        effectiveFulfillment === 'pickup'
                          ? 'bg-white text-zinc-900 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      Self Pickup
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-area"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Area near Babu Plaza, DHA Phase 2
                  </label>
                  <select
                    id="drawer-area"
                    value={selectedAreaId}
                    onChange={(e) => onSelectArea(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                  >
                    {DELIVERY_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name} ({area.distanceKm.toFixed(1)} km)
                      </option>
                    ))}
                  </select>
                  {!canDeliver && (
                    <p className="mt-1.5 text-xs text-amber-700">
                      This selection is outside our 2 km delivery zone. Self-pickup is available at
                      Shop 13, 14, 15, Babu Plaza.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="cust-name"
                      className="block text-xs font-medium text-zinc-700 mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Bilal Ahmed"
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cust-phone"
                      className="block text-xs font-medium text-zinc-700 mb-1"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
                    />
                  </div>
                </div>

                {effectiveFulfillment === 'delivery' && (
                  <div>
                    <label
                      htmlFor="cust-address"
                      className="block text-xs font-medium text-zinc-700 mb-1"
                    >
                      House / Street / Plaza Address
                    </label>
                    <input
                      id="cust-address"
                      type="text"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="House #, Street #, Sector (DHA Phase 2)"
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="cust-notes"
                    className="block text-xs font-medium text-zinc-700 mb-1"
                  >
                    Spice or Tea Preferences (Optional)
                  </label>
                  <input
                    id="cust-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Less spicy, extra green chutney, sugar-free chai"
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-red-700 font-medium" role="alert">
                    {formError}
                  </p>
                )}

                <div className="pt-2 border-t border-zinc-200 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-600">
                      Delivery ({effectiveFulfillment === 'delivery' ? 'within 2 km' : 'Pickup'})
                    </span>
                    <span className="font-mono tabular-nums font-medium text-emerald-700">
                      Free
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-zinc-900">
                    <span>Estimated Subtotal</span>
                    <span className="font-mono tabular-nums">Rs. {subtotalPkr}</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Prepare Order &amp; Receipt
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
