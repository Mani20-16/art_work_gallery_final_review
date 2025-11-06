import { useState, useEffect, useCallback } from "react";

export default function useFetch(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      setData(result);
    } catch (err) {
      setError(err.message || "Error");
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    reload();
    // eslint-disable-next-line
  }, deps);

  return { data, loading, error, reload, setData };
}
