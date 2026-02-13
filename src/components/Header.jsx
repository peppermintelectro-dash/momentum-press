import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-navy border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-cyan rounded-lg flex items-center justify-center">
              <span className="text-navy text-2xl font-bold">M</span>
            </div>
            <div>
              <h1 className="text-white text-xl font-bold tracking-tight">Momentum Press</h1>
              <p className="text-gray-400 text-xs">Stories of Tomorrow's Leaders</p>
            </div>
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-300 hover:text-cyan transition">Home</Link>
            <Link to="/stories" className="text-gray-300 hover:text-cyan transition">All Stories</Link>
            <a href="#" className="text-gray-300 hover:text-cyan transition">About</a>
          </nav>

          <button 
            className="md:hidden text-gray-300 hover:text-cyan transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-gray-300 hover:text-cyan transition px-4 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/stories" 
                className="text-gray-300 hover:text-cyan transition px-4 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Stories
              </Link>
              <a 
                href="#" 
                className="text-gray-300 hover:text-cyan transition px-4 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
