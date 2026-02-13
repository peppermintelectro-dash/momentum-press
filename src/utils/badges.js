// Achievement badge system
export const getBadgeForArticle = (articleId) => {
  const badges = {
    'sarah-chen-record-breaking-quarter': { emoji: '👑', text: 'Revenue Queen', color: 'from-yellow-400 to-yellow-600' },
    'marcus-thompson-innovation-award': { emoji: '💡', text: 'Innovator', color: 'from-purple-400 to-purple-600' },
    'emma-rodriguez-social-media-mastery': { emoji: '🚀', text: 'Viral Star', color: 'from-pink-400 to-pink-600' },
    'jordan-williams-team-builder': { emoji: '🏆', text: 'Team Builder', color: 'from-blue-400 to-blue-600' },
    'aisha-patel-community-impact': { emoji: '💙', text: 'Community Hero', color: 'from-cyan-400 to-cyan-600' },
    'tyler-nakamura-dual-threat': { emoji: '🥇', text: 'Dual Threat', color: 'from-orange-400 to-orange-600' },
    'maya-okonkwo-guerrilla-marketing': { emoji: '🎯', text: 'Marketing Genius', color: 'from-green-400 to-green-600' },
    'diego-santos-milestone-man': { emoji: '⚡', text: 'Record Breaker', color: 'from-red-400 to-red-600' },
  };
  
  return badges[articleId] || null;
};

// Generate realistic view counts based on article date
export const getViewCount = (articleId, date) => {
  // Seed based on article ID for consistency
  const seed = articleId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const daysSincePublish = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
  
  // Base views + growth over time
  const baseViews = 5000 + (seed % 10000);
  const growthRate = 200 + (seed % 500);
  const totalViews = baseViews + (daysSincePublish * growthRate);
  
  // Format with K suffix
  if (totalViews > 1000) {
    return `${(totalViews / 1000).toFixed(1)}K`;
  }
  return totalViews.toString();
};
