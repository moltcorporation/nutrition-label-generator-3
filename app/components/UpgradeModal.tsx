"use client";

import { useState } from "react";
import { isPro, getProEmail, verifyPro, clearPro, STRIPE_LINKS } from "../../lib/pro-tier";

export default function UpgradeModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(isPro());

  const handleVerify = async () => {
    if (!email) return;
    setLoading(true);
    setError("");
    const ok = await verifyPro(email);
    if (ok) {
      setVerified(true);
    } else {
      setError("No Pro access found for this email. Complete payment first.");
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-black dark:text-white">
            {verified ? "✓ Pro Access Active" : "Upgrade to Pro"}
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
            ✕
          </button>
        </div>

        {verified ? (
          <div className="space-y-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Signed in as <span className="font-semibold text-black dark:text-white">{getProEmail()}</span>
            </p>
            <div className="rounded-lg bg-indigo-50 p-4 dark:bg-indigo-900/20">
              <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                ✨ Pro features unlocked:
              </p>
              <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <li>• Unlimited labels</li>
                <li>• Clean PDF export (no watermark)</li>
                <li>• Multiple label sizes</li>
                <li>• Product library</li>
                <li>• Allergen formatting</li>
              </ul>
            </div>
            <button
              onClick={clearPro}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Already paid? Enter your email to unlock Pro.
            </p>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="mb-2 text-sm font-semibold text-black dark:text-white">Pro Plans</p>
              <div className="space-y-2">
                <a
                  href={STRIPE_LINKS.monthly.url}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <span className="font-medium">Monthly</span>
                  <span className="font-bold text-indigo-600">$3.99/mo</span>
                </a>
                <a
                  href={STRIPE_LINKS.yearly.url}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <span className="font-medium">Yearly</span>
                  <span className="font-bold text-indigo-600">$29.99/yr</span>
                </a>
              </div>
            </div>
            <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
              <label className="mb-1 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Your email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mb-2 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              />
              {error && <p className="mb-2 text-xs text-red-600">{error}</p>}
              <button
                onClick={handleVerify}
                disabled={loading || !email}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? "Checking..." : "Verify & Unlock Pro"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}