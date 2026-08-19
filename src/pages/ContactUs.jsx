import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const WhatsAppIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', type: 'residential', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-16 sm:pt-20">
      <section className="page-hero bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-title">Contact Us</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Let's Start Your <span className="text-solar-orange">Solar Journey</span>
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
            Have questions? Need a quote? Want to book a free site survey? Reach out to us and our team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
              <div className="card-glass">
                <Phone size={24} className="text-solar-orange mb-3" />
                <h3 className="text-white font-semibold mb-1">Call Us</h3>
                <a href="tel:+917880060606" className="text-gray-400 hover:text-solar-orange transition-colors text-sm sm:text-base break-all">+91 78800 60606</a>
              </div>
              <div className="card-glass">
                <Mail size={24} className="text-solar-orange mb-3" />
                <h3 className="text-white font-semibold mb-1">Email Us</h3>
                <a href="mailto:info@sunrisesolar.in" className="text-gray-400 hover:text-solar-orange transition-colors text-sm sm:text-base break-all">info@sunrisesolar.in</a>
              </div>
              <div className="card-glass">
                <MapPin size={24} className="text-solar-orange mb-3" />
                <h3 className="text-white font-semibold mb-1">Visit Us</h3>
                <p className="text-gray-400 text-sm">Raipur, Chhattisgarh, India</p>
              </div>
              <div className="card-glass">
                <span className="text-green-500 mb-3 inline-block"><WhatsAppIcon size={24} /></span>
                <h3 className="text-white font-semibold mb-1">WhatsApp</h3>
                <a href="https://wa.me/917880060606" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 text-sm">Chat on WhatsApp</a>
              </div>
              <div className="card-glass sm:col-span-2 lg:col-span-1">
                <Clock size={24} className="text-solar-orange mb-3" />
                <h3 className="text-white font-semibold mb-1">Working Hours</h3>
                <p className="text-gray-400 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                <p className="text-gray-400 text-sm">Sunday: Closed</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="card-glass">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Book Free Site Survey</h2>
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Thank You!</h3>
                    <p className="text-gray-400">We have received your request. Our team will contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                        <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-solar-orange focus:outline-none transition-colors text-base" placeholder="Enter your name" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
                        <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-solar-orange focus:outline-none transition-colors text-base" placeholder="+91 98765 43210" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-solar-orange focus:outline-none transition-colors text-base" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Installation Type</label>
                      <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white focus:border-solar-orange focus:outline-none transition-colors text-base">
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="industrial">Industrial</option>
                        <option value="institutional">Institutional</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                      <textarea rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-solar-orange focus:outline-none transition-colors text-base" placeholder="Tell us about your requirements..." />
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center">
                      <Send size={20} /> Submit Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-64 sm:h-96 bg-navy-800 relative">
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center">
            <MapPin size={48} className="text-solar-orange mx-auto mb-4" />
            <p className="text-white font-semibold text-lg">SunRise Solar Office</p>
            <p className="text-gray-400">Raipur, Chhattisgarh, India</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;