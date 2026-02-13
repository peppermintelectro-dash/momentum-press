export default function Testimonials() {
  const testimonials = [
    {
      quote: "Being featured by Momentum Press was a game-changer. My LinkedIn blew up with opportunities I never expected.",
      author: "Sarah Chen",
      role: "Record-Breaking Sales Leader",
      school: "UCLA",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
    },
    {
      quote: "The article gave me instant credibility. Coaches and brands started reaching out the same week it published.",
      author: "Tyler Nakamura",
      role: "D1 Wrestler & Entrepreneur",
      school: "Stanford",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400"
    },
    {
      quote: "I showed the feature to my team and recruits. It's the best marketing asset I could ask for. Professional and authentic.",
      author: "Jordan Williams",
      role: "Regional Team Builder",
      school: "Michigan",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-cyan text-sm font-bold uppercase tracking-widest mb-3">Impact Stories</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy mb-4">
            What Our Featured <span className="text-cyan">Leaders Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Being featured isn't just recognition—it's a career catalyst
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 transform"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <svg className="w-12 h-12 text-cyan/20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-cyan"
                />
                <div>
                  <p className="font-bold text-navy">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-gray-500 mt-1">{testimonial.school}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-cyan mb-1">94%</div>
            <div className="text-sm text-gray-600">Report career growth</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-cyan mb-1">3.2x</div>
            <div className="text-sm text-gray-600">More LinkedIn views</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-cyan mb-1">127</div>
            <div className="text-sm text-gray-600">Avg. new connections</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-cyan mb-1">48hr</div>
            <div className="text-sm text-gray-600">Publish turnaround</div>
          </div>
        </div>
      </div>
    </section>
  );
}
