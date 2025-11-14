import { useState, useEffect } from "react";

/**
 * Custom hook untuk fetch data dari JSON Server
 * @param {string} endpoint - Endpoint yang akan di-fetch (contoh: 'profile', 'projects')
 * @returns {object} { data, loading, error, refetch }
 */
const useData = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Ganti dengan URL JSON Server Anda
      // Default: http://localhost:3000
      const response = await fetch(`http://localhost:3000/${endpoint}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (endpoint) {
      fetchData();
    }
  }, [endpoint]);

  // Function to manually refetch data
  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

export default useData;
