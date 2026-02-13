import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to an API
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-navy via-gray-900 to-navy relative overflow-hidden">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, #00D9FF 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan/20 rounded-full mb-6">
          <svg className="w-8 h-8 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
          </svg>
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Never Miss a <span className="text-cyan">Success Story</span>
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Get weekly updates on the athletes and innovators making waves. Join 10,000+ readers who stay inspired.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-full text-navy font-medium focus:outline-none focus:ring-4 focus:ring-cyan/30"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-cyan text-navy font-bold rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Subscribe →
              </button>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              ✓ Free forever • ✓ Unsubscribe anytime • ✓ No spam, ever
            </p>
          </form>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="bg-cyan/20 border border-cyan rounded-2xl p-6">
              <p className="text-cyan font-bold text-lg">🎉 You're in!</p>
              <p className="text-white text-sm mt-2">Check your inbox for a confirmation email.</p>
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-cyan" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>10,000+ subscribers</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-cyan" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>New stories every Tuesday</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-cyan" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Exclusive interviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
