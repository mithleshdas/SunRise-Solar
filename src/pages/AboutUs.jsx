import React from 'react';
import { Target, Eye, Award, Users, Shield, Heart } from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: <Shield size={32} />,
      title: 'Integrity',
      description: 'We believe in transparent pricing, honest recommendations, and delivering exactly what we promise.',
    },
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'From equipment selection to installation, we maintain the highest quality standards in every project.',
    },
    {
      icon: <Users size={32} />,
      title: 'Customer First',
      description: 'Your satisfaction drives us. We provide personalized solutions tailored to your unique energy needs.',
    },
    {
      icon: <Heart size={32} />,
      title: 'Sustainability',
      description: 'Every installation is a step towards a cleaner planet. We are committed to environmental stewardship.',
    },
  ];

  const team = [
    { name: 'Rajesh Sharma', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80' },
    { name: 'Neha Gupta', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80' },
    { name: 'Vikram Patel', role: 'Lead Engineer', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
    { name: 'Anita Desai', role: 'Customer Relations', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80' },
  ];

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="page-hero bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-title">About Us</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Powering Raipur with <span className="text-solar-orange">Clean Energy</span>
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            SunRise Solar is a leading solar EPC company based in Raipur, Chhattisgarh. With over 25 years of combined experience, 
            we have helped hundreds of homes and businesses transition to clean, affordable solar energy.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="card-glass">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="p-3 bg-solar-orange/10 rounded-xl text-solar-orange flex-shrink-0">
                  <Target size={28} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Our Mission</h3>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                To make solar energy accessible and affordable for every household and business in India. 
                We aim to accelerate the adoption of renewable energy through quality installations, 
                exceptional service, and customer education.
              </p>
            </div>
            <div className="card-glass">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="p-3 bg-solar-orange/10 rounded-xl text-solar-orange flex-shrink-0">
                  <Eye size={28} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Our Vision</h3>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                To be the most trusted solar partner in Central India, empowering communities to achieve 
                energy independence while contributing to a sustainable and greener future for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="page-section bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <p className="section-title">Our Values</p>
            <h2 className="section-heading">What Drives Us Every Day</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {values.map((value, index) => (
              <div key={index} className="card-glass text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-solar-orange/10 rounded-xl text-solar-orange">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-white font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <p className="section-title">Our Team</p>
            <h2 className="section-heading">Meet the Experts Behind SunRise</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {team.map((member, index) => (
              <div key={index} className="card-glass text-center overflow-hidden group">
                <div className="relative mb-4 overflow-hidden rounded-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-white font-semibold text-lg">{member.name}</h3>
                <p className="text-solar-orange text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="page-section bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <p className="section-title">Our Story</p>
              <h2 className="section-heading">From a Small Startup to Raipur's Trusted Solar Partner</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed text-sm sm:text-base">
                <p>
                  Founded in 2018, SunRise Solar began with a simple belief: every home and business in Raipur 
                  deserves access to clean, affordable energy. What started as a small team of passionate engineers 
                  has grown into one of Chhattisgarh's most trusted solar EPC companies.
                </p>
                <p>
                  Over the years, we have installed over 1,000 solar systems across residential, commercial, and 
                  industrial sectors, helping our clients save crores in electricity costs while reducing carbon emissions 
                  by thousands of tonnes.
                </p>
                <p>
                  Our commitment to quality, transparency, and after-sales support has earned us a 4.8-star average 
                  rating and the trust of over 500 happy customers. We are just getting started.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&q=80"
                alt="Solar installation team"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-solar-orange text-navy-900 p-4 sm:p-6 rounded-xl font-bold text-base sm:text-xl text-center sm:text-left">
                25+ Years<br />Combined Experience
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
