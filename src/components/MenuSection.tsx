import { useState } from 'react';
import { Flame, Minus, Plus, Search, Utensils } from 'lucide-react';
import {
  CategoryId,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menu';
import { ChickenPiecesArt } from './ChickenPiecesArt';

interface MenuSectionProps {
  quantities: Record<string, number>;
  onAddItem: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
}

function CategoryVisual({ category }: { category: MenuCategory }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!category.image || imgFailed) {
    if (category.id === 'chicken-pieces' && !category.image) {
      return <ChickenPiecesArt />;
    }
    return (
      <div className="w-full aspect-[4/3] rounded-xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between text-zinc-100">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{category.subtitle}</span>
          <Utensils className="w-4 h-4 text-red-500" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-white">{category.title}</p>
          <p className="text-sm text-zinc-400 mt-1">{category.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-200">
      <img
        src={category.image}
        alt={category.imageAlt ?? category.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
        <p className="text-xs text-zinc-200">{category.subtitle}</p>
      </div>
    </div>
  );
}

export function MenuSection({
  quantities,
  onAddItem,
  onUpdateQty,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = MENU_CATEGORIES.filter(
    (cat) => activeCategory === 'all' || cat.id === activeCategory
  );

  const getItemsForCategory = (catId: CategoryId) =>
    MENU_ITEMS.filter((item) => {
      if (item.categoryId !== catId) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.portion.toLowerCase().includes(normalizedQuery)
      );
    });

  const totalMatchingItems = visibleCategories.reduce(
    (acc, cat) => acc + getItemsForCategory(cat.id).length,
    0
  );

  return (
    <section id="menu" className="py-16 sm:py-20 border-t border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-red-700">
              Freshly Prepared Daily · Charcoal Grill &amp; Refreshments
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 text-balance">
              Complete Menu — Tikka, Kababs, Fish, Snacks &amp; Chai
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              Select dishes below to build your home delivery or pickup order. Estimated PKR rates
              shown; live fish weight is confirmed on dispatch.
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Tikka, Fish, Samosa, Chai..."
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-700"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-1.5 p-1.5 bg-zinc-100 rounded-xl overflow-x-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-white text-zinc-900 shadow-xs'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            All Categories
          </button>
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === category.id
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {totalMatchingItems === 0 ? (
          <div className="py-16 text-center border border-zinc-200 rounded-xl bg-zinc-50 space-y-3">
            <p className="font-display text-lg font-semibold text-zinc-900">
              No dishes matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-zinc-600">
              Try searching for Chicken Tikka, Malai Boti, Seekh Kabab, Grill Fish, Samosa, or
              Doodh Patti.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {visibleCategories.map((category, idx) => {
              const items = getItemsForCategory(category.id);
              if (items.length === 0) return null;

              return (
                <div
                  key={category.id}
                  id={`cat-${category.id}`}
                  className={idx > 0 ? 'pt-12 border-t border-zinc-200' : ''}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Category Showcase Column */}
                    <div className="lg:col-span-4 space-y-4">
                      <CategoryVisual category={category} />
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span>{category.subtitle}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {items.length} {items.length === 1 ? 'item' : 'items'}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-zinc-900">
                          {category.title}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Right Menu Items Grid */}
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {items.map((item) => {
                        const qty = quantities[item.id] ?? 0;

                        return (
                          <article
                            key={item.id}
                            className="flex flex-col justify-between p-5 rounded-xl bg-zinc-50 border border-zinc-200 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-150"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                                <span>{item.portion}</span>
                                {item.highlight && (
                                  <span className="inline-flex items-center gap-1 text-red-700 font-medium">
                                    <Flame className="w-3 h-3" aria-hidden="true" />
                                    {item.highlight}
                                  </span>
                                )}
                              </div>

                              <h4 className="font-display text-base font-semibold text-zinc-900">
                                {item.name}
                              </h4>

                              <p className="text-sm text-zinc-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="mt-5 pt-4 border-t border-zinc-200/80 flex items-center justify-between gap-4">
                              <span className="font-mono tabular-nums text-sm font-semibold text-zinc-900">
                                Rs. {item.pricePkr}
                              </span>

                              {qty === 0 ? (
                                <button
                                  type="button"
                                  onClick={() => onAddItem(item)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white text-zinc-900 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Add to Order</span>
                                </button>
                              ) : (
                                <div className="inline-flex items-center border border-zinc-900 bg-zinc-900 text-white rounded-lg overflow-hidden">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQty(item.id, -1)}
                                    aria-label={`Remove one ${item.name}`}
                                    className="w-10 h-10 inline-flex items-center justify-center hover:bg-zinc-800 transition-colors cursor-pointer"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="w-8 text-center font-mono tabular-nums text-xs font-semibold">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQty(item.id, 1)}
                                    aria-label={`Add one more ${item.name}`}
                                    className="w-10 h-10 inline-flex items-center justify-center hover:bg-zinc-800 transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
