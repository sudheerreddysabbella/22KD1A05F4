import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUrl, updateUrl } from "../utils/storage";

export default function RedirectPage() {
  const { shortCode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const data = getUrl(shortCode);

    if (!data) {
      alert("Invalid or expired link");
      navigate("/");
      return;
    }

    // Check expiry
    if (data.expiresAt && new Date(data.expiresAt) < new Date()) {
      alert("Link expired!");
      navigate("/");
      return;
    }

    // Log click
    const click = {
      timestamp: new Date().toISOString(),
      referrer: document.referrer || "Direct",
      location: "Unknown", // later we can add geo-lookup
    };

    updateUrl(shortCode, {
      ...data,
      clickCount: (data.clickCount || 0) + 1,
      clicks: [...(data.clicks || []), click],
    });

    // Redirect
    window.location.href = data.originalUrl;
  }, [shortCode, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-lg">Redirecting...</p>
    </div>
  );
}
