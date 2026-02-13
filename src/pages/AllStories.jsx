import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import postsData from '../data/posts.json';

export default function AllStories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setPosts(postsData);
    
    // Extract unique categories
    const uniqueCategories = ['All', ...new Set(postsData.map(post => post.category))];
    setCategories(uniqueCategories);

    // Check for tag in URL params
    const tagParam = searchParams.get('tag');
    if (tagParam) {
      setSearchQuery(tagParam);
      applyFilters('All', tagParam);
    } else {
      setFilteredPosts(postsData);
    }
  }, [searchParams]);

  const applyFilters = (category = selectedCategory, search = searchQuery) => {
    let filtered = posts;

    // Filter by category
    if (category !== 'All') {
      filtered = filtered.filter(post => post.category === category);
    }

    // Filter by search query
    if (search.trim()) {
      const query = search.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.subtitle.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    setFilteredPosts(filtered);
  };

  const filterByCategory = (category) => {
    setSelectedCategory(category);
    applyFilters(category, searchQuery);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    applyFilters(selectedCategory, query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-navy to-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">All Stories</h1>
          <p className="text-xl text-gray-300">
            Browse our collection of inspiring achievement stories
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-2xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search stories by title, person, or topic..."
                className="w-full px-6 py-4 pr-12 rounded-full border-2 border-gray-200 focus:border-cyan focus:outline-none text-lg"
              />
              <svg className="absolute right-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => filterByCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-cyan text-navy shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-600">
              Showing <span className="font-bold text-navy">{filteredPosts.length}</span> {filteredPosts.length === 1 ? 'story' : 'stories'}
            </div>
            {(searchQuery || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setFilteredPosts(posts);
                }}
                className="text-cyan hover:text-cyan/80 font-semibold flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
              <ArticleCard key={post.id} article={post} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No stories found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
