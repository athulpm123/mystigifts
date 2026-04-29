import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onViewProduct: (product: Product) => void;
}

export default function ProductCard({ product, onViewProduct }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div
      onClick={() => onViewProduct(product)}
      className="group bg-white rounded-2xl border border-slate-200/60 overflow-hidden hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 cursor-pointer hover:-translate-y-1"
    >
      {/* Product Image Area */}
      <div className="relative bg-gradient-to-br from-slate-50 to-slate-100/50 flex items-center justify-center h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}

        {/* Discount badge */}
        <span className="absolute top-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-full">
          {discount}% OFF
        </span>

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white font-bold px-4 py-2 rounded-full text-sm shadow-lg">
            View Details →
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2 mb-3">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-slate-900">₹{product.price}</span>
          <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
        </div>
      </div>
    </div>
  );
}
