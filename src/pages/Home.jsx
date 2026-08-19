import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Home as HomeIcon,
  Building2,
  Wrench,
  ArrowRight,
  Search,
  FileText,
  ClipboardCheck,
  HardHat,
  CheckCircle,
  Headphones,
  Zap,
  TrendingUp,
  Landmark,
  Leaf,
  Sun,
  Shield,
  Users,
  Star,
  CalendarCheck
} from 'lucide-react';

const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/* ================= HERO SECTION ================= */
const Hero = () => (
  <section className="relative min-h-[100svh] flex items-center pt-16 sm:pt-20 overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
    </div>

    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
      <div className="w-full lg:w-1/2 text-left">
        <p className="text-solar-orange font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4">
          Clean Energy. Smarter Future.
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 sm:mb-6">
          <span className="block">Rooftop Solar Installation in Raipur —</span>
          <span className="block text-solar-orange">Free Site Survey</span>
        </h1>
        <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
          Expert EPC solutions for homes and businesses. Save more on electricity bills and contribute to a greener tomorrow.
        </p>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 justify-start">
          <Link to="/contact" className="btn-primary">
            <FileText size={18} />
            Get a Quote
          </Link>
          <a
            href="tel:+917880060606"
            className="flex items-center gap-2 border border-solar-orange rounded-full px-3 sm:px-4 py-2 text-white hover:text-solar-orange transition-colors"
          >
            <Phone size={16} className="text-solar-orange flex-shrink-0" />
            <span className="font-semibold text-xs sm:text-sm whitespace-nowrap">+91 78800 60606</span>
          </a>
          <a
            href="https://wa.me/917880060606"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-green-600 hover:bg-green-700 text-white transition-colors flex-shrink-0"
            title="WhatsApp"
          >
            <WhatsAppIcon size={20} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* ================= SERVICES SECTION ================= */
const services = [
  {
    icon: <HomeIcon size={40} className="text-solar-orange" />,
    title: 'Residential Solar',
    description: 'Power your home with reliable rooftop solar systems and reduce electricity bills.',
    features: ['Custom Design for Homes', 'High Efficiency Systems', 'Subsidy Assistance'],
    link: '/services',
  },
  {
    icon: <Building2 size={40} className="text-solar-orange" />,
    title: 'Commercial Solar',
    description: 'Scalable solar solutions for businesses to cut operating costs and boost sustainability.',
    features: ['Tailored for Businesses', 'Maximum ROI', 'Net Metering Support'],
    link: '/services',
  },
  {
    icon: <Wrench size={40} className="text-solar-orange" />,
    title: 'Solar Maintenance',
    description: 'Keep your solar system performing at its best with our expert maintenance services.',
    features: ['Regular Inspections', 'Performance Monitoring', 'Quick Issue Resolution'],
    link: '/services',
  },
];

const ServicesSection = () => (
  <section className="page-section bg-navy-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 sm:mb-16">
        <p className="section-title">Our Services</p>
        <h2 className="section-heading">End-to-End Solar Solutions</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="card-glass hover:border-solar-orange/50 transition-all duration-300 group"
          >
            <div className="mb-6 p-4 bg-navy-700/50 rounded-xl w-fit group-hover:bg-solar-orange/10 transition-colors">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.description}</p>
            <ul className="space-y-2 mb-6">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 bg-solar-orange rounded-full flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              to={service.link}
              className="inline-flex items-center gap-2 text-solar-orange font-semibold text-sm hover:gap-3 transition-all"
            >
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= PROCESS SECTION ================= */
const processSteps = [
  {
    icon: <Search size={32} />,
    title: 'Free Site Survey',
    description: 'We assess your roof and energy needs.',
  },
  {
    icon: <FileText size={32} />,
    title: 'Custom Proposal',
    description: 'Get a personalized solar solution and transparent pricing.',
  },
  {
    icon: <ClipboardCheck size={32} />,
    title: 'Design & Approvals',
    description: 'System design and approvals handled by our experts.',
  },
  {
    icon: <HardHat size={32} />,
    title: 'Installation',
    description: 'Professional installation with high-quality equipment.',
  },
  {
    icon: <CheckCircle size={32} />,
    title: 'Testing & Handover',
    description: 'System testing and seamless handover with training.',
  },
  {
    icon: <Headphones size={32} />,
    title: 'After-Sales Support',
    description: 'Ongoing support and maintenance for peace of mind.',
  },
];

const ProcessSection = () => (
  <section className="page-section bg-navy-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 sm:mb-16">
        <p className="section-title">Our Installation Process</p>
        <h2 className="section-heading">Simple. Transparent. Hassle-Free.</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
        {processSteps.map((step, index) => (
          <div key={index} className="relative text-center">
            {/* Connector line */}
            {index < processSteps.length - 1 && (
              <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-solar-orange/50 to-transparent" />
            )}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-navy-700 border-2 border-solar-orange flex items-center justify-center text-solar-orange mb-4 relative z-10">
                {step.icon}
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-solar-orange text-navy-900 rounded-full text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-white font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= BENEFITS SECTION ================= */
const benefits = [
  {
    icon: <Zap size={32} />,
    title: 'Lower Electricity Bills',
    description: 'Save up to 80% on your power costs.',
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'Increase Property Value',
    description: 'Solar adds value to your property.',
  },
  {
    icon: <Landmark size={32} />,
    title: 'Government Subsidy',
    description: 'Avail attractive subsidies and net metering.',
  },
  {
    icon: <Leaf size={32} />,
    title: 'Clean & Green Energy',
    description: 'Reduce your carbon footprint.',
  },
  {
    icon: <Sun size={32} />,
    title: 'Energy Independence',
    description: 'Generate your own clean energy.',
  },
];

const BenefitsSection = () => (
  <section className="page-section bg-navy-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 sm:mb-16">
        <p className="section-title">Why Go Solar?</p>
        <h2 className="section-heading">Benefits. That Power Your Future</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="card-glass text-center hover:border-solar-orange/50 transition-all duration-300"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-solar-orange/10 rounded-xl text-solar-orange">
                {benefit.icon}
              </div>
            </div>
            <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
            <p className="text-gray-400 text-sm">{benefit.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= STATS SECTION ================= */
const stats = [
  { icon: <Shield size={32} />, value: '25+', label: 'Years of Experience' },
  { icon: <Sun size={32} />, value: '1000+', label: 'Projects Completed' },
  { icon: <Users size={32} />, value: '500+', label: 'Happy Customers' },
  { icon: <Zap size={32} />, value: '50 MW+', label: 'Solar Capacity Installed' },
  { icon: <Star size={32} />, value: '4.8', label: 'Average Customer Rating' },
];

const StatsSection = () => (
  <section className="page-section bg-navy-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 sm:mb-16">
        <p className="section-title">Our Impact</p>
        <h2 className="section-heading">Building a Sustainable Tomorrow</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card-glass text-center">
            <div className="flex justify-center mb-3 text-solar-orange">
              {stat.icon}
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= TESTIMONIALS SECTION ================= */
const testimonials = [
  {
    quote: 'SunRise Solar provided excellent service from start to finish. Our electricity bills have reduced significantly!',
    name: 'Amit S.',
    role: 'Homeowner, Raipur',
    rating: 5,
  },
  {
    quote: 'Professional team, on-time installation, and great support. Highly recommended for commercial solar.',
    name: 'Priya M.',
    role: 'Business Owner',
    rating: 5,
  },
  {
    quote: 'The maintenance team is quick and reliable. Our system is always performing at its best.',
    name: 'Rahul T.',
    role: 'Factory Manager',
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section className="page-section bg-navy-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 sm:mb-16">
        <p className="section-title">What Our Clients Say</p>
        <h2 className="section-heading">Trusted by Homes & Businesses</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="card-glass relative">
            <div className="text-solar-orange text-4xl font-serif mb-4">"</div>
            <p className="text-gray-300 mb-6 leading-relaxed">{testimonial.quote}</p>
            <div className="flex items-center gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={16} className="text-solar-orange fill-solar-orange" />
              ))}
            </div>
            <div>
              <p className="text-white font-semibold">{testimonial.name}</p>
              <p className="text-gray-400 text-sm">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-8">
        <span className="w-2 h-2 rounded-full bg-solar-orange" />
        <span className="w-2 h-2 rounded-full bg-navy-600" />
        <span className="w-2 h-2 rounded-full bg-navy-600" />
      </div>
    </div>
  </section>
);

/* ================= CTA SECTION ================= */
const CTASection = () => (
  <section className="page-section bg-navy-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="card-glass bg-gradient-to-r from-navy-700 to-navy-800 border-solar-orange/20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
          <div className="flex items-start gap-3 sm:gap-4 w-full">
            <div className="p-2.5 sm:p-3 bg-solar-orange/10 rounded-xl text-solar-orange flex-shrink-0">
              <Phone size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Go Solar?
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                Get your free site survey today and take the first step towards a brighter, greener future.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full lg:w-auto">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              <CalendarCheck size={20} />
              Book Free Survey
            </Link>
            <a
              href="tel:+917880060606"
              className="flex items-center gap-2 border border-solar-orange rounded-full px-3 sm:px-4 py-2 text-white hover:text-solar-orange transition-colors"
            >
              <Phone size={16} className="text-solar-orange flex-shrink-0" />
              <span className="font-semibold text-xs sm:text-sm whitespace-nowrap">+91 78800 60606</span>
            </a>
            <a
              href="https://wa.me/917880060606"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-green-600 hover:bg-green-700 text-white transition-colors flex-shrink-0"
              title="WhatsApp"
            >
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ================= HOME PAGE ================= */
const Home = () => {
  return (
    <>
      <Hero />
      <ServicesSection />
      <ProcessSection />
      <BenefitsSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
};

export default Home;
