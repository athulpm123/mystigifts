export default function AboutPage() {
  return (
    <div className="pt-8">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <span className="text-6xl block mb-4">🎁</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          Made With Love,
          <br />
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Crafted For You
          </span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Every gift we make carries a piece of our heart — and yours.
        </p>
      </section>

      {/* Story */}
      <section className="bg-purple-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm">
            <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Our Story</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">The MystiGifts Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                MystiGifts was born out of a simple belief: that the best gifts are the ones that carry a piece of your heart. We started as a small passionate team with a dream to make every celebration more special.
              </p>
              <p>
                Today, we create premium personalised gifts — from glowing 3D acrylic lamps to custom engraved keepsakes — that celebrate love, friendship, and every special moment in between.
              </p>
              <p>
                Each product is crafted with care, customised to your story, and delivered with love directly to you.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mt-8">
              {[
                { emoji: '❤️', title: 'Made with Love', desc: 'Every piece is personal and crafted with care.' },
                { emoji: '💎', title: 'Premium Quality', desc: 'We never compromise on the materials we use.' },
                { emoji: '😊', title: 'Customer First', desc: 'Your happiness is our biggest achievement.' },
              ].map((item, i) => (
                <div key={i} className="text-center p-4 bg-purple-50 rounded-2xl">
                  <span className="text-3xl block mb-2">{item.emoji}</span>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Our Mission</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-4 italic">
          "To make every moment unforgettable with gifts that tell your story."
        </h2>
        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
          We believe the most meaningful gifts are the ones that are personalised — carrying names, dates, and memories that last forever.
        </p>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { num: '500+', label: 'Happy Customers' },
              { num: '1000+', label: 'Gifts Delivered' },
              { num: '4.8★', label: 'Average Rating' },
              { num: '100%', label: 'Handcrafted' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold">{stat.num}</div>
                <div className="text-purple-200 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
