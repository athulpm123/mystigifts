import { useState } from 'react';
import { Product } from '../data/products';
import { addToCart } from '../store/cartStore';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onGoToCart: () => void;
}

export default function ProductDetail({ product, onClose, onGoToCart }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [names, setNames] = useState('');
  const [message, setMessage] = useState('');
  const [specialDate, setSpecialDate] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [added, setAdded] = useState(false);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      customization: {
        photoPreview,
        names,
        message,
        specialDate,
        additionalNotes,
      },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart({
      product,
      quantity,
      customization: {
        photoPreview,
        names,
        message,
        specialDate,
        additionalNotes,
      },
    });
    onGoToCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative min-h-screen flex items-start justify-center p-4 pt-20">
        <div className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow hover:bg-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="grid md:grid-cols-2">
            {/* Left: Product visual */}
            <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center min-h-[300px] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full min-h-[420px] w-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-6 left-6 bg-slate-900 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 justify-center">
                {product.features.map((f, i) => (
                  <span key={i} className="text-xs bg-white text-slate-600 px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Product details */}
            <div className="p-6 sm:p-8 space-y-5 overflow-y-auto max-h-[80vh]">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{product.name}</h2>
                <p className="text-slate-500 mt-1">{product.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold text-slate-900">₹{product.price}</span>
                <span className="text-lg text-slate-400 line-through font-medium">₹{product.originalPrice}</span>
                <span className="bg-emerald-100 text-emerald-800 text-sm font-bold px-3 py-1 rounded-full">
                  {discount}% OFF
                </span>
              </div>

              {/* Customization Section */}
              {product.customizable && (
                <div className="space-y-4 border-t pt-5">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <span>🎨</span> Personalize Your Gift
                  </h3>
                  <p className="text-sm text-gray-500">
                    Customization options: {product.customizationOptions.join(', ')}
                  </p>

                  {/* Photo Upload */}
                  {product.customizationOptions.some((o) =>
                    o.toLowerCase().includes('photo')
                  ) && (
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">
                        Upload Your Photo
                      </label>
                      <div className="flex items-center gap-3">
                        <label className="flex-1 cursor-pointer">
                          <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-slate-400 transition-colors">
                            {photoPreview ? (
                              <img
                                src={photoPreview}
                                alt="Preview"
                                className="w-20 h-20 object-cover rounded-lg mx-auto"
                              />
                            ) : (
                              <div className="text-slate-400">
                                <span className="text-2xl block">📷</span>
                                <span className="text-sm font-medium">Click to upload photo</span>
                              </div>
                            )}
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Names */}
                  {product.customizationOptions.some((o) =>
                    o.toLowerCase().includes('name')
                  ) && (
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">
                        Name(s)
                      </label>
                      <input
                        type="text"
                        placeholder="Enter name(s) to be printed"
                        value={names}
                        onChange={(e) => setNames(e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none font-medium"
                      />
                    </div>
                  )}

                  {/* Special Date */}
                  {product.customizationOptions.some((o) =>
                    o.toLowerCase().includes('date')
                  ) && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Special Date
                      </label>
                      <input
                        type="date"
                        value={specialDate}
                        onChange={(e) => setSpecialDate(e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                      />
                    </div>
                  )}

                  {/* Custom Message */}
                  {product.customizationOptions.some((o) =>
                    o.toLowerCase().includes('message') || o.toLowerCase().includes('quote') || o.toLowerCase().includes('wish')
                  ) && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Custom Message / Quote
                      </label>
                      <textarea
                        placeholder="Enter your custom message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={2}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none resize-none"
                      />
                    </div>
                  )}

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      placeholder="Any extra details for customization..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      rows={2}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100 text-lg font-bold"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-100 text-lg font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-sm transition-all ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'border-2 border-slate-900 text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-3.5 px-6 bg-amber-600 text-white rounded-xl font-bold text-sm hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/20"
                >
                  ⚡ Buy Now
                </button>
              </div>

              {/* Trust indicators */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t">
                <div className="text-center py-2">
                  <span className="text-lg block">🚚</span>
                  <span className="text-xs text-gray-500">Free Shipping</span>
                </div>
                <div className="text-center py-2">
                  <span className="text-lg block">🔒</span>
                  <span className="text-xs text-gray-500">Secure Payment</span>
                </div>
                <div className="text-center py-2">
                  <span className="text-lg block">💯</span>
                  <span className="text-xs text-gray-500">Quality Assured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
