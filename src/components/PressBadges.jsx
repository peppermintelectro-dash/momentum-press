export default function PressBadges() {
  const outlets = [
    { name: 'Forbes', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Forbes_logo.svg' },
    { name: 'TechCrunch', text: 'TECHCRUNCH' },
    { name: 'ESPN', text: 'ESPN' },
    { name: 'Business Insider', text: 'BUSINESS INSIDER' },
    { name: 'The Athletic', text: 'THE ATHLETIC' },
  ];

  return (
    <section className="py-16 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest">
            As Featured In
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-40 grayscale hover:opacity-60 transition-opacity duration-300">
          {outlets.map((outlet) => (
            <div 
              key={outlet.name}
              className="flex items-center justify-center h-12"
            >
              {outlet.logo ? (
                <img 
                  src={outlet.logo} 
                  alt={outlet.name}
                  className="h-8 object-contain"
                />
              ) : (
                <span className="text-2xl font-black text-gray-700 tracking-tight">
                  {outlet.text}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
