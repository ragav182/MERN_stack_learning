import { useEffect, useState } from "react";
import API from "./api";

export default function useManagementResource(endpoint, label) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    API.get(endpoint)
      .then((response) => { if (active) setItems(response.data.data || []); })
      .catch((requestError) => { if (active) setError(requestError.response?.data?.message || `Could not load ${label}.`); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [endpoint, label]);

  async function save(payload, id) {
    setError("");
    setSuccess("");
    try {
      const response = id ? await API.put(`${endpoint}/${id}`, payload) : await API.post(endpoint, payload);
      const saved = response.data.data;
      setItems((current) => id ? current.map((item) => item._id === id ? saved : item) : [saved, ...current]);
      setSuccess(`${label.slice(0, -1)} ${id ? "updated" : "created"} successfully.`);
      return saved;
    } catch (requestError) {
      setError(requestError.response?.data?.message || `Could not save ${label.slice(0, -1)}.`);
      return null;
    }
  }

  async function remove(id) {
    setError("");
    setSuccess("");
    try {
      await API.delete(`${endpoint}/${id}`);
      setItems((current) => current.filter((item) => item._id !== id));
      setSuccess(`${label.slice(0, -1)} deleted successfully.`);
      return true;
    } catch (requestError) {
      setError(requestError.response?.data?.message || `Could not delete ${label.slice(0, -1)}.`);
      return false;
    }
  }

  return { items, setItems, loading, error, success, setError, setSuccess, save, remove };
}
