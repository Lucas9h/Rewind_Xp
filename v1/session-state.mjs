const key = 'rewind-v1-session';

export function readSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

export function saveSession(state) {
  try {
    sessionStorage.setItem(key, JSON.stringify(state));
  } catch {
    // The session still works when browser storage is unavailable.
  }
}
