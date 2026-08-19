import React from 'react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    {
      title: 'How to Choose the Right Solar Panel for Your Home',
      excerpt: 'Understanding efficiency ratings, warranties, and types of solar panels can help you make an informed decision for your rooftop installation.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
      author: 'SunRise Team',
      date: 'Jan 15, 2025',
      readTime: '5 min read',
      category: 'Guide',
    },
    {
      title: 'Understanding Government Solar Subsidies in 2025',
      excerpt: 'A complete breakdown of MNRE subsidies, net metering policies, and how to claim benefits for your residential solar system in Chhattisgarh.',
      image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&q=80',
      author: 'Rajesh Sharma',
      date: 'Jan 10, 2025',
      readTime: '7 min read',
      category: 'Policy',
    },
    {
      title: '5 Signs Your Solar System Needs Maintenance',
      excerpt: 'Dust accumulation, inverter errors, and sudden bill spikes are warning signs. Learn when to call your solar service provider.',
      image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&q=80',
      author: 'Vikram Patel',
      date: 'Dec 28, 2024',
      readTime: '4 min read',
      category: 'Maintenance',
    },
    {
      title: 'Solar vs. Grid: The True Cost Comparison',
      excerpt: 'We crunch the numbers to show you exactly how much you can save over 25 years by switching to rooftop solar in Raipur.',
      image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&q=80',
      author: 'Neha Gupta',
      date: 'Dec 15, 2024',
      readTime: '6 min read',
      category: 'Finance',
    },
    {
      title: 'Net Metering Explained: Sell Power Back to the Grid',
      excerpt: 'Learn how net metering works, how to apply for it in Chhattisgarh, and how it can turn your electricity meter backwards.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
      author: 'SunRise Team',
      date: 'Dec 05, 2024',
      readTime: '5 min read',
      category: 'Guide',
    },
    {
      title: 'Why Commercial Solar is Booming in Raipur',
      excerpt: 'From factories to shopping malls, businesses are rapidly adopting solar. Here is why the commercial sector is leading the charge.',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
      author: 'Rahul T.',
      date: 'Nov 22, 2024',
      readTime: '6 min read',
      category: 'Industry',
    },
  ];

  return (
    <div className="pt-20 sm:pt-24">
      <section className="page-hero bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-title">Our Blog</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Solar Insights & <span className="text-solar-orange">Expert Tips</span>
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
            Stay updated with the latest in solar technology, government policies, maintenance tips, and success stories.
          </p>
        </div>
      </section>

      <section className="page-section bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post, i) => (
              <article key={i} className="card-glass overflow-hidden group flex flex-col !p-0">
                <div className="relative overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-48 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-4 left-4 bg-solar-orange text-navy-900 text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-4 sm:p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                  </div>
                  <h3 className="text-white font-semibold text-base sm:text-lg mb-2 group-hover:text-solar-orange transition-colors">{post.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1">{post.excerpt}</p>
                  <Link to="/blog" className="inline-flex items-center gap-2 text-solar-orange font-semibold text-sm hover:gap-3 transition-all">
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;