// localStorage history management

const STORAGE_KEY = 'placement_readiness_history';

export function saveAnalysis(analysisData) {
  const history = getHistory();
  
  const newEntry = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...analysisData
  };
  
  history.unshift(newEntry); // Add to beginning
  
  // Keep only last 50 entries
  const trimmedHistory = history.slice(0, 50);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
  
  return newEntry;
}

export function getHistory() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading history:', error);
    return [];
  }
}

export function getHistoryEntry(id) {
  const history = getHistory();
  return history.find(entry => entry.id === id);
}

export function deleteHistoryEntry(id) {
  const history = getHistory();
  const filtered = history.filter(entry => entry.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getLatestEntry() {
  const history = getHistory();
  return history.length > 0 ? history[0] : null;
}
