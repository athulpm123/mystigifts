import { products, categories, type Product } from '../data/products';
import HeroSection from './HeroSection';
import ProductCard from './ProductCard';

interface HomePageProps {
  onShopNow: () => void;
  onSelectCategory: (catId: string) => void;
  onViewProduct: (product: Product) => void;
}

export default function HomePage({ onShopNow, onSelectCategory, onViewProduct }: HomePageProps) {
  const bestSellers = products;

  return (
    <div>
      <HeroSection onShopNow={onShopNow} />

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-sm font-bold text-amber-600 uppercase tracking-wider">Shop by Category</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">Browse Our Collection</h2>
          <p className="text-slate-500 mt-2">Choose a category to see custom designs and personalization options</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const img = cat.image;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group bg-white rounded-2xl border border-slate-200/70 overflow-hidden text-center hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-36 overflow-hidden bg-slate-100">
                    <img src={img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-600 transition-colors">{cat.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{cat.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-sm font-bold text-amber-600 uppercase tracking-wider">Trending</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Featured Products</h2>
            </div>
            <button
              onClick={onShopNow}
              className="text-slate-900 font-bold hover:text-amber-600 hidden sm:inline-flex items-center gap-1"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} onViewProduct={onViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-sm font-bold text-amber-600 uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">Order in 3 Easy Steps</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              emoji: '🎨',
              title: 'Choose & Customize',
              desc: 'Pick your gift, upload your photo, add names and your personal message.',
            },
            {
              step: '2',
              emoji: '💳',
              title: 'Pay Securely',
              desc: 'Pay online via UPI, Card, or Net Banking through Cashfree. COD also available!',
            },
            {
              step: '3',
              emoji: '📦',
              title: 'Receive Your Gift',
              desc: 'We craft your personalised gift and deliver it to your doorstep in 3-5 days.',
            },
          ].map((item) => (
            <div key={item.step} className="text-center p-6 rounded-2xl bg-white border border-slate-200/70 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">{item.emoji}</span>
              </div>
              <div className="text-xs font-bold text-amber-600 mb-1">STEP {item.step}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Valentine Offer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid overflow-hidden rounded-3xl bg-slate-950 text-white md:grid-cols-2">
          <div className="p-8 sm:p-12">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">Valentine Special</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Celebrate Love With a Custom Gift</h2>
            <p className="mt-4 max-w-xl text-slate-300">
              Personalize your gift with a photo, special date, names and a message. Order online and pay securely on the website.
            </p>
            <button
              onClick={() => onViewProduct(products[3])}
              className="mt-6 rounded-full bg-amber-600 px-7 py-3 font-bold text-white transition-colors hover:bg-amber-500"
            >
              View Acrylic Lamp Offer
            </button>
          </div>
          <img
            src="/images/product-acrylic-lamp-valentine.jpg"
            alt="Valentine 3D Acrylic Lamp"
            className="h-full min-h-[320px] w-full object-cover"
          />
        </div>
      </section>

      {/* Why Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Why Choose MystiGifts?</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { emoji: '🚚', title: 'Free Shipping', desc: 'Free shipping on orders above ₹500 across India.' },
            { emoji: '💎', title: 'Premium Quality', desc: 'We use only the finest materials for lasting gifts.' },
            { emoji: '🎨', title: 'Fully Customizable', desc: 'Add your photos, names, dates & messages.' },
            { emoji: '🔒', title: 'Secure Payments', desc: 'Pay safely via Cashfree — UPI, Cards, Net Banking.' },
          ].map((item, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-2xl border border-gray-100">
              <span className="text-3xl block mb-3">{item.emoji}</span>
              <h3 className="font-bold text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-sm font-bold text-amber-600 uppercase tracking-wider">Follow Us</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">@mystigifts_official</h2>
          <p className="text-gray-500 mt-2 mb-6">
            Follow us on Instagram for new launches, offers & happy customer stories
          </p>
          <a
            href="https://www.instagram.com/mystigifts_official"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all"
          >
            Follow on Instagram 📸
          </a>
        </div>
      </section>
    </div>
  );
}
