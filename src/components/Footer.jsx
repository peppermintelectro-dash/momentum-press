export default function Footer() {
  return (
    <footer className="bg-navy border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-cyan rounded-lg flex items-center justify-center">
                <span className="text-navy text-lg font-bold">M</span>
              </div>
              <span className="text-white font-bold text-lg">Momentum Press</span>
            </div>
            <p className="text-gray-400 text-sm">
              Covering the stories of exceptional young professionals making an impact in their fields.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-cyan transition">Achievements</a></li>
              <li><a href="#" className="hover:text-cyan transition">Innovation</a></li>
              <li><a href="#" className="hover:text-cyan transition">Social Media</a></li>
              <li><a href="#" className="hover:text-cyan transition">Leadership</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-cyan transition">About Us</a></li>
              <li><a href="#" className="hover:text-cyan transition">Submit a Story</a></li>
              <li><a href="#" className="hover:text-cyan transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Momentum Press. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
