"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "stem-lab-lesson-progress-v1";
const CHANGE_EVENT = "stem-lab-lesson-progress-change";
const EMPTY_STORE = {};

let cachedRaw = null;
let cachedParsed = EMPTY_STORE;

function readStore() {
  if (typeof window === "undefined") return EMPTY_STORE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? JSON.parse(raw) : EMPTY_STORE;
    return cachedParsed;
  } catch {
    return EMPTY_STORE;
  }
}

function writeStore(nextStore) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextStore);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedParsed = nextStore;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function subscribe(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useLessonProgressStore() {
  return useSyncExternalStore(subscribe, readStore, () => EMPTY_STORE);
}

export function toggleSectionCompletion(experimentId, sectionId) {
  const current = readStore();
  const prevSections = Array.isArray(current[experimentId])
    ? current[experimentId]
    : [];
  const exists = prevSections.includes(sectionId);
  const nextSections = exists
    ? prevSections.filter((id) => id !== sectionId)
    : [...prevSections, sectionId];

  writeStore({
    ...current,
    [experimentId]: nextSections,
  });
}

export function markSectionCompleted(experimentId, sectionId) {
  const current = readStore();
  const prevSections = Array.isArray(current[experimentId])
    ? current[experimentId]
    : [];
  if (prevSections.includes(sectionId)) return;

  writeStore({
    ...current,
    [experimentId]: [...prevSections, sectionId],
  });
}
