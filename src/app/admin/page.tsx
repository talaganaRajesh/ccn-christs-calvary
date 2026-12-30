"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [countdownTarget, setCountdownTarget] = useState("");
  const [liveStreamUrl, setLiveStreamUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [radioStreamUrl, setRadioStreamUrl] = useState("");
  const [radioThumbnailUrl, setRadioThumbnailUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        setCountdownTarget(d.countdownTarget || "");
        setLiveStreamUrl(d.liveStreamUrl || "");
        setThumbnailUrl(d.thumbnailUrl || "");
        setRadioStreamUrl(d.radioStreamUrl || "");
        setRadioThumbnailUrl(d.radioThumbnailUrl || "");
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
        body: JSON.stringify({ password, countdownTarget, liveStreamUrl, thumbnailUrl, radioStreamUrl, radioThumbnailUrl }),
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
        body: JSON.stringify({ password, countdownTarget, liveStreamUrl, thumbnailUrl, radioStreamUrl, radioThumbnailUrl }),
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
            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm mb-1 block">
                  Live Stream URL (iframe embed or HLS)
                </label>
                <input
                  type="url"
                  value={liveStreamUrl}
                  onChange={(e) => setLiveStreamUrl(e.target.value)}
                  placeholder="https://www.youtube.com/embed/VIDEO_ID  or  https://.../stream.m3u8"
                  className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Paste a YouTube embed URL, any iframe-compatible video URL, or an
                  HLS stream link ending in <code className="text-gray-300">.m3u8</code> — the
                  player is picked automatically from the URL. Leave empty to hide the live stream.
                </p>
              </div>
              <div>
                <label className="text-gray-300 text-sm mb-1 block">
                  Thumbnail URL (.webp / image)
                </label>
                <input
                  type="url"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://.../thumbnail.webp"
                  className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Paste a link to the live-service thumbnail (.webp or any image). It shows as
                  the poster with a play button; visitors click it to start the stream.
                </p>
                {thumbnailUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumbnailUrl}
                    alt="Thumbnail preview"
                    className="mt-3 w-full max-w-xs rounded-lg border border-[#334155]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* CCN Radio Section */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#2a3a4e]">
            <h2 className="text-lg font-semibold text-white mb-4">CCN Radio</h2>
            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm mb-1 block">
                  Radio Stream URL (iframe embed or HLS)
                </label>
                <input
                  type="url"
                  value={radioStreamUrl}
                  onChange={(e) => setRadioStreamUrl(e.target.value)}
                  placeholder="https://.../VideoPlayer/...  or  https://.../stream.m3u8"
                  className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Paste the radio stream embed URL (or an HLS <code className="text-gray-300">.m3u8</code> link).
                  Leave both radio fields empty to show an &quot;off air&quot; message instead of the player.
                </p>
              </div>
              <div>
                <label className="text-gray-300 text-sm mb-1 block">
                  Radio Thumbnail URL (.webp / image)
                </label>
                <input
                  type="url"
                  value={radioThumbnailUrl}
                  onChange={(e) => setRadioThumbnailUrl(e.target.value)}
                  placeholder="https://.../radio.webp"
                  className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Paste a link to the radio banner (.webp or any image). It shows as the poster with a
                  play button; visitors click it to start the radio stream.
                </p>
                {radioThumbnailUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={radioThumbnailUrl}
                    alt="Radio thumbnail preview"
                    className="mt-3 w-full max-w-xs rounded-lg border border-[#334155]"
                  />
                )}
              </div>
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
            <li>• <strong className="text-gray-300">Live Stream:</strong> Paste a YouTube embed URL, an iframe URL, or an HLS <code>.m3u8</code> link to show a live stream on the homepage.</li>
            <li>• <strong className="text-gray-300">Thumbnail:</strong> Paste a <code>.webp</code> (or image) link to use as the poster. Visitors see the thumbnail with a play button and click it to start the stream.</li>
            <li>• <strong className="text-gray-300">CCN Radio:</strong> Paste the radio stream URL and a <code>.webp</code> (or image) banner to show the CCN Radio player on the homepage. Clear both fields and save to show an &quot;off air&quot; message instead.</li>
            <li>• <strong className="text-gray-300">Remove Stream:</strong> Clear the URL field and save to hide the live stream.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
