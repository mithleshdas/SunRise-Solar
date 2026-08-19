import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Building2, Wrench, ArrowRight, CheckCircle, Sun, Battery, Gauge } from 'lucide-react';

const ServicesPage = () => {
  const mainServices = [
    {
      icon: <Home size={48} />,
      title: 'Residential Solar',
      subtitle: 'Power Your Home with the Sun',
      description: 'Transform your home into an energy-independent powerhouse with our customized rooftop solar solutions. We handle everything from site survey to net metering.',
      features: [
        'Custom rooftop design for maximum efficiency',
        'Premium Tier-1 solar panels with 25-year warranty',
        'Government subsidy assistance (up to 40%)',
        'Battery backup solutions available',
        'Real-time monitoring mobile app',
        'Comprehensive AMC packages',
      ],
      image: 'https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?w=800&q=80',
    },
    {
      icon: <Building2 size={48} />,
      title: 'Commercial Solar',
      subtitle: 'Reduce Operating Costs for Your Business',
      description: 'Slash your electricity bills by up to 80% with our scalable commercial solar installations. Perfect for factories, warehouses, offices, and institutions.',
      features: [
        'Tailored solutions for industries & SMEs',
        'Rooftop & ground-mounted options',
        'Maximum ROI with accelerated depreciation',
        'Net metering & open access support',
        'Power purchase agreements (PPA)',
        'Dedicated project manager',
      ],
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
    },
    {
      icon: <Wrench size={48} />,
      title: 'Solar Maintenance',
      subtitle: 'Keep Your System Performing at Peak',
      description: 'Protect your investment with our expert maintenance services. Regular cleaning, inspections, and quick repairs ensure optimal performance year-round.',
      features: [
        'Monthly panel cleaning & inspection',
        'Real-time performance monitoring',
        'Inverter health checks',
        'Quick issue resolution within 24 hours',
        'Annual system health reports',
        'Extended warranty options',
      ],
      image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&q=80',
    },
  ];

  const additionalServices = [
    {
      icon: <Sun size={32} />,
      title: 'Solar Consultation',
      description: 'Free expert consultation to assess your energy needs and recommend the best solar solution.',
    },
    {
      icon: <Battery size={32} />,
      title: 'Battery Storage Solutions',
      description: 'Store excess solar energy for use during nights and power cuts with lithium battery systems.',
    },
    {
      icon: <Gauge size={32} />,
      title: 'Net Metering Support',
      description: 'Complete assistance with DISCOM approvals and net meter installation for grid-connected systems.',
    },
  ];

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="page-hero bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-title">Our Services</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Complete <span className="text-solar-orange">Solar Solutions</span> Under One Roof
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
            From residential rooftops to large commercial installations, we provide end-to-end solar EPC services 
            with quality equipment, expert installation, and lifetime support.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 md:space-y-20">
          {mainServices.map((service, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="p-3 sm:p-4 bg-solar-orange/10 rounded-xl w-fit text-solar-orange mb-4">
                  {service.icon}
                </div>
                <p className="text-solar-orange font-semibold mb-2 text-sm sm:text-base">{service.subtitle}</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{service.title}</h2>
                <p className="text-gray-400 mb-6 leading-relaxed text-sm sm:text-base">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start sm:items-center gap-3 text-gray-300 text-sm sm:text-base">
                      <CheckCircle size={18} className="text-solar-orange flex-shrink-0 mt-0.5 sm:mt-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary">
                  Get a Quote <ArrowRight size={18} />
                </Link>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-2xl shadow-2xl w-full h-56 sm:h-80 object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="page-section bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <p className="section-title">More Services</p>
            <h2 className="section-heading">Everything You Need for Solar Success</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="card-glass text-center hover:border-solar-orange/50 transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-solar-orange/10 rounded-xl text-solar-orange">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">
            Schedule a free consultation with our solar experts. We will assess your property and energy bills 
            to recommend the perfect solution for you.
          </p>
          <Link to="/contact" className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4">
            Book Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
