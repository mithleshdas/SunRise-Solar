import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import Logo from './Logo';

const WhatsAppIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Why Solar?', path: '/why-solar' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const services = [
    'Residential Solar',
    'Commercial Solar',
    'Solar Maintenance',
    'Net Metering',
    'Solar Consultation',
  ];

  return (
    <footer className="bg-navy-900 border-t border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Mobile: 2-row layout */}
        <div className="lg:hidden space-y-6">
          <div className="flex flex-col items-center text-center gap-3">
            <Logo className="h-14 sm:h-16" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Delivering high-quality rooftop solar solutions for homes and businesses in Raipur and beyond.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2">
            <a
              href="tel:+917880060606"
              className="flex flex-1 items-center justify-center gap-2 border border-solar-orange rounded-full px-3 py-2 text-white max-w-xs"
            >
              <Phone size={14} className="text-solar-orange flex-shrink-0" />
              <span className="font-semibold text-xs whitespace-nowrap">+91 78800 60606</span>
            </a>
            <a
              href="https://wa.me/917880060606"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-green-600 text-white w-9 h-9 rounded-full flex-shrink-0"
              title="WhatsApp"
            >
              <WhatsAppIcon size={18} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-center">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-400 hover:text-solar-orange text-sm py-1 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4">
            <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Youtube size={20} /></a>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:grid grid-cols-4 gap-8">
          <div>
            <Logo />
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Delivering high-quality rooftop solar solutions for homes and businesses in Raipur and beyond.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-solar-orange transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-solar-orange text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-gray-400 hover:text-solar-orange text-sm transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+917880060606" className="flex items-center gap-3 text-gray-400 hover:text-solar-orange text-sm transition-colors">
                  <Phone size={16} className="text-solar-orange flex-shrink-0" />
                  +91 78800 60606
                </a>
              </li>
              <li>
                <a href="mailto:info@sunrisesolar.in" className="flex items-center gap-3 text-gray-400 hover:text-solar-orange text-sm transition-colors">
                  <Mail size={16} className="text-solar-orange flex-shrink-0" />
                  info@sunrisesolar.in
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin size={16} className="text-solar-orange flex-shrink-0 mt-0.5" />
                  <span>Raipur, Chhattisgarh, India</span>
                </div>
              </li>
              <li>
                <a href="https://wa.me/917880060606" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-green-500 text-sm transition-colors">
                  <WhatsAppIcon size={16} />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 pt-6 border-t border-navy-700 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-gray-500 text-sm">&copy; 2025 SunRise Solar. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
