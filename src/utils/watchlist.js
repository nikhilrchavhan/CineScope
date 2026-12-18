
const STORAGE_KEY = 'cinescope-watchlist'

export function getWatchlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export function saveWatchlist(movies) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies))
}
