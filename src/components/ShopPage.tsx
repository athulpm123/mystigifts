import { useState, useMemo, useEffect } from 'react';
import { products, categories, type Product } from '../data/products';
import CategoryBar from './CategoryBar';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';

interface ShopPageProps {
  onGoToCart: () => void;
  initialCategory?: string | null;
}

export default function ShopPage({ onGoToCart, initialCategory = null }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'low-high' | 'high-low' | 'discount'>('popular');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'low-high':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'high-low':
        return [...filtered].sort((a, b) => b.price - a.price);
      case 'discount':
        return [...filtered].sort((a, b) => {
          const discA = (a.originalPrice - a.price) / a.originalPrice;
          const discB = (b.originalPrice - b.price) / b.originalPrice;
          return discB - discA;
        });
      default:
        return filtered;
    }
  }, [selectedCategory, searchQuery, sortBy]);

  const currentCat = categories.find((c) => c.id === selectedCategory);

  return (
    <div>
      {/* Category Bar */}
      <CategoryBar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Category header */}
        {currentCat && (
          <div className="mb-8 text-center">
            <span className="text-5xl block mb-3">{currentCat.emoji}</span>
            <h2 className="text-3xl font-bold text-gray-900">{currentCat.name}</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">{currentCat.description}</p>
          </div>
        )}

        {!currentCat && (
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">All Products</h2>
            <p className="text-gray-500 mt-2">Browse our complete collection of personalised gifts</p>
          </div>
        )}

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search gifts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none font-medium"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none bg-white text-slate-700 font-medium"
          >
            <option value="popular">🔥 Popular</option>
            <option value="low-high">💰 Price: Low to High</option>
            <option value="high-low">💎 Price: High to Low</option>
            <option value="discount">🏷️ Best Discount</option>
          </select>
        </div>

        {/* Products count */}
        <p className="text-sm text-gray-500 mb-4">{filteredProducts.length} products found</p>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-5xl block mb-4">🔍</span>
            <h3 className="text-xl font-bold text-gray-900">No products found</h3>
            <p className="text-gray-500 mt-2">Try changing your search or category filter</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onGoToCart={() => {
            setSelectedProduct(null);
            onGoToCart();
          }}
        />
      )}
    </div>
  );
}
