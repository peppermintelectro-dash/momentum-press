import { Link } from 'react-router-dom';
import { getBadgeForArticle, getViewCount } from '../utils/badges';

export default function ArticleCard({ article, featured = false }) {
  const badge = getBadgeForArticle(article.id);
  const views = getViewCount(article.id, article.date);
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (featured) {
    return (
      <Link to={`/article/${article.id}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          <img 
            src={article.featuredImage} 
            alt={article.title}
            className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className="px-3 py-1 bg-cyan text-navy text-xs font-bold rounded-full uppercase">
                {article.category}
              </span>
              <span className="text-gray-300 text-sm">{formatDate(article.date)}</span>
            </div>
            <h2 className="text-white text-4xl font-bold mb-3 group-hover:text-cyan transition">
              {article.title}
            </h2>
            <p className="text-gray-300 text-lg mb-4">{article.subtitle}</p>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 text-sm">by {article.author}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/article/${article.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-cyan/30 hover:-translate-y-1 transform">
        <div className="relative overflow-hidden h-64">
          <img 
            src={article.featuredImage} 
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
          <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
            <span className="px-4 py-1.5 bg-cyan text-navy text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
              {article.category}
            </span>
            {badge && (
              <span className={`px-3 py-1.5 bg-gradient-to-r ${badge.color} text-white text-xs font-bold rounded-full shadow-lg flex items-center space-x-1`}>
                <span>{badge.emoji}</span>
                <span className="hidden md:inline">{badge.text}</span>
              </span>
            )}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div className="text-white text-xs font-semibold uppercase tracking-wider opacity-90">
              {formatDate(article.date)}
            </div>
            <div className="flex items-center space-x-1 text-white text-xs font-semibold bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              <span>{views}</span>
            </div>
          </div>
        </div>
        <div className="p-7">
          <h3 className="text-2xl font-extrabold text-navy mb-3 group-hover:text-cyan transition line-clamp-2 leading-tight">
            {article.title}
          </h3>
          <p className="text-gray-600 text-base line-clamp-2 mb-5 leading-relaxed">{article.subtitle}</p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-gray-500 text-sm font-medium">{article.author}</span>
            <span className="text-cyan text-sm font-bold group-hover:translate-x-2 transition inline-flex items-center">
              Read Story
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
