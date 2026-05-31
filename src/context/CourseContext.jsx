import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const CourseContext = createContext();

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5500/api';

export function CourseProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_BASE}/courses/get-courses`);
      // Filter non-archived for public view
      const active = (res.data.data || []).filter(c => !c.isArchived);
      setCourses(active);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const getCourseBySlug = async (slug) => {
    try {
      const res = await axios.get(`${API_BASE}/courses/${slug}`);
      return res.data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Course not found');
    }
  };

  const submitRegistration = async (formData) => {
    try {
      const res = await axios.post(`${API_BASE}/registrations/create`, formData);
      return res.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Registration failed');
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <CourseContext.Provider value={{
      courses,
      loading,
      error,
      fetchCourses,
      getCourseBySlug,
      submitRegistration
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  return useContext(CourseContext);
}
