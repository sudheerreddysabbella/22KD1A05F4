// Generate random shortcode if user didn’t provide one
export function generateShortCode(len = 8) {
  return Math.random().toString(36).substring(2, 2 + len);
}

// Basic URL validation
export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Check if URL is reachable (client-side fetch)
export async function checkUrlReachable(url) {
  try {
    const res = await fetch(url, { method: "HEAD", mode: "no-cors" });
    return true; // no-cors prevents status check, but we treat as okay
  } catch {
    return false;
  }
}
