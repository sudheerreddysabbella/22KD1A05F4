// Save to localStorage
export function saveUrl(shortCode, data) {
  const stored = JSON.parse(localStorage.getItem("shortUrls") || "{}");
  stored[shortCode] = data;
  localStorage.setItem("shortUrls", JSON.stringify(stored));
}

// Get all
export function getAllUrls() {
  return JSON.parse(localStorage.getItem("shortUrls") || "{}");
}

// Get one
export function getUrl(shortCode) {
  const all = getAllUrls();
  return all[shortCode];
}

// Update existing (for clicks etc.)
export function updateUrl(shortCode, updates) {
  const all = getAllUrls();
  if (all[shortCode]) {
    all[shortCode] = { ...all[shortCode], ...updates };
    localStorage.setItem("shortUrls", JSON.stringify(all));
  }
}
