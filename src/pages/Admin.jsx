import { useState } from 'react';

export default function Admin() {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    category: 'Achievement',
    featuredImage: '',
    content: '',
    tags: '',
    author: 'Momentum Press Team',
    featured: false
  });

  const [jsonOutput, setJsonOutput] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const generateId = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 50);
  };

  const generateJSON = (e) => {
    e.preventDefault();
    
    const post = {
      id: generateId(formData.title),
      title: formData.title,
      subtitle: formData.subtitle,
      author: formData.author,
      date: new Date().toISOString().split('T')[0],
      category: formData.category,
      featuredImage: formData.featuredImage,
      content: formData.content,
      tags: formData.tags.split(',').map(tag => tag.trim()),
      featured: formData.featured
    };

    setJsonOutput(JSON.stringify(post, null, 2));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonOutput);
    alert('JSON copied to clipboard! Add it to src/data/posts.json');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Admin Panel</h1>
          <p className="text-gray-600 mb-8">Create a new story post</p>

          <form onSubmit={generateJSON} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                placeholder="e.g., Sarah Chen Shatters Sales Records"
              />
            </div>

            {/* Subtitle */}
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Subtitle *
              </label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                placeholder="e.g., Top intern drives $147K in revenue"
              />
            </div>

            {/* Category & Featured Image */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                >
                  <option value="Achievement">Achievement</option>
                  <option value="Innovation">Innovation</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Impact">Impact</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Featured Image URL *
                </label>
                <input
                  type="url"
                  name="featuredImage"
                  value={formData.featuredImage}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Article Content *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows={15}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent font-mono text-sm"
                placeholder="Write the full article content here... Use **bold** for section headers. Separate paragraphs with double line breaks."
              />
              <p className="text-xs text-gray-500 mt-2">
                Tip: Use **Header** for bold section titles. Separate paragraphs with blank lines.
              </p>
            </div>

            {/* Tags & Author */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Tags (comma-separated) *
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  placeholder="Sales, Record, Q1 2026, UCLA"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Author
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                />
              </div>
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="w-5 h-5 text-cyan rounded focus:ring-cyan"
              />
              <label className="ml-3 text-sm font-semibold text-navy">
                Mark as Featured Story (appears on homepage hero)
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full px-8 py-4 bg-cyan text-navy font-bold rounded-lg hover:bg-cyan/90 transition shadow-lg"
            >
              Generate JSON
            </button>
          </form>

          {/* JSON Output */}
          {jsonOutput && (
            <div className="mt-8 p-6 bg-gray-900 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-semibold">Generated JSON</h3>
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-cyan text-navy font-semibold rounded hover:bg-cyan/90 transition"
                >
                  Copy to Clipboard
                </button>
              </div>
              <pre className="text-green-400 text-sm overflow-x-auto">
                {jsonOutput}
              </pre>
              <p className="text-gray-400 text-sm mt-4">
                📋 Next steps: Copy this JSON and add it to <code className="bg-gray-800 px-2 py-1 rounded">src/data/posts.json</code>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
