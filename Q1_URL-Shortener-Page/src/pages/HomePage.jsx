import { useState } from "react";
import { isValidUrl, checkUrlReachable, generateShortCode } from "../utils/shortener";
import { saveUrl, getAllUrls } from "../utils/storage";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [urls, setUrls] = useState([
    { original: "", shortcode: "", validity: "", error: "" },
  ]);
  const [loading, setLoading] = useState(false);

  // Add new row (max 5)
  const addRow = () => {
    if (urls.length < 5) {
      setUrls([...urls, { original: "", shortcode: "", validity: "", error: "" }]);
    }
  };

  // Handle input change
  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  // Shorten URLs
  const handleShorten = async () => {
    setLoading(true);
    const updatedUrls = [...urls];

    for (let i = 0; i < urls.length; i++) {
      const { original, shortcode, validity } = urls[i];

      if (!original) {
        updatedUrls[i].error = "URL is required";
        continue;
      }

      if (!isValidUrl(original)) {
        updatedUrls[i].error = "Invalid URL format";
        continue;
      }

      // Check if reachable
      const reachable = await checkUrlReachable(original);
      if (!reachable) {
        updatedUrls[i].error = "URL not reachable";
        continue;
      }

      // Generate short code if not provided
      let code = shortcode || generateShortCode(8);

      // Ensure uniqueness
      const all = getAllUrls();
      while (all[code]) {
        code = generateShortCode(8);
      }

      const createdAt = new Date();
      const expiresAt = validity
        ? new Date(createdAt.getTime() + Number(validity) * 60000)
        : null;

      // Save
      saveUrl(code, {
        originalUrl: original,
        shortCode: code,
        createdAt: createdAt.toISOString(),
        expiresAt: expiresAt ? expiresAt.toISOString() : null,
        clickCount: 0,
        clicks: [],
      });

      updatedUrls[i].error = "";
      updatedUrls[i].shortcode = code;
    }

    setUrls(updatedUrls);
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Local URL Shortener</h1>

      {urls.map((u, i) => (
        <div key={i} className="mb-4 p-4 border rounded-xl shadow-sm">
          <label className="block mb-2 font-medium">Original URL</label>
          <input
            type="text"
            value={u.original}
            onChange={(e) => handleChange(i, "original", e.target.value)}
            placeholder="https://example.com"
            className="w-full p-2 border rounded mb-2"
          />

          <label className="block mb-2">Preferred Shortcode (optional)</label>
          <input
            type="text"
            value={u.shortcode}
            onChange={(e) => handleChange(i, "shortcode", e.target.value)}
            placeholder="e.g. mylink123"
            className="w-full p-2 border rounded mb-2"
          />

          <label className="block mb-2">Validity (minutes, optional)</label>
          <input
            type="number"
            value={u.validity}
            onChange={(e) => handleChange(i, "validity", e.target.value)}
            placeholder="e.g. 30"
            className="w-full p-2 border rounded mb-2"
          />

          {u.error && <p className="text-red-600 text-sm">{u.error}</p>}
          {u.shortcode && !u.error && (
            <p className="text-green-600 text-sm">
              Shortened:{" "}
              <a
                href={`/${u.shortcode}`}
                className="underline text-blue-600"
              >
                http://localhost:3000/{u.shortcode}
              </a>
            </p>
          )}
        </div>
      ))}

      <div className="flex gap-4 mt-4">
        {urls.length < 5 && (
          <button
            onClick={addRow}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            + Add URL
          </button>
        )}
        <button
          onClick={handleShorten}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {loading ? "Shortening..." : "Shorten URLs"}
        </button>
        <Link
          to="/stats"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          View Stats
        </Link>
      </div>
    </div>
  );
}
