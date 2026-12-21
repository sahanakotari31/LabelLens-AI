"use client";

import { useEffect, useState } from "react";

export default function Settings() {
  const [scanCount, setScanCount] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const savedScans = JSON.parse(
      localStorage.getItem("labellens_scan_history") || "[]"
    );

    setScanCount(savedScans.length);
  }, []);

  const handleClearHistory = () => {
    localStorage.removeItem("labellens_scan_history");
    localStorage.removeItem("labellens_comparison_history");

    setScanCount(0);
    setConfirmOpen(false);
    setSuccessMessage(
      "Scan History and Comparison History have been cleared successfully."
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Settings
        </h1>
        <p className="mt-2 text-gray-500">
          Manage your LabelLens AI preferences and saved data.
        </p>
      </div>

      {successMessage && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <span className="text-lg">✓</span>
          <p className="flex-1">{successMessage}</p>
          <button
            onClick={() => setSuccessMessage("")}
            className="font-bold text-green-800"
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}

      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">
          Scan History
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Manage the product scans saved in this browser.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">
              Total saved scans
            </p>
            <p className="mt-1 text-2xl font-bold text-purple-700">
              {scanCount}
            </p>
          </div>

          <button
            onClick={() => {
              setSuccessMessage("");
              setConfirmOpen(true);
            }}
            disabled={scanCount === 0}
            className="rounded-xl bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear Scan History
          </button>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Clearing history also deletes all saved comparison reports.
        </p>
      </div>

      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">
          Data & Privacy
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          Your scan history is currently stored in your browser's
          local storage. It is not automatically synchronized
          across different devices.
        </p>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          Product images are processed by the AI service when
          you request an analysis. Avoid uploading images
          containing personal or sensitive information.
        </p>
      </div>

      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">
          About the Application
        </h2>

        <div className="mt-4 space-y-3 text-sm text-gray-600">
          <p>
            <span className="font-semibold text-gray-800">
              Application:
            </span>{" "}
            LabelLens AI
          </p>

          <p>
            <span className="font-semibold text-gray-800">
              Version:
            </span>{" "}
            1.0.0
          </p>

          <p>
            <span className="font-semibold text-gray-800">
              Platform:
            </span>{" "}
            AI-Powered Product Label Reader
          </p>
        </div>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-history-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl">
              🗑️
            </div>

            <h2
              id="clear-history-title"
              className="mt-4 text-center text-xl font-bold text-gray-900"
            >
              Clear All History?
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-gray-600">
              Are you sure you want to delete all your saved scan
              history and comparison reports? This action cannot
              be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleClearHistory}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Clear Both
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}