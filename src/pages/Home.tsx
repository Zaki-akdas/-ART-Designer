import { useState, useEffect, useRef } from 'react';
import { portfolioItems, services, stats, testimonials } from '../data/siteData';

interface HomeProps {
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

export default function Home({ navigate }: HomeProps) {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroImages = [
    'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
    'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
    'https://images.pexels.com/photos/8082562/pexels-photo-8082562.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroSlide((p) => (p + 1) % heroImages.length), 5000);
    return () => clearInterval(t);
  }, []);

  const servicesView = useInView();
  const statsView = useInView();
  const portfolioView = useInView();
  const testimonialsView = useInView();
  const processView = useInView();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === heroSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <div className="animate-fadeInUp opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                <span className="inline-block text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4 border border-gold/30 px-4 py-1.5 rounded-full">
                  Premium Interior Design
                </span>
              </div>
              <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fadeInUp opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                Designing Spaces,
                <br />
                <span className="text-gold">Creating Stories</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-lg animate-fadeInUp opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
                We transform ordinary spaces into extraordinary experiences. Award-winning interior design for homes and commercial spaces across India.
              </p>
              <div className="flex flex-wrap gap-4 animate-fadeInUp opacity-0" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
                <button
                  onClick={() => navigate('/portfolio')}
                  className="bg-gold hover:bg-gold-light text-charcoal px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:shadow-xl hover:shadow-gold/20 hover:-translate-y-0.5"
                >
                  Explore Our Work
                </button>
                <button
                  onClick={() => navigate('/packages')}
                  className="border-2 border-white/30 hover:border-gold text-white hover:text-gold px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:-translate-y-0.5"
                >
                  View Packages
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === heroSlide ? 'w-10 bg-gold' : 'w-4 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-widest uppercase rotate-90 origin-center translate-y-8">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent mt-10" />
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsView.ref} className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`text-center transition-all duration-700 ${
                  statsView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="text-gold font-playfair text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-white/60 text-sm tracking-wider uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesView.ref} className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">What We Do</span>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mt-3 mb-4">
              Our Services
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
            <p className="text-charcoal/60 mt-6 max-w-2xl mx-auto text-lg">
              Comprehensive interior design solutions tailored to bring your vision to life with precision and artistry.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 group border border-warm-gray hover:border-gold/30 hover:-translate-y-1 ${
                  servicesView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section ref={portfolioView.ref} className="py-20 md:py-28 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Our Work</span>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mt-3 mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.slice(0, 6).map((item, i) => (
              <div
                key={item.id}
                className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-1 ${
                  portfolioView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
                onClick={() => navigate('/portfolio')}
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold text-xs font-semibold tracking-wider uppercase">{item.category}</span>
                    <h3 className="text-white font-playfair text-lg font-semibold mt-1">{item.title}</h3>
                    <p className="text-white/60 text-sm mt-1">{item.client}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/portfolio')}
              className="border-2 border-gold text-gold hover:bg-gold hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              View All Projects →
            </button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section ref={processView.ref} className="py-20 md:py-28 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">How We Work</span>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">
              Our Design Process
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'We start with understanding your vision, lifestyle, and budget through an in-depth consultation.', icon: '💬' },
              { step: '02', title: 'Design Concept', desc: 'Our team creates mood boards, 2D layouts, and 3D renders for your approval.', icon: '✏️' },
              { step: '03', title: 'Execution', desc: 'We manage the entire execution with trusted vendors and craftsmen, ensuring quality at every step.', icon: '🔨' },
              { step: '04', title: 'Handover', desc: 'Your dream space is revealed! We ensure every detail is perfect before the grand reveal.', icon: '🎉' },
            ].map((item, i) => (
              <div
                key={i}
                className={`relative text-center transition-all duration-700 ${
                  processView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-gold font-playfair text-5xl font-bold opacity-20 mb-2">{item.step}</div>
                <h3 className="font-playfair text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/4 -right-4 w-8 text-gold/30 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsView.ref} className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Testimonials</span>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mt-3 mb-4">
              What Our Clients Say
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((t, i) => (
              <div
                key={t.id}
                className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 border border-warm-gray ${
                  testimonialsView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-gold text-lg">★</span>
                  ))}
                </div>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  {t.image ? (
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                      {t.name[0]}
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-charcoal text-sm">{t.name}</div>
                    <div className="text-charcoal/50 text-xs">{t.location} • {t.package} Package</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
