interface FooterProps {
  navigate: (path: string) => void;
}

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-charcoal text-white">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gold-dark via-gold to-gold-light py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-charcoal/80 text-lg mb-8 max-w-2xl mx-auto">
            Let's create something beautiful together. Book a free consultation and take the first step toward your dream interior.
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="bg-charcoal hover:bg-charcoal-light text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:shadow-2xl"
          >
            Book Free Consultation
          </button>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-gold/50">
                <img src="/images/logo.png" alt="ART Designer Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-playfair text-xl font-bold">ART<span className="text-gold"> Designer</span></span>
                <p className="text-warm-gray-dark text-[10px] tracking-[0.2em] uppercase">Interior Excellence</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Crafting extraordinary interiors that reflect your personality and elevate your everyday living experience. Every space tells a story.
            </p>
            <div className="flex gap-3">
              {['Facebook', 'Instagram', 'Pinterest', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/50 flex items-center justify-center text-white/60 hover:text-gold transition-all text-xs font-medium"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/portfolio', label: 'Portfolio' },
                { path: '/packages', label: 'Packages' },
                { path: '/about', label: 'About Us' },
                { path: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-white/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-6 text-gold">Services</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Residential Design</li>
              <li>Commercial Spaces</li>
              <li>Kitchen & Bath</li>
              <li>Space Planning</li>
              <li>3D Visualization</li>
              <li>Furniture Curation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-6 text-gold">Contact Us</h4>
            <div className="space-y-4 text-sm text-white/60">
              <div className="flex gap-3 items-start">
                <span className="text-gold text-lg">📍</span>
                <div>
                  <p>42, Design Quarter,</p>
                  <p>MG Road, Bangalore 560001</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-gold text-lg">📞</span>
                <p>+91 98765 43210</p>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-gold text-lg">✉️</span>
                <p>hello@artdesigner.in</p>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-gold text-lg">🕐</span>
                <p>Mon-Sat: 10AM - 7PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} ART Designer. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
