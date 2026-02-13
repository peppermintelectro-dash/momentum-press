import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import postsData from '../data/posts.json';
import ReadingProgress from '../components/ReadingProgress';
import SocialShare from '../components/SocialShare';
import { getBadgeForArticle, getViewCount } from '../utils/badges';

function renderInlineMarkdown(text) {
  // Split on **bold** markers
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) => 
    i % 2 === 1 
      ? <strong key={i} className="font-bold text-navy">{part}</strong> 
      : part
  );
}

export default function ArticlePage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);

  useEffect(() => {
    const found = postsData.find(post => post.id === id);
    setArticle(found);

    if (found) {
      // Get related articles (same category or tags)
      const related = postsData
        .filter(post => 
          post.id !== id && 
          (post.category === found.category || 
           post.tags.some(tag => found.tags.includes(tag)))
        )
        .slice(0, 3);
      setRelatedArticles(related);
    }

    // Scroll to top
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Article not found</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const badge = getBadgeForArticle(article.id);
  const views = getViewCount(article.id, article.date);

  return (
    <div className="min-h-screen bg-white">
      <ReadingProgress />
      {/* Hero Image */}
      <div className="relative h-[500px] bg-navy">
        <img 
          src={article.featuredImage} 
          alt={article.title}
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-4 py-2 bg-cyan text-navy text-sm font-bold rounded-full uppercase">
              {article.category}
            </span>
            {badge && (
              <span className={`px-4 py-2 bg-gradient-to-r ${badge.color} text-white text-sm font-bold rounded-full flex items-center space-x-2 shadow-lg`}>
                <span>{badge.emoji}</span>
                <span>{badge.text}</span>
              </span>
            )}
            <span className="text-gray-500 text-sm">{formatDate(article.date)}</span>
            <span className="flex items-center space-x-1 text-gray-500 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              <span>{views} views</span>
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4 leading-tight">
            {article.title}
          </h1>

          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            {article.subtitle}
          </p>

          <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan to-blue-400 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {article.author.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <p className="text-navy font-semibold">{article.author}</p>
              <p className="text-gray-500 text-sm">Staff Writer</p>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <div className="prose prose-lg max-w-none">
            {article.content.split('\n\n').map((paragraph, index) => {
              // Handle section headers (entire paragraph is bold)
              if (paragraph.startsWith('**') && paragraph.endsWith('**') && paragraph.indexOf('**', 2) === paragraph.length - 2) {
                const text = paragraph.slice(2, -2);
                return (
                  <h3 key={index} className="text-2xl font-bold text-navy mt-10 mb-4">
                    {text}
                  </h3>
                );
              }

              // Handle list items (lines starting with -)
              if (paragraph.includes('\n-') || paragraph.startsWith('- ')) {
                const lines = paragraph.split('\n');
                return (
                  <ul key={index} className="list-disc list-inside text-gray-700 leading-relaxed mb-6 space-y-1 ml-4">
                    {lines.map((line, i) => {
                      const text = line.replace(/^-\s*/, '');
                      return <li key={i}>{renderInlineMarkdown(text)}</li>;
                    })}
                  </ul>
                );
              }

              // Regular paragraphs with inline bold support
              return (
                <p key={index} className="text-gray-700 leading-relaxed mb-6 text-lg">
                  {renderInlineMarkdown(paragraph)}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wider">Topics</div>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <Link
                  key={tag}
                  to={`/stories?tag=${encodeURIComponent(tag)}`}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full hover:bg-cyan hover:text-navy transition-all duration-200 cursor-pointer hover:shadow-md"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Share Section */}
        <SocialShare article={article} />

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-navy mb-8">Related Stories</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map(related => (
                <Link 
                  key={related.id}
                  to={`/article/${related.id}`}
                  className="group"
                >
                  <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition border border-gray-100">
                    <img 
                      src={related.featuredImage} 
                      alt={related.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="p-4">
                      <h4 className="font-bold text-navy group-hover:text-cyan transition line-clamp-2">
                        {related.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
