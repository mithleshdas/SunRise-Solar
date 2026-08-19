import React from 'react';
import { MapPin, Zap, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const projects = [
    {
      title: 'Residential Villa - Shankar Nagar',
      location: 'Raipur, CG',
      capacity: '10 kW',
      type: 'Residential',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?w=800&q=80',
      description: 'Complete rooftop solar installation with net metering for a 4-bedroom villa.',
    },
    {
      title: 'Patel Manufacturing Unit',
      location: 'Urla Industrial Area, Raipur',
      capacity: '250 kW',
      type: 'Commercial',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
      description: 'Rooftop solar plant reducing factory electricity costs by 75%.',
    },
    {
      title: 'Green Valley Apartments',
      location: 'Telibandha, Raipur',
      capacity: '50 kW',
      type: 'Residential Complex',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&q=80',
      description: 'Common area solar system for 40-unit apartment complex.',
    },
    {
      title: 'City Hospital',
      location: 'Devendra Nagar, Raipur',
      capacity: '100 kW',
      type: 'Institutional',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
      description: 'Critical backup power system with 100 kW rooftop installation.',
    },
    {
      title: 'Agri Cold Storage',
      location: 'Arang, Raipur District',
      capacity: '75 kW',
      type: 'Agricultural',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
      description: 'Solar-powered cold storage facility for vegetable preservation.',
    },
    {
      title: 'Sunrise School Campus',
      location: 'Vidhan Sabha Road, Raipur',
      capacity: '30 kW',
      type: 'Educational',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
      description: 'Grid-tied solar system powering classrooms and computer labs.',
    },
  ];

  const stats = [
    { label: 'Total Projects', value: '1,000+' },
    { label: 'Total Capacity', value: '50 MW+' },
    { label: 'Cities Covered', value: '15+' },
    { label: 'Customer Satisfaction', value: '98%' },
  ];

  return (
    <div className="pt-20 sm:pt-24">
      {/* Hero */}
      <section className="page-hero bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-title">Our Projects</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Trusted by <span className="text-solar-orange">Homes & Businesses</span>
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
            Browse our portfolio of successful solar installations across Raipur and Chhattisgarh. 
            Each project reflects our commitment to quality and customer satisfaction.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 sm:py-12 bg-navy-900 border-b border-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-solar-orange mb-1">{stat.value}</div>
                <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div key={index} className="card-glass overflow-hidden group !p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-solar-orange text-navy-900 text-xs font-bold px-3 py-1 rounded-full">
                    {project.type}
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-white font-semibold text-base sm:text-lg mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} className="text-solar-orange flex-shrink-0" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap size={14} className="text-solar-orange flex-shrink-0" />
                      {project.capacity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} className="text-solar-orange flex-shrink-0" />
                      {project.year}
                    </span>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-solar-orange font-semibold text-sm hover:gap-3 transition-all"
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Want Your Project Here?
          </h2>
          <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">
            Join our growing list of satisfied customers. Get a free site survey and start your solar journey today.
          </p>
          <Link to="/contact" className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4">
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
