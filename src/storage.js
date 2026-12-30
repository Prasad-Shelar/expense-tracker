import { useEffect, useState } from "react";

export function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

// Like useState, but also saved in the browser
export function useSaved(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

export const rupees = (n) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const today = () => new Date().toLocaleDateString("en-CA");
export const categories = ["Food", "Travel", "Bills", "Shopping", "Health", "Other"];
export const colors = ["#6d5efc", "#12b5a5", "#f59e0b", "#ec4899", "#ef4444", "#64748b"];
