import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="pt-8">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-5xl block mb-4">📬</span>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Get In Touch</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Have a question or custom request? We'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-5">
                {[
                  { emoji: '📞', label: 'Phone / WhatsApp', value: '+91 80784 41493', href: 'tel:+918078441493' },
                  { emoji: '📧', label: 'Email', value: 'mystigifts@gmail.com', href: 'mailto:mystigifts@gmail.com' },
                  { emoji: '📸', label: 'Instagram', value: '@mystigifts_official', href: 'https://www.instagram.com/mystigifts_official' },
                  { emoji: '📍', label: 'Location', value: 'India — We ship nationwide', href: '#' },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-start gap-4 p-4 rounded-2xl hover:bg-purple-50 transition-colors group"
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-semibold text-gray-900 group-hover:text-purple-600">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">💬 Quick Order on WhatsApp</h3>
              <p className="text-purple-100 text-sm mb-4">
                Want to place a quick order? Message us directly on WhatsApp with your requirements!
              </p>
              <a
                href="https://wa.me/918078441493?text=Hi%20MystiGifts!%20I'm%20interested%20in%20ordering%20a%20personalised%20gift."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-purple-600 px-5 py-2.5 rounded-full font-bold text-sm hover:bg-purple-50 transition-colors"
              >
                Chat on WhatsApp 📱
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Send us a message</h3>
            {submitted && (
              <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-xl text-sm font-medium">
                ✅ Message sent successfully! We'll get back to you soon.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:from-purple-500 hover:to-pink-500 transition-all"
              >
                Send Message ✉️
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
