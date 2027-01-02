"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/* Chromium's (non-standard) install prompt event. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const standaloneQuery = "(display-mode: standalone)";

function subscribeStandalone(onChange: () => void) {
  const mql = window.matchMedia(standaloneQuery);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getStandalone(): boolean {
  return (
    window.matchMedia(standaloneQuery).matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function getIOS(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

const noSubscribe = () => () => {};
const serverFalse = () => false;

/** "Add to Home Screen" button: native install prompt where the browser offers one, manual steps otherwise. */
export default function AddToHomeScreen() {
  const runningStandalone = useSyncExternalStore(subscribeStandalone, getStandalone, serverFalse);
  const ios = useSyncExternalStore(noSubscribe, getIOS, serverFalse);
  const [justInstalled, setJustInstalled] = useState(false);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setJustInstalled(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (runningStandalone || justInstalled) return null;

  async function handleClick() {
    if (deferred) {
      await deferred.prompt();
      const { outcome } = await deferred.userChoice;
      if (outcome === "accepted") setJustInstalled(true);
      setDeferred(null);
      return;
    }
    setShowSteps((s) => !s);
  }

  const steps = ios
    ? "Tap the Share button in Safari, then choose \u201cAdd to Home Screen\u201d."
    : "Open your browser menu and choose \u201cInstall app\u201d or \u201cAdd to Home Screen\u201d.";

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleClick}
        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <line x1="12" y1="15" x2="12" y2="9" />
          <polyline points="9 12 12 15 15 12" />
        </svg>
        Add to Home Screen
      </button>
      {showSteps && !deferred && <p className="text-gray-400 text-xs text-center max-w-xs">{steps}</p>}
    </div>
  );
}
