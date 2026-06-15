import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    service: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<'inquiry' | 'quote'>('inquiry');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', city: '', service: '', budget: '', message: '' });
    }, 5000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="Contact"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Get in Touch</span>
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards' }}>
              Contact Us
            </h1>
            <p className="text-white/60 mt-4 text-lg max-w-xl mx-auto px-4">
              Let&apos;s start the conversation about your dream space
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-2">
                  Let&apos;s Design Together
                </h2>
                <p className="text-charcoal/60 leading-relaxed">
                  Whether you have a clear vision or just an idea, we are here to help bring it to life. 
                  Reach out to us through any of the channels below.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: '📍',
                    title: 'Visit Our Studio',
                    lines: ['42, Design Quarter, MG Road', 'Bangalore, Karnataka 560001'],
                  },
                  {
                    icon: '📞',
                    title: 'Call Us',
                    lines: ['+91 98765 43210', '+91 80 4567 8901'],
                  },
                  {
                    icon: '✉️',
                    title: 'Email Us',
                    lines: ['hello@artdesigner.in', 'projects@artdesigner.in'],
                  },
                  {
                    icon: '🕐',
                    title: 'Working Hours',
                    lines: ['Monday - Saturday: 10:00 AM - 7:00 PM', 'Sunday: By Appointment Only'],
                  },
                ].map((info, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 flex-shrink-0 bg-gold/10 rounded-xl flex items-center justify-center text-2xl group-hover:bg-gold/20 transition-colors">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-1">{info.title}</h4>
                      {info.lines.map((line, j) => (
                        <p key={j} className="text-charcoal/60 text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-charcoal mb-3">Follow Us</h4>
                <div className="flex gap-3">
                  {[
                    { name: 'Facebook', icon: 'f' },
                    { name: 'Instagram', icon: 'in' },
                    { name: 'Pinterest', icon: 'P' },
                    { name: 'LinkedIn', icon: 'Li' },
                    { name: 'YouTube', icon: 'Y' },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href="#"
                      title={social.name}
                      className="w-10 h-10 rounded-lg bg-charcoal/5 hover:bg-gold/20 border border-warm-gray-dark hover:border-gold/50 flex items-center justify-center text-charcoal/60 hover:text-gold transition-all text-xs font-bold"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-lg border border-warm-gray overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-warm-gray">
                  <button
                    onClick={() => setActiveTab('inquiry')}
                    className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                      activeTab === 'inquiry'
                        ? 'text-gold border-b-2 border-gold bg-gold/5'
                        : 'text-charcoal/50 hover:text-charcoal'
                    }`}
                  >
                    General Inquiry
                  </button>
                  <button
                    onClick={() => setActiveTab('quote')}
                    className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                      activeTab === 'quote'
                        ? 'text-gold border-b-2 border-gold bg-gold/5'
                        : 'text-charcoal/50 hover:text-charcoal'
                    }`}
                  >
                    Request a Quote
                  </button>
                </div>

                <div className="p-8">
                  {submitted ? (
                    <div className="text-center py-12 animate-fadeIn" style={{ animationFillMode: 'forwards' }}>
                      <div className="text-5xl mb-4">✅</div>
                      <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-charcoal/60">
                        Thank you for reaching out. Our team will get back to you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-charcoal/70 text-sm font-medium mb-1.5">
                            Full Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-charcoal/70 text-sm font-medium mb-1.5">
                            Email <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                            placeholder="you@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-charcoal/70 text-sm font-medium mb-1.5">
                            Phone <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <label className="block text-charcoal/70 text-sm font-medium mb-1.5">City</label>
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                            placeholder="Your city"
                          />
                        </div>
                      </div>

                      {activeTab === 'quote' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-charcoal/70 text-sm font-medium mb-1.5">
                              Service Required
                            </label>
                            <select
                              value={formData.service}
                              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                              className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm bg-white"
                            >
                              <option value="">Select service</option>
                              <option value="residential">Residential Design</option>
                              <option value="commercial">Commercial Space</option>
                              <option value="kitchen">Kitchen Design</option>
                              <option value="bathroom">Bathroom Design</option>
                              <option value="office">Office Design</option>
                              <option value="complete">Complete Home</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-charcoal/70 text-sm font-medium mb-1.5">
                              Budget Range
                            </label>
                            <select
                              value={formData.budget}
                              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                              className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm bg-white"
                            >
                              <option value="">Select budget</option>
                              <option value="under-50k">Under ₹50,000</option>
                              <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                              <option value="1l-3l">₹1,00,000 - ₹3,00,000</option>
                              <option value="3l-5l">₹3,00,000 - ₹5,00,000</option>
                              <option value="above-5l">Above ₹5,00,000</option>
                            </select>
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-charcoal/70 text-sm font-medium mb-1.5">
                          Message <span className="text-red-400">*</span>
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm resize-none"
                          placeholder={
                            activeTab === 'quote'
                              ? 'Describe your project, property type, area size, and specific requirements...'
                              : 'How can we help you? Tell us about your interior design needs...'
                          }
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gold hover:bg-gold-light text-charcoal py-4 rounded-lg font-semibold text-lg transition-all shadow-lg shadow-gold/20 hover:shadow-xl"
                      >
                        {activeTab === 'quote' ? 'Request Quote' : 'Send Message'}
                      </button>

                      <p className="text-charcoal/40 text-xs text-center">
                        By submitting this form, you agree to our privacy policy. We never share your data.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-80 bg-charcoal-light relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">🗺️</div>
            <h3 className="text-white font-playfair text-xl font-semibold mb-2">Visit Our Studio</h3>
            <p className="text-white/50 text-sm">42, Design Quarter, MG Road, Bangalore 560001</p>
            <a
              href="https://maps.google.com/?q=MG+Road+Bangalore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-gold border border-gold/50 hover:bg-gold hover:text-charcoal px-6 py-2 rounded-lg text-sm font-semibold transition-all"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
