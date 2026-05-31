import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';

export default function RegisterPage() {
  const { courses, loading: coursesLoading, submitRegistration } = useCourses();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get('course');

  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (preselected && courses.length > 0) {
      const found = courses.find(c => c._id === preselected);
      if (found) setSelectedCourses([preselected]);
    }
  }, [preselected, courses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const toggleCourse = (id) => {
    setSelectedCourses(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
    if (errors.courses) setErrors(prev => ({ ...prev, courses: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (selectedCourses.length === 0) errs.courses = 'Please select at least one course';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      await submitRegistration({ ...form, selectedCourses });
      navigate('/success');
    } catch (err) {
      toast.error(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-2">Enroll Today</h1>
          <p className="text-gray-500">Fill in your details and choose the courses you want to join</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Details */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-5 flex items-center gap-2">
              <span className="w-6 h-6 bg-rose-100 text-rose-600 rounded-full text-xs flex items-center justify-center font-bold">1</span>
              Personal Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all ${
                    errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-rose-300'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all ${
                    errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-rose-300'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (000) 000-0000"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all ${
                    errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-rose-300'
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Course Selection */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-rose-100 text-rose-600 rounded-full text-xs flex items-center justify-center font-bold">2</span>
              Select Courses *
            </h2>
            <p className="text-xs text-gray-400 mb-5 ml-8">You can select one or more courses</p>

            {errors.courses && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
                {errors.courses}
              </div>
            )}

            {coursesLoading ? (
              <LoadingSpinner size="sm" />
            ) : courses.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No courses available at the moment.</p>
            ) : (
              <div className="space-y-3">
                {courses.map(course => {
                  const isSelected = selectedCourses.includes(course._id);
                  return (
                    <button
                      type="button"
                      key={course._id}
                      onClick={() => toggleCourse(course._id)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-4 ${
                        isSelected
                          ? 'border-rose-400 bg-rose-50'
                          : 'border-gray-200 hover:border-rose-200 hover:bg-rose-50/30'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                        isSelected ? 'bg-rose-500 border-rose-500' : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className={`text-sm font-semibold ${isSelected ? 'text-rose-700' : 'text-gray-800'}`}>
                            {course.title}
                          </h3>
                          <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">{course.duration}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">{course.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {selectedCourses.length > 0 && (
              <div className="mt-4 p-3 bg-rose-50 rounded-xl">
                <p className="text-xs text-rose-600 font-medium">
                  {selectedCourses.length} course{selectedCourses.length > 1 ? 's' : ''} selected
                </p>
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-rose-500 text-white font-semibold rounded-xl hover:bg-rose-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-md shadow-rose-200 text-base"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Submitting...
              </span>
            ) : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
}
