import { useState, useEffect } from "react";

const useData = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/db.json`);
      if (!res.ok) throw new Error("Failed to fetch data");
      const json = await res.json();
      setData(json[endpoint]);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (endpoint) fetchData();
  }, [endpoint]);

  return { data, loading, error };
};

export default useData;
