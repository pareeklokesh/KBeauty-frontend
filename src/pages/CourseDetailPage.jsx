import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import LoadingSpinner from '../components/LoadingSpinner';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5500';

export default function CourseDetailPage() {
  const { slug } = useParams();
  const { getCourseBySlug } = useCourses();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const data = await getCourseBySlug(slug);
        setCourse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'TBD';

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="min-h-screen flex items-center justify-center flex-col gap-4">
      <div className="text-4xl">⚠️</div>
      <p className="text-gray-500">{error}</p>
      <Link to="/courses" className="text-rose-500 hover:underline text-sm">← Back to courses</Link>
    </div>
  );

  const images = course.images || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/courses" className="text-sm text-gray-500 hover:text-rose-500 flex items-center gap-1.5 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Courses
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            {images.length > 0 ? (
              <div>
                <div className="rounded-2xl overflow-hidden bg-rose-50 h-72 md:h-96">
                  <img
                    src={`${API_BASE}/uploads/${images[activeImg]}`}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {images.length > 1 && (
                  <div className="flex gap-2 mt-3">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          i === activeImg ? 'border-rose-400 shadow-md' : 'border-gray-200 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={`${API_BASE}/uploads/${img}`} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-pink-100 h-72 flex items-center justify-center">
                <span className="text-6xl">✨</span>
              </div>
            )}

            {/* Title */}
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-3">{course.title}</h1>
              <p className="text-gray-600 leading-relaxed text-base">{course.description}</p>
            </div>

            {/* Syllabus */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-display text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-rose-400">📋</span> Syllabus
              </h2>
              <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
                {course.syllabus}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Info Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wider">Course Details</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Duration</div>
                    <div className="text-sm text-gray-700 font-semibold mt-0.5">{course.duration}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Start Date</div>
                    <div className="text-sm text-gray-700 font-semibold mt-0.5">{formatDate(course.startDate)}</div>
                  </div>
                </div>

                {course.prerequisites && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-medium">Prerequisites</div>
                      <div className="text-sm text-gray-700 mt-0.5">{course.prerequisites}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Enroll CTA */}
            <div className="bg-gradient-to-br from-rose-500 to-pink-400 rounded-2xl p-6 text-white">
              <h3 className="font-display text-xl font-semibold mb-2">Ready to Enroll?</h3>
              <p className="text-rose-100 text-sm mb-4">Start your K-Beauty journey with this course today.</p>
              <Link
                to={`/register?course=${course._id}`}
                className="block text-center bg-white text-rose-600 font-semibold py-3 rounded-xl hover:bg-rose-50 transition-colors"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
