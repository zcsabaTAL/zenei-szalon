import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length(): number {
      return store.size;
    },
    clear(): void {
      store.clear();
    },
    getItem(key: string): string | null {
      return store.has(key) ? (store.get(key) ?? null) : null;
    },
    key(index: number): string | null {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string): void {
      store.delete(key);
    },
    setItem(key: string, value: string): void {
      store.set(String(key), String(value));
    },
  };
}

function ensureWorkingLocalStorage(): void {
  let needsShim = false;
  try {
    needsShim =
      typeof window !== 'undefined' &&
      (typeof window.localStorage === 'undefined' ||
        typeof window.localStorage?.clear !== 'function' ||
        typeof window.localStorage?.getItem !== 'function');
  } catch {
    needsShim = true;
  }

  if (needsShim && typeof window !== 'undefined') {
    const memoryStorage = createMemoryStorage();
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      writable: true,
    });
  }
}

ensureWorkingLocalStorage();

if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'scrollTo', {
    value: () => {},
    configurable: true,
    writable: true,
  });
}

afterEach(() => {
  cleanup();
  if (typeof window !== 'undefined' && window.location.hash) {
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
  }
  if (typeof document !== 'undefined') {
    document.title = 'Zenei Szalon';
  }
});
