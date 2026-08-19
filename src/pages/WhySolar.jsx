import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Landmark, TrendingUp, Leaf, Sun, Battery, Shield, CheckCircle, HelpCircle } from 'lucide-react';

const WhySolar = () => {
  const benefits = [
    { icon: <Zap size={32} />, title: 'Save Up to 80% on Bills', desc: 'Dramatically reduce your monthly electricity expenses from day one.' },
    { icon: <Landmark size={32} />, title: 'Government Subsidy', desc: 'Avail MNRE subsidies up to 40% on residential solar installations.' },
    { icon: <TrendingUp size={32} />, title: 'Property Value Boost', desc: 'Solar-equipped homes sell faster and at premium prices.' },
    { icon: <Leaf size={32} />, title: 'Zero Emissions', desc: 'Reduce your carbon footprint by 3-4 tonnes of CO₂ annually per kW.' },
    { icon: <Sun size={32} />, title: '25-Year Lifespan', desc: 'Tier-1 panels come with 25-year performance warranties.' },
    { icon: <Battery size={32} />, title: 'Energy Independence', desc: 'Generate your own power and be protected from tariff hikes.' },
  ];

  const subsidies = [
    { category: 'Residential (Up to 3 kW)', subsidy: '40% of benchmark cost' },
    { category: 'Residential (3-10 kW)', subsidy: '20% of benchmark cost' },
    { category: 'Group Housing Societies', subsidy: 'Rs. 9,000/kW (max Rs. 90 lakh)' },
    { category: 'Commercial/Industrial', subsidy: 'Accelerated Depreciation (40%)' },
  ];

  const faqs = [
    { q: 'How much does a solar system cost?', a: 'A typical 5 kW residential system costs between ₹2.5-3.5 lakhs after subsidy, depending on panel quality and installation complexity.' },
    { q: 'How long is the payback period?', a: 'Most residential systems pay for themselves in 4-6 years through electricity savings.' },
    { q: 'Will solar work during power cuts?', a: 'Grid-tied systems shut down during outages for safety. For backup power, we offer hybrid systems with battery storage.' },
    { q: 'How much maintenance is required?', a: 'Minimal. Panel cleaning every 15-30 days and an annual health check is sufficient. We offer AMC packages for hassle-free maintenance.' },
    { q: 'Is my roof suitable for solar?', a: 'South-facing roofs with no shading are ideal. We conduct a free site survey to assess your roof\'s solar potential.' },
  ];

  return (
    <div className="pt-20 sm:pt-24">
      <section className="page-hero bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-title">Why Solar?</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            The Smartest Investment for <span className="text-solar-orange">Your Future</span>
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
            Solar energy isn't just good for the planet—it's one of the best financial decisions you can make today.
            Discover why thousands of homes and businesses in Raipur are going solar.
          </p>
        </div>
      </section>

      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <p className="section-title">Key Benefits</p>
            <h2 className="section-heading">Why Make the Switch?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="card-glass text-center hover:border-solar-orange/50 transition-all">
                <div className="flex justify-center mb-4"><div className="p-3 bg-solar-orange/10 rounded-xl text-solar-orange">{b.icon}</div></div>
                <h3 className="text-white font-semibold mb-2">{b.title}</h3>
                <p className="text-gray-400 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <p className="section-title">Government Support</p>
              <h2 className="section-heading">Subsidies & Incentives Available</h2>
              <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">The Indian government offers attractive subsidies to promote solar adoption. We handle all the paperwork for you.</p>
              <div className="space-y-3 sm:space-y-4">
                {subsidies.map((s, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 card-glass">
                    <span className="text-white font-medium text-sm sm:text-base">{s.category}</span>
                    <span className="text-solar-orange font-bold text-sm">{s.subsidy}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80" alt="Solar panels" className="rounded-2xl shadow-2xl w-full" />
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-solar-orange text-navy-900 p-4 sm:p-6 rounded-xl font-bold text-center">
                <div className="text-2xl sm:text-3xl">40%</div>
                <div className="text-sm">Max Subsidy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <p className="section-title">FAQ</p>
            <h2 className="section-heading">Common Questions Answered</h2>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="card-glass">
                <div className="flex items-start gap-3 sm:gap-4">
                  <HelpCircle size={22} className="text-solar-orange flex-shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">{faq.q}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section bg-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield size={48} className="text-solar-orange mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Start Saving?</h2>
          <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">Get your free site survey and personalized solar proposal today.</p>
          <Link to="/contact" className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4">Book Free Survey</Link>
        </div>
      </section>
    </div>
  );
};

export default WhySolar;