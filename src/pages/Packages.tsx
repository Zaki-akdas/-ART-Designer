import { useState, useEffect, useRef } from 'react';
import { packages, testimonials } from '../data/siteData';

interface PackagesProps {
  navigate: (path: string) => void;
}

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Packages({ navigate }: PackagesProps) {
  const [selectedPackage, setSelectedPackage] = useState<typeof packages[0] | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    propertyType: '',
    message: '',
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const packagesView = useInView();
  const compareView = useInView();
  const faqView = useInView();

  const handleBooking = (pkg: typeof packages[0]) => {
    setSelectedPackage(pkg);
    setShowBookingModal(true);
    setBookingSubmitted(false);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setShowBookingModal(false);
      setBookingForm({ name: '', email: '', phone: '', city: '', propertyType: '', message: '' });
    }, 3000);
  };

  const faqs = [
    {
      q: "What's included in the initial consultation?",
      a: "Our initial consultation includes a thorough discussion of your design preferences, lifestyle needs, budget expectations, and a preliminary site assessment. It's completely free!",
    },
    {
      q: 'Can I customize a package?',
      a: 'Absolutely! Our packages are starting points. We can customize any package to perfectly match your requirements and budget. Just reach out to discuss.',
    },
    {
      q: 'What areas do you serve?',
      a: 'We serve all major cities across India including Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, and more.',
    },
    {
      q: 'Do you handle the execution/construction?',
      a: 'Yes! Our Premium and Commercial packages include full project management and contractor coordination. For Starter and Essential packages, this can be added as an add-on.',
    },
    {
      q: 'What is the payment structure?',
      a: 'We typically work with a 40-30-30 payment structure: 40% at project initiation, 30% at design approval, and 30% at project completion.',
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="Packages"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Pricing</span>
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards' }}>
              Design Packages
            </h1>
            <p className="text-white/60 mt-4 text-lg max-w-xl mx-auto px-4">
              Transparent pricing with packages designed for every need and budget
            </p>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section ref={packagesView.ref} className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, i) => (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border-2 hover:-translate-y-1 ${
                  pkg.popular ? 'border-gold' : 'border-warm-gray hover:border-gold/30'
                } ${
                  packagesView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {pkg.popular && (
                  <div className="bg-gold text-charcoal text-xs font-bold text-center py-1.5 tracking-wider uppercase">
                    ⭐ Most Popular
                  </div>
                )}
                <div className="p-8">
                  <div className="text-4xl mb-3">{pkg.icon}</div>
                  <h3 className="font-playfair text-2xl font-bold text-charcoal">{pkg.name}</h3>
                  <p className="text-charcoal/50 text-sm mt-1">{pkg.tagline}</p>

                  <div className="my-6 pb-6 border-b border-warm-gray">
                    <div className="flex items-baseline gap-1">
                      <span className="font-playfair text-3xl font-bold text-gold">{pkg.priceLabel}</span>
                    </div>
                    <span className="text-charcoal/40 text-xs">Duration: {pkg.duration}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, j) => (
                      <li key={j} className="flex gap-2 text-sm text-charcoal/70">
                        <span className="text-gold flex-shrink-0">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleBooking(pkg)}
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                      pkg.popular
                        ? 'bg-gold hover:bg-gold-light text-charcoal shadow-lg shadow-gold/20'
                        : 'border-2 border-gold text-gold hover:bg-gold hover:text-charcoal'
                    }`}
                  >
                    Book This Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section ref={compareView.ref} className="py-16 md:py-24 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Compare</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4">
              Package Comparison
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>

          <div className={`overflow-x-auto transition-all duration-700 ${compareView.inView ? 'opacity-100' : 'opacity-0'}`}>
            <table className="w-full bg-white rounded-2xl overflow-hidden shadow-lg min-w-[700px]">
              <thead>
                <tr className="bg-charcoal text-white">
                  <th className="p-4 text-left font-playfair text-lg">Feature</th>
                  {packages.map((pkg) => (
                    <th key={pkg.id} className="p-4 text-center font-playfair text-lg">
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Design Consultation', values: ['1 Room', 'Up to 3', 'Full Home', 'Full Space'] },
                  { feature: '3D Visualization', values: ['—', '✓', '✓', '✓'] },
                  { feature: 'On-site Visits', values: ['—', '2 Visits', 'Weekly', 'As Needed'] },
                  { feature: 'Revisions', values: ['2', '3', 'Unlimited', 'Unlimited'] },
                  { feature: 'Project Management', values: ['—', '—', '✓', '✓'] },
                  { feature: 'Vendor Coordination', values: ['—', '✓', '✓', '✓'] },
                  { feature: 'Custom Furniture', values: ['—', '—', '✓', '✓'] },
                  { feature: 'Post-Completion Support', values: ['—', '—', '—', '3 Months'] },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-cream/50' : 'bg-white'}>
                    <td className="p-4 text-charcoal font-medium text-sm">{row.feature}</td>
                    {row.values.map((val, j) => (
                      <td key={j} className="p-4 text-center text-sm">
                        <span className={val === '✓' ? 'text-gold text-lg font-bold' : val === '—' ? 'text-charcoal/20' : 'text-charcoal/70'}>
                          {val}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-charcoal text-white">
                  <td className="p-4 font-bold">Price</td>
                  {packages.map((pkg) => (
                    <td key={pkg.id} className="p-4 text-center">
                      <span className="text-gold font-bold">{pkg.priceLabel}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials in packages page */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Reviews</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4">
              Client Reviews
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white rounded-xl p-6 shadow-sm border border-warm-gray">
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-gold">★</span>
                  ))}
                  {[...Array(5 - t.rating)].map((_, j) => (
                    <span key={j} className="text-warm-gray-dark">★</span>
                  ))}
                </div>
                <p className="text-charcoal/70 text-sm leading-relaxed italic mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  {t.image ? (
                    <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">
                      {t.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                    <p className="text-charcoal/40 text-xs">{t.location} • {t.package} Package</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqView.ref} className="py-16 md:py-24 bg-warm-gray">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">FAQ</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`bg-white rounded-xl overflow-hidden shadow-sm border border-warm-gray transition-all duration-500 ${
                  faqView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-charcoal">{faq.q}</span>
                  <span
                    className={`text-gold text-xl flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ${
                    openFaq === i ? 'max-h-40 pb-5' : 'max-h-0'
                  }`}
                >
                  <p className="text-charcoal/60 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-charcoal/50 mb-4">Still have questions?</p>
            <button
              onClick={() => navigate('/contact')}
              className="bg-gold hover:bg-gold-light text-charcoal px-8 py-3 rounded-lg font-semibold transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn" style={{ animationFillMode: 'forwards' }}>
          <div
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
            onClick={() => setShowBookingModal(false)}
          />
          <div className="relative bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn" style={{ animationFillMode: 'forwards' }}>
            <button
              onClick={() => setShowBookingModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-warm-gray hover:bg-warm-gray-dark text-charcoal rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <div className="p-8">
              {bookingSubmitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">Booking Confirmed!</h3>
                  <p className="text-charcoal/60">
                    Thank you for choosing the <span className="text-gold font-semibold">{selectedPackage.name}</span> package. We'll contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6 pb-6 border-b border-warm-gray">
                    <h3 className="font-playfair text-2xl font-bold text-charcoal">
                      Book {selectedPackage.name} Package
                    </h3>
                    <p className="text-gold font-semibold text-lg mt-1">{selectedPackage.priceLabel}</p>
                  </div>

                  <form onSubmit={handleSubmitBooking} className="space-y-4">
                    <div>
                      <label className="block text-charcoal/70 text-sm font-medium mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-charcoal/70 text-sm font-medium mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                          placeholder="you@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-charcoal/70 text-sm font-medium mb-1">Phone *</label>
                        <input
                          type="tel"
                          required
                          value={bookingForm.phone}
                          onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-charcoal/70 text-sm font-medium mb-1">City *</label>
                        <input
                          type="text"
                          required
                          value={bookingForm.city}
                          onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm"
                          placeholder="Your city"
                        />
                      </div>
                      <div>
                        <label className="block text-charcoal/70 text-sm font-medium mb-1">Property Type</label>
                        <select
                          value={bookingForm.propertyType}
                          onChange={(e) => setBookingForm({ ...bookingForm, propertyType: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm bg-white"
                        >
                          <option value="">Select type</option>
                          <option value="apartment">Apartment</option>
                          <option value="villa">Villa/House</option>
                          <option value="penthouse">Penthouse</option>
                          <option value="office">Office</option>
                          <option value="retail">Retail Space</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-charcoal/70 text-sm font-medium mb-1">Additional Message</label>
                      <textarea
                        rows={3}
                        value={bookingForm.message}
                        onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-warm-gray-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors text-sm resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-gold-light text-charcoal py-3.5 rounded-lg font-semibold transition-all text-lg shadow-lg shadow-gold/20"
                    >
                      Confirm Booking
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
