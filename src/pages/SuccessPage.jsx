import { Link } from 'react-router-dom';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">You're Enrolled!</h1>
          <p className="text-gray-500 leading-relaxed mb-2">
            Thank you for registering with K Beauty Academy. We've received your application successfully.
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Our team will be in touch shortly with further details about your selected courses.
          </p>

          <div className="space-y-3">
            <Link
              to="/courses"
              className="block w-full py-3 bg-rose-500 text-white font-medium rounded-xl hover:bg-rose-600 transition-colors"
            >
              Explore More Courses
            </Link>
            <Link
              to="/"
              className="block w-full py-3 bg-gray-50 text-gray-600 font-medium rounded-xl hover:bg-gray-100 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
