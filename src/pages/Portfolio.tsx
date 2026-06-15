import { useState, useEffect, useRef } from 'react';
import { portfolioItems } from '../data/siteData';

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

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof portfolioItems[0] | null>(null);
  const gridView = useInView();

  const categories = ['All', ...Array.from(new Set(portfolioItems.map((p) => p.category)))];

  const filtered = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="Portfolio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Our Work</span>
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards' }}>
              Portfolio
            </h1>
            <p className="text-white/60 mt-4 text-lg max-w-xl mx-auto px-4">
              Explore our curated collection of interior design projects across India
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section ref={gridView.ref} className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gold text-charcoal shadow-lg shadow-gold/20'
                    : 'bg-white text-charcoal/60 hover:text-gold border border-warm-gray-dark hover:border-gold/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-1 bg-white ${
                  gridView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
                onClick={() => setSelectedProject(item)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-gold text-charcoal text-xs font-semibold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-lg inline-block">
                      View Details →
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-lg font-semibold text-charcoal group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-charcoal/50 text-sm mt-1">{item.client}</p>
                  <p className="text-charcoal/40 text-xs mt-1">{item.year}</p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-charcoal/40 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn" style={{ animationFillMode: 'forwards' }}>
          <div
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />
          <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn" style={{ animationFillMode: 'forwards' }}>
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-charcoal/50 hover:bg-charcoal text-white rounded-full flex items-center justify-center transition-colors text-lg"
            >
              ✕
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 sm:h-80 object-cover rounded-t-2xl"
            />
            <div className="p-8">
              <span className="text-gold text-xs font-semibold tracking-wider uppercase">
                {selectedProject.category}
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mt-2 mb-4">
                {selectedProject.title}
              </h2>
              <p className="text-charcoal/70 leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              <div className="grid grid-cols-2 gap-4 p-4 bg-warm-gray rounded-xl">
                <div>
                  <span className="text-charcoal/40 text-xs uppercase tracking-wider">Client</span>
                  <p className="text-charcoal font-medium text-sm">{selectedProject.client}</p>
                </div>
                <div>
                  <span className="text-charcoal/40 text-xs uppercase tracking-wider">Year</span>
                  <p className="text-charcoal font-medium text-sm">{selectedProject.year}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
