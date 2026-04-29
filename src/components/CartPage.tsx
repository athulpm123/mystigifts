import { useState, useSyncExternalStore } from 'react';
import {
  getCart,
  subscribeToCart,
  removeFromCart,
  updateQuantity,
  getCartTotal,
  clearCart,
  type CustomerDetails,
} from '../store/cartStore';

interface CartPageProps {
  onClose: () => void;
  onContinueShopping: () => void;
}

export default function CartPage({ onClose, onContinueShopping }: CartPageProps) {
  const cart = useSyncExternalStore(subscribeToCart, getCart);
  const total = useSyncExternalStore(subscribeToCart, getCartTotal);

  const [step, setStep] = useState<'cart' | 'details' | 'payment' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'cashfree' | 'cod'>('cashfree');
  const [processing, setProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    state: '',
  });

  const shipping = total >= 500 ? 0 : 49;
  const grandTotal = total + shipping;

  const handlePlaceOrder = async () => {
    setProcessing(true);
    const ordNum = 'MG' + Date.now().toString().slice(-8);
    setOrderNumber(ordNum);

    if (paymentMethod === 'cashfree') {
      // Cashfree payment integration
      // In production, you'd create an order on your backend and get a payment session ID
      // For now, we simulate the flow
      try {
        // Simulate API call to create Cashfree order
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // In production:
        // 1. Call your backend API to create a Cashfree order
        // 2. Backend calls Cashfree API: POST https://api.cashfree.com/pg/orders
        // 3. Backend returns payment_session_id
        // 4. Use cashfree.checkout({ paymentSessionId }) to open checkout

        // For demo, showing success
        setStep('success');
        clearCart();
      } catch {
        alert('Payment failed. Please try again.');
      }
    } else {
      // Cash on Delivery
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStep('success');
      clearCart();
    }
    setProcessing(false);
  };

  const isDetailsValid = customer.fullName && customer.phone && customer.address && customer.city && customer.pincode && customer.state;

  // Empty cart
  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <span className="text-7xl block mb-6">🛒</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Add some magical gifts to get started!</p>
          <button
            onClick={onContinueShopping}
            className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all shadow-lg"
          >
            Start Shopping 🛍️
          </button>
        </div>
      </div>
    );
  }

  // Success page
  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🎉</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Order Placed Successfully!</h2>
          <p className="text-gray-500 mb-2">Order Number: <span className="font-bold text-amber-600">{orderNumber}</span></p>
          <p className="text-gray-500 mb-8">
            Thank you for ordering from MystiGifts! We'll contact you on WhatsApp shortly to confirm your order and collect your personalisation details.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 text-left max-w-md mx-auto">
            <h4 className="font-bold text-gray-900 mb-3">What's Next?</h4>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <span className="text-lg">📱</span>
                <p>Our team will reach you at <strong>+91 80784 41493</strong></p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">🎨</span>
                <p>We'll collect your customisation photos and details</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">📦</span>
                <p>Your gift will be crafted and shipped within 3-5 business days</p>
              </div>
            </div>
          </div>
          <button
            onClick={onContinueShopping}
            className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors"
          >
            Continue Shopping 🛍️
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={onClose} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-lg font-bold text-gray-900">
            {step === 'cart' && '🛒 Your Cart'}
            {step === 'details' && '📦 Delivery Details'}
            {step === 'payment' && '💳 Payment'}
          </h1>
          <div className="w-16" />
        </div>

        {/* Progress bar */}
        <div className="max-w-4xl mx-auto px-4 pb-4">
          <div className="flex items-center gap-2">
            {['Cart', 'Details', 'Payment'].map((label, i) => {
              const stepMap = ['cart', 'details', 'payment'];
              const currentIdx = stepMap.indexOf(step);
              return (
                <div key={label} className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      i <= currentIdx ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className={`text-sm font-bold hidden sm:inline ${i <= currentIdx ? 'text-slate-900' : 'text-slate-400'}`}>
                    {label}
                  </span>
                  {i < 2 && <div className={`flex-1 h-0.5 ${i < currentIdx ? 'bg-slate-900' : 'bg-slate-200'}`} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-4">
            {step === 'cart' && (
              <>
                {cart.map((item) => (
                  <div key={item.product.id} className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-slate-50 border border-slate-200/60 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 truncate">{item.product.name}</h3>
                        <p className="text-sm text-slate-500">{item.product.category}</p>

                        {/* Customization details */}
                        {item.customization.names && (
                          <p className="text-xs text-amber-600 font-medium mt-1">📝 Names: {item.customization.names}</p>
                        )}
                        {item.customization.photoPreview && (
                          <p className="text-xs text-amber-600 font-medium">📷 Photo attached</p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border rounded-lg overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2.5 py-1 hover:bg-gray-100 text-sm font-bold"
                            >
                              −
                            </button>
                            <span className="px-3 py-1 text-sm font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2.5 py-1 hover:bg-gray-100 text-sm font-bold"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-bold text-gray-900">₹{item.product.price * item.quantity}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-500 p-1 self-start"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {step === 'details' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-gray-900 text-lg">👤 Delivery Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                  <textarea
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="House No, Street, Landmark"
                    rows={2}
                    className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input
                      type="text"
                      value={customer.city}
                      onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      placeholder="City"
                      className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                    <input
                      type="text"
                      value={customer.state}
                      onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                      placeholder="State"
                      className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      value={customer.pincode}
                      onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                      placeholder="XXXXXX"
                      className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-gray-900 text-lg">💳 Select Payment Method</h3>

                {/* Cashfree */}
                <button
                  onClick={() => setPaymentMethod('cashfree')}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    paymentMethod === 'cashfree'
                      ? 'border-slate-900 bg-slate-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'cashfree' ? 'border-slate-900' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'cashfree' && <div className="w-3 h-3 rounded-full bg-slate-900" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">Pay Online (Cashfree)</h4>
                      <p className="text-sm text-slate-500">UPI, Credit/Debit Card, Net Banking, Wallets</p>
                    </div>
                    <div className="flex gap-1">
                      <span className="text-lg">📱</span>
                      <span className="text-lg">💳</span>
                      <span className="text-lg">🏦</span>
                    </div>
                  </div>
                  {paymentMethod === 'cashfree' && (
                    <div className="mt-3 ml-8 p-3 bg-white rounded-lg border text-sm text-slate-600">
                      <p className="flex items-center gap-2"><span>✅</span> Secure payments powered by Cashfree</p>
                      <p className="flex items-center gap-2"><span>✅</span> Supports GPay, PhonePe, Paytm & more</p>
                      <p className="flex items-center gap-2"><span>✅</span> Credit/Debit Cards accepted</p>
                    </div>
                  )}
                </button>

                {/* COD */}
                <button
                  onClick={() => setPaymentMethod('cod')}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-slate-900 bg-slate-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'cod' ? 'border-slate-900' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'cod' && <div className="w-3 h-3 rounded-full bg-slate-900" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">Cash on Delivery</h4>
                      <p className="text-sm text-slate-500">Pay when you receive your order</p>
                    </div>
                    <span className="text-lg">💵</span>
                  </div>
                </button>

                {/* Secure payment note */}
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl text-sm text-green-700">
                  <span>🔒</span>
                  <p>All transactions are secure and encrypted. Your payment details are safe with us.</p>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-36">
              <h3 className="font-bold text-gray-900 text-lg mb-4">📦 Order Summary</h3>

              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.product.emoji} {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-medium">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total</span>
                  <span className="text-slate-900">₹{grandTotal}</span>
                </div>
              </div>

              {/* Action button */}
              <div className="mt-6">
                {step === 'cart' && (
                  <button
                    onClick={() => setStep('details')}
                    className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
                  >
                    Proceed to Checkout →
                  </button>
                )}
                {step === 'details' && (
                  <div className="space-y-3">
                    <button
                      onClick={() => setStep('payment')}
                      disabled={!isDetailsValid}
                      className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue to Payment →
                    </button>
                    <button
                      onClick={() => setStep('cart')}
                      className="w-full py-2.5 text-slate-600 text-sm hover:text-slate-900"
                    >
                      ← Back to Cart
                    </button>
                  </div>
                )}
                {step === 'payment' && (
                  <div className="space-y-3">
                    <button
                      onClick={handlePlaceOrder}
                      disabled={processing}
                      className="w-full py-3.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {processing ? (
                        <>
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                          Processing...
                        </>
                      ) : (
                        `Pay ₹${grandTotal} →`
                      )}
                    </button>
                    <button
                      onClick={() => setStep('details')}
                      className="w-full py-2.5 text-gray-600 text-sm hover:text-gray-900"
                    >
                      ← Back to Details
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
