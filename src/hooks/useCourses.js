import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchCourses } from '../services/courseApi';

export default function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const requestId = useRef(0);

  const loadCourses = useCallback(async (refresh = false, simulateError = false) => {
    const id = ++requestId.current;

    setLoading(!refresh);
    setRefreshing(refresh);
    setError('');

    try {
      const [result] = await Promise.all([
        fetchCourses(simulateError),
        new Promise(resolve => setTimeout(resolve, 1200)),
      ]);

      if (id === requestId.current) {
        setCourses(result);
      }
    } catch (err) {
      if (id === requestId.current) {
        setError(err.message);
      }
    } finally {
      if (id === requestId.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    loadCourses();

    return () => {
      requestId.current += 1;
    };
  }, [loadCourses]);

  return { courses, loading, refreshing, error, loadCourses };
}