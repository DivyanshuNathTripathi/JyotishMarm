"use client";
import { useCallback, useSyncExternalStore } from "react";

const KEY = "jm_lang";
const listeners = new Set();
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const read = () => (typeof window !== "undefined" && window.localStorage.getItem(KEY) === "hi" ? "hi" : "en");

/** Report language ("en" or "hi"), remembered in this browser. */
export function useLang() {
  const lang = useSyncExternalStore(subscribe, read, () => "en");
  const setLang = useCallback((value) => {
    window.localStorage.setItem(KEY, value);
    listeners.forEach((fn) => fn());
  }, []);
  return [lang, setLang];
}
