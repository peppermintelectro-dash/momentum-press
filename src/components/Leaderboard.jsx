import { useState } from 'react';
import { Link } from 'react-router-dom';

const leaderboardData = [
  { id: 'diego-santos-milestone-man', name: 'Diego Santos', achievement: '$200K Lifetime Sales', metric: '$200,000', category: 'Revenue', school: 'Florida State', badge: '👑' },
  { id: 'sarah-chen-record-breaking-quarter', name: 'Sarah Chen', achievement: '$147K in Q1', metric: '$147,000', category: 'Revenue', school: 'UCLA', badge: '⚡' },
  { id: 'tyler-nakamura-dual-threat', name: 'Tyler Nakamura', achievement: '$93K + D1 Wrestler', metric: '$93,000', category: 'Dual Threat', school: 'Stanford', badge: '🥇' },
  { id: 'emma-rodriguez-social-media-mastery', name: 'Emma Rodriguez', achievement: '500K TikTok Followers', metric: '500K', category: 'Social Media', school: 'Arizona State', badge: '🚀' },
  { id: 'jordan-williams-team-builder', name: 'Jordan Williams', achievement: '42-Person Team Built', metric: '42 Reps', category: 'Leadership', school: 'Michigan', badge: '🏆' },
  { id: 'aisha-patel-community-impact', name: 'Aisha Patel', achievement: '12K Athletes Served', metric: '12,000', category: 'Impact', school: 'Howard', badge: '💙' },
  { id: 'marcus-thompson-innovation-award', name: 'Marcus Thompson', achievement: '400% Efficiency Gain', metric: '400%', category: 'Innovation', school: 'Georgia Tech', badge: '💡' },
  { id: 'maya-okonkwo-guerrilla-marketing', name: 'Maya Okonkwo', achievement: '2.8M Impressions / $47', metric: '2.8M', category: 'Marketing', school: 'NYU', badge: '🎯' },
];

export default function Leaderboard() {
  const [sortBy, setSortBy] = useState('featured');

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-cyan text-sm font-bold uppercase tracking-widest mb-3">Hall of Fame</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy mb-4">
            Top Performers <span className="text-cyan">This Quarter</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The elite athletes and innovators setting new standards of excellence
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Leaderboard Header */}
          <div className="bg-gradient-to-r from-navy to-gray-900 px-8 py-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-cyan/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Elite 8 Rankings</h3>
                <p className="text-gray-400 text-sm">Updated daily</p>
              </div>
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="divide-y divide-gray-100">
            {leaderboardData.map((person, index) => (
              <Link 
                key={person.id}
                to={`/article/${person.id}`}
                className="group block px-8 py-6 hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-6">
                  {/* Rank */}
                  <div className="flex-shrink-0">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-xl ${
                      index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                      index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white' :
                      index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
                      'bg-gray-100 text-navy'
                    }`}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-grow">
                    <div className="flex items-center space-x-3 mb-1">
                      <h4 className="text-lg font-bold text-navy group-hover:text-cyan transition">
                        {person.name}
                      </h4>
                      <span className="text-2xl">{person.badge}</span>
                      <span className="px-3 py-1 bg-cyan/10 text-cyan text-xs font-bold rounded-full uppercase">
                        {person.category}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{person.achievement}</p>
                    <p className="text-gray-500 text-xs mt-1">{person.school}</p>
                  </div>

                  {/* Metric */}
                  <div className="flex-shrink-0 text-right">
                    <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-400">
                      {person.metric}
                    </div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">
                      Total Impact
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-cyan group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Rankings updated based on verified performance metrics • Last updated: Feb 13, 2026
          </p>
        </div>
      </div>
    </section>
  );
}
