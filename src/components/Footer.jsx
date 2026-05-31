import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-rose-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-400 to-pink-300 flex items-center justify-center">
                <span className="text-white text-xs font-bold">K</span>
              </div>
              <span className="font-display text-base font-semibold text-gray-800">K Beauty Academy</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Professional K-Beauty training for aspiring beauty artists. Learn from industry experts.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/courses', 'Courses'], ['/register', 'Register']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-500 hover:text-rose-500 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>📧 hello@kbeautyacademy.com</li>
              <li>📱 +1 (800) 000-0000</li>
              <li>📍 Seoul, South Korea</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-rose-50 mt-8 pt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} K Beauty Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
