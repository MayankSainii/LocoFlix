export const STORAGE_KEYS = Object.freeze({
  myList: 'locoflixMyList',
  theme: 'locoflixTheme',
});

export function readArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function readTheme() {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}
