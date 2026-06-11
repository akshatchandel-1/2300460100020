import { useState, useEffect, useCallback } from "react";
import { fetchNotifications } from "../api";

const WEIGHT = { Placement: 3, Result: 2, Event: 1 };

function prioritySort(list) {
  return [...list].sort((a, b) => {
    const wDiff = (WEIGHT[b.Type] ?? 0) - (WEIGHT[a.Type] ?? 0);
    if (wDiff !== 0) return wDiff;
    return new Date(b.Timestamp.replace(" ", "T")) - new Date(a.Timestamp.replace(" ", "T"));
  });
}

export function useNotifications() {
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");
  const [viewed, setViewed] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("viewed_ids") || "[]"));
    } catch {
      return new Set();
    }
  });

  const load = useCallback(async (type = "") => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications({ limit: 100, notification_type: type });
      setAll(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(filter);
  }, [filter, load]);

  const markViewed = useCallback((id) => {
    setViewed((prev) => {
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem("viewed_ids", JSON.stringify([...next]));
      return next;
    });
  }, []);

  const markAllViewed = useCallback(() => {
    const ids = all.map((n) => n.ID);
    setViewed((prev) => {
      const next = new Set([...prev, ...ids]);
      localStorage.setItem("viewed_ids", JSON.stringify([...next]));
      return next;
    });
  }, [all]);

  const filtered = filter ? all.filter((n) => n.Type === filter) : all;

  return {
    notifications: filtered,
    prioritized: prioritySort(all),
    loading,
    error,
    filter,
    setFilter,
    viewed,
    markViewed,
    markAllViewed,
    refresh: () => load(filter),
  };
}
