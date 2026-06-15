import { useState, useEffect, useRef } from 'react';
import { stats, teamMembers } from '../data/siteData';

interface AboutProps {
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

export default function About({ navigate }: AboutProps) {
  const storyView = useInView();
  const teamView = useInView();
  const valuesView = useInView();
  const statsView = useInView();

  const values = [
    {
      title: 'Client-Centric',
      description: 'Every design decision is guided by our clients\u2019 vision, lifestyle, and aspirations.',
      icon: '❤️',
    },
    {
      title: 'Innovation',
      description: 'We push creative boundaries while respecting functionality and practicality.',
      icon: '💡',
    },
    {
      title: 'Quality',
      description: 'Premium materials, skilled craftsmanship, and meticulous attention to every detail.',
      icon: '⭐',
    },
    {
      title: 'Sustainability',
      description: 'Eco-conscious design choices that are kind to the planet without compromising beauty.',
      icon: '🌿',
    },
    {
      title: 'Transparency',
      description: 'Clear communication, honest pricing, and no hidden costs throughout the project.',
      icon: '🤝',
    },
    {
      title: 'Timeliness',
      description: 'We respect your time with strict adherence to project timelines and milestones.',
      icon: '⏱️',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/7490849/pexels-photo-7490849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="About Us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Our Story</span>
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards' }}>
              About ART Designer
            </h1>
            <p className="text-white/60 mt-4 text-lg max-w-xl mx-auto px-4">
              Crafting extraordinary interiors since 2012
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyView.ref} className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div
              className={`transition-all duration-700 ${
                storyView.inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Who We Are</span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-6">
                Where Art Meets Architecture
              </h2>
              <div className="space-y-4 text-charcoal/70 leading-relaxed">
                <p>
                  Founded in 2012 by Arjun Trivedi, ART Designer was born from a passion for creating spaces that 
                  tell stories. What started as a small studio in Bangalore has grown into one of India&apos;s most 
                  sought-after interior design firms.
                </p>
                <p>
                  We believe that great design is not just about aesthetics\u2014it&apos;s about understanding how people 
                  live, work, and dream. Every project we undertake is a unique journey of discovery, where we 
                  blend our clients&apos; personalities with innovative design solutions.
                </p>
                <p>
                  Over the years, we&apos;ve had the privilege of designing over 500 spaces across India, from cozy 
                  apartments in Mumbai to grand villas in Goa, from vibrant offices in Bangalore to serene 
                  retreats in the Himalayas.
                </p>
              </div>
              <button
                onClick={() => navigate('/contact')}
                className="mt-8 bg-gold hover:bg-gold-light text-charcoal px-8 py-3 rounded-lg font-semibold transition-all"
              >
                Work With Us
              </button>
            </div>
            <div
              className={`transition-all duration-700 delay-200 ${
                storyView.inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/10375935/pexels-photo-10375935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Our Team"
                  className="rounded-2xl shadow-xl w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-gold text-charcoal p-6 rounded-xl shadow-lg hidden md:block">
                  <div className="font-playfair text-3xl font-bold">12+</div>
                  <div className="text-sm font-medium">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsView.ref} className="py-16 bg-charcoal">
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

      {/* Values */}
      <section ref={valuesView.ref} className="py-16 md:py-24 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Our Values</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4">
              What Drives Us
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 border border-warm-gray hover:border-gold/30 group ${
                  valuesView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{value.icon}</div>
                <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2 group-hover:text-gold transition-colors">
                  {value.title}
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section ref={teamView.ref} className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Meet The Team</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4">
              Our Creative Minds
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group border border-warm-gray hover:border-gold/30 ${
                  teamView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="h-48 bg-gradient-to-br from-gold/20 via-gold/10 to-charcoal/10 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gold/20 border-4 border-gold/30 flex items-center justify-center text-gold text-3xl font-playfair font-bold group-hover:scale-110 transition-transform">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-playfair text-lg font-semibold text-charcoal">{member.name}</h3>
                  <p className="text-gold text-sm font-medium mt-1">{member.role}</p>
                  <p className="text-charcoal/60 text-sm mt-3 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 md:py-24 bg-charcoal text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">Recognition</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mt-3 mb-12">
            Awards & Achievements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { year: '2024', title: 'Best Interior Design Firm', org: 'India Design Awards' },
              { year: '2023', title: 'Innovation in Residential Design', org: 'IIID Design Excellence' },
              { year: '2023', title: 'Top 50 Design Studios', org: 'Architecture Digest India' },
              { year: '2022', title: 'Sustainable Design Award', org: 'Green Building Council' },
              { year: '2022', title: 'Best Luxury Home Design', org: 'FOAID Awards' },
              { year: '2021', title: 'Emerging Design Studio', org: 'Elle Decor India' },
            ].map((award, i) => (
              <div key={i} className="p-6 rounded-xl border border-white/10 hover:border-gold/30 transition-colors group">
                <div className="text-gold font-playfair text-lg font-bold mb-2">{award.year}</div>
                <h3 className="text-white font-semibold mb-1 group-hover:text-gold transition-colors">{award.title}</h3>
                <p className="text-white/40 text-sm">{award.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
