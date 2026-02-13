import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import Leaderboard from '../components/Leaderboard';
import AnimatedCounter from '../components/AnimatedCounter';
import PressBadges from '../components/PressBadges';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import postsData from '../data/posts.json';

export default function Home() {
  const [featuredPost, setFeaturedPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);

  useEffect(() => {
    // Get featured post
    const featured = postsData.find(post => post.featured);
    setFeaturedPost(featured || postsData[0]);

    // Get recent posts (excluding featured)
    const recent = postsData
      .filter(post => post.id !== (featured?.id || postsData[0].id))
      .slice(0, 6);
    setRecentPosts(recent);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Bleed Featured Story */}
      {featuredPost && (
        <section className="relative h-[85vh] min-h-[600px] bg-navy overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={featuredPost.featuredImage} 
              alt={featuredPost.title}
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/60 to-navy" />
          </div>

          {/* Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-16">
            <div className="max-w-4xl">
              <div className="flex items-center space-x-3 mb-4">
                <span className="px-4 py-1.5 bg-cyan text-navy text-xs font-bold rounded-full uppercase tracking-wider">
                  Featured Story
                </span>
                <span className="text-gray-400 text-sm">{new Date(featuredPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              
              <Link to={`/article/${featuredPost.id}`} className="group">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1] group-hover:text-cyan transition-colors duration-300">
                  {featuredPost.title}
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl">
                  {featuredPost.subtitle}
                </p>
                <div className="flex items-center space-x-6">
                  <button className="px-8 py-4 bg-cyan text-navy font-bold rounded-full hover:bg-white transition-all duration-300 shadow-lg shadow-cyan/30 hover:shadow-xl text-lg group-hover:scale-105 transform">
                    Read Full Story →
                  </button>
                  <span className="text-gray-400 text-sm hidden md:block">5 min read</span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Recent Stories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-cyan text-sm font-bold uppercase tracking-widest mb-3">Rising Stars</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy mb-4">
              Exceptional People. <span className="text-cyan">Inspiring Stories.</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the athletes and innovators who are redefining what's possible
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {recentPosts.map(post => (
              <ArticleCard key={post.id} article={post} />
            ))}
          </div>

          <div className="text-center">
            <Link 
              to="/stories"
              className="inline-flex items-center px-8 py-4 bg-navy text-white font-bold rounded-full hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              Explore All Stories
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Press Badges */}
      <PressBadges />

      {/* Leaderboard */}
      <Leaderboard />

      {/* Impact Stats */}
      <section className="py-24 bg-gradient-to-br from-navy via-gray-900 to-navy relative overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, #00D9FF 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Where Excellence Gets <span className="text-cyan">Recognized</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Amplifying the achievements of tomorrow's leaders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="group">
              <div className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={127} />+
              </div>
              <div className="text-lg font-semibold text-white mb-1">Stories Published</div>
              <div className="text-gray-400 text-sm">Celebrating top performers</div>
            </div>
            <div className="group">
              <div className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={50000000} />+
              </div>
              <div className="text-lg font-semibold text-white mb-1">Readers Reached</div>
              <div className="text-gray-400 text-sm">National exposure delivered</div>
            </div>
            <div className="group">
              <div className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={300} />+
              </div>
              <div className="text-lg font-semibold text-white mb-1">Elite Athletes & Leaders</div>
              <div className="text-gray-400 text-sm">Featured and celebrated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />

      {/* Call to Action - Nomination Focus */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bg-white rounded-3xl shadow-2xl p-12 md:p-16 border-2 border-gray-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-cyan/10 rounded-full mb-6">
              <svg className="w-10 h-10 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy mb-6">
              Nominate a Rising Star
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Know an athlete or innovator doing extraordinary things? Help us celebrate their achievements and share their story with thousands.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="px-10 py-5 bg-gradient-to-r from-cyan to-blue-400 text-white font-bold rounded-full hover:shadow-2xl transition-all duration-300 shadow-lg text-lg hover:scale-105 transform">
                Submit Their Story →
              </button>
              <span className="text-gray-500 text-sm">✓ Free feature • ✓ National exposure • ✓ Professional profile</span>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500 pt-6 border-t border-gray-200">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-cyan mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Published in 48 hours
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-cyan mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Professional photography
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
