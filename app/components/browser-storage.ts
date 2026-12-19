type StorageName = "localStorage" | "sessionStorage";

function storage(name: StorageName): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window[name];
  } catch {
    return null;
  }
}

function safeStorage(name: StorageName) {
  return {
    getItem(key: string) {
      try { return storage(name)?.getItem(key) ?? null; } catch { return null; }
    },
    setItem(key: string, value: string) {
      try { storage(name)?.setItem(key, value); } catch { /* Preferences remain usable for the current page. */ }
    },
    removeItem(key: string) {
      try { storage(name)?.removeItem(key); } catch { /* A blocked store must never break navigation or forms. */ }
    },
  };
}

export const safeLocalStorage = safeStorage("localStorage");
export const safeSessionStorage = safeStorage("sessionStorage");
