import { Link } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';

const features = [
  { icon: '🌸', title: 'Expert Instructors', desc: 'Learn from certified K-Beauty professionals with years of industry experience.' },
  { icon: '💄', title: 'Hands-On Training', desc: 'Practice with real products and clients in our fully-equipped studio space.' },
  { icon: '📜', title: 'Certified Programs', desc: 'Earn industry-recognized certificates to boost your beauty career.' },
  { icon: '🎓', title: 'Flexible Schedule', desc: 'Choose from morning, evening, and weekend class options to fit your life.' },
];

export default function HomePage() {
  const { courses, loading } = useCourses();

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-white via-rose-50 to-pink-50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-0 w-96 h-96 bg-rose-100 rounded-full opacity-40 blur-3xl translate-x-1/3" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-pink-100 rounded-full opacity-40 blur-2xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span>
              Now enrolling for 2025
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Master the Art of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
                K-Beauty
              </span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8 font-light">
              Professional training in Korean skincare, makeup artistry, and beauty techniques. Transform your passion into a thriving career.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/courses"
                className="px-7 py-3.5 bg-rose-500 text-white font-medium rounded-full hover:bg-rose-600 transition-colors shadow-md shadow-rose-200"
              >
                Explore Courses
              </Link>
              <Link
                to="/register"
                className="px-7 py-3.5 bg-white text-gray-700 font-medium rounded-full hover:bg-rose-50 transition-colors border border-gray-200"
              >
                Enroll Now →
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {[['500+', 'Graduates'], ['15+', 'Courses'], ['98%', 'Satisfaction']].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-2xl font-bold text-gray-800">{num}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">Why K Beauty Academy?</h2>
            <p className="text-gray-500">Everything you need to launch your beauty career</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="p-6 rounded-2xl bg-gray-50 hover:bg-rose-50 transition-colors group">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-rose-700">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-2">Popular Courses</h2>
              <p className="text-gray-500">Handpicked programs to start your K-Beauty journey</p>
            </div>
            <Link to="/courses" className="text-rose-500 text-sm font-medium hover:underline hidden sm:block">
              View all →
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : courses.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-3">🌸</div>
              <p>Courses coming soon. Check back later!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.slice(0, 3).map(course => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <Link to="/courses" className="text-rose-500 text-sm font-medium">View all courses →</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-rose-500 to-pink-400">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Begin Your Beauty Journey?
          </h2>
          <p className="text-rose-100 text-lg mb-8">
            Join hundreds of students who have transformed their passion into a profession.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-rose-600 font-semibold rounded-full hover:bg-rose-50 transition-colors shadow-lg"
          >
            Register Today
          </Link>
        </div>
      </section>
    </div>
  );
}
