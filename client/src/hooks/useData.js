import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export function useStats(refreshInterval = 10000) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      const [overview, timeline, commands] = await Promise.all([
        axios.get('/api/stats/overview'),
        axios.get('/api/stats/timeline'),
        axios.get('/api/stats/commands'),
      ]);
      setStats({ overview: overview.data, timeline: timeline.data, commands: commands.data });
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchStats, refreshInterval]);

  return { stats, loading, error, refetch: fetchStats };
}

export function useLiveEvents(refreshInterval = 3000) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get('/api/events/live');
        setEvents(res.data);
      } catch {}
    };
    fetch();
    const interval = setInterval(fetch, refreshInterval);
    return () => clearInterval(interval);
  }, [refreshInterval]);

  return events;
}

export function useSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const fetch = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await axios.get('/api/sessions', { params });
      setSessions(res.data.sessions);
      setTotal(res.data.total);
    } catch {} finally { setLoading(false); }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);
  return { sessions, loading, total, refetch: fetch };
}

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const fetch = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await axios.get('/api/events', { params });
      setEvents(res.data.events);
      setTotal(res.data.total);
    } catch {} finally { setLoading(false); }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);
  return { events, loading, total, refetch: fetch };
}
