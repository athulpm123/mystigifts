import { useEffect, useState } from 'react';
import { products } from '../data/products';

interface HeroProps {
  onShopNow: () => void;
}

export default function HeroSection({ onShopNow }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % products.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const activeProduct = products[activeIndex];

  return (
    <section className="relative h-[58vh] min-h-[420px] max-h-[580px] overflow-hidden bg-slate-950 text-white">
      {products.map((product, index) => (
        <div
          key={product.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-end">
        <div className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 sm:pb-10">
          <div className="max-w-lg">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
              MystiGifts Personalized Store
            </p>
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {activeProduct.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={onShopNow}
                className="rounded-full bg-amber-600 px-6 py-2.5 text-sm font-extrabold text-white shadow-xl shadow-black/20 transition-colors hover:bg-amber-500"
              >
                Shop This Collection
              </button>
              <div className="text-sm font-bold text-white">
                ₹{activeProduct.price}
                <span className="ml-2 text-slate-300 line-through">₹{activeProduct.originalPrice}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2.5">
            {products.map((product, index) => (
              <button
                key={product.id}
                onClick={() => setActiveIndex(index)}
                className={`h-1 rounded-full transition-all ${
                  index === activeIndex ? 'w-8 bg-amber-500' : 'w-4 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Show ${product.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}