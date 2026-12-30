"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [countdownTarget, setCountdownTarget] = useState("");
  const [liveStreamUrl, setLiveStreamUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        setCountdownTarget(d.countdownTarget || "");
        setLiveStreamUrl(d.liveStreamUrl || "");
      })
      .catch(() => {});
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, countdownTarget, liveStreamUrl }),
      });
      if (res.ok) {
        setAuthenticated(true);
        setMessage("Logged in successfully!");
      } else {
        setMessage("Invalid password");
      }
    } catch {
      setMessage("Error connecting to server");
    }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, countdownTarget, liveStreamUrl }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Settings saved successfully!");
      } else {
        setMessage(data.error || "Error saving settings");
      }
    } catch {
      setMessage("Error connecting to server");
    }
    setLoading(false);
  };

  const handleResetCountdown = () => {
    setCountdownTarget("");
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="bg-[#1E293B] rounded-2xl p-8 border border-[#2a3a4e] max-w-md w-full">
          <h1 className="text-2xl font-bold text-white mb-2">Admin Panel</h1>
          <p className="text-gray-400 text-sm mb-6">CCN Christ&apos;s Calvary</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-gray-300 text-sm mb-1 block">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                placeholder="Enter admin password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors text-sm disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          {message && (
            <p className={`mt-4 text-sm ${message.includes("Invalid") || message.includes("Error") ? "text-red-400" : "text-green-400"}`}>
              {message}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <p className="text-gray-400 text-sm">CCN Christ&apos;s Calvary — Manage Live Services</p>
          </div>
          <a href="/" className="text-blue-400 hover:text-blue-300 text-sm transition-colors">
            ← Back to site
          </a>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Countdown Section */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#2a3a4e]">
            <h2 className="text-lg font-semibold text-white mb-4">Countdown Timer</h2>
            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm mb-1 block">
                  Next Live Service Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={countdownTarget}
                  onChange={(e) => setCountdownTarget(e.target.value)}
                  className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Set the date and time for the next live service. The countdown will show on the homepage.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetCountdown}
                className="bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-red-600/30"
              >
                Reset Countdown
              </button>
            </div>
          </div>

          {/* Live Stream Section */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#2a3a4e]">
            <h2 className="text-lg font-semibold text-white mb-4">Live Stream</h2>
            <div>
              <label className="text-gray-300 text-sm mb-1 block">
                Live Stream Embed URL
              </label>
              <input
                type="url"
                value={liveStreamUrl}
                onChange={(e) => setLiveStreamUrl(e.target.value)}
                placeholder="https://www.youtube.com/embed/VIDEO_ID"
                className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
              />
              <p className="text-gray-500 text-xs mt-1">
                Paste the YouTube embed URL or any iframe-compatible video URL. Leave empty to hide the live stream section.
              </p>
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors text-sm disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Settings"}
          </button>
        </form>

        {message && (
          <p className={`mt-4 text-sm text-center ${message.includes("Error") ? "text-red-400" : "text-green-400"}`}>
            {message}
          </p>
        )}

        {/* Instructions */}
        <div className="mt-8 bg-[#1E293B] rounded-2xl p-6 border border-[#2a3a4e]">
          <h3 className="text-white font-semibold mb-3">How to use</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>• <strong className="text-gray-300">Set Countdown:</strong> Enter the date and time of the next live service. The countdown timer will appear on the homepage.</li>
            <li>• <strong className="text-gray-300">Reset Countdown:</strong> Click &quot;Reset Countdown&quot; then &quot;Save Settings&quot; to remove the countdown.</li>
            <li>• <strong className="text-gray-300">Live Stream:</strong> Paste a YouTube embed URL (e.g., https://www.youtube.com/embed/VIDEO_ID) to show a live stream on the homepage.</li>
            <li>• <strong className="text-gray-300">Remove Stream:</strong> Clear the URL field and save to hide the live stream.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
