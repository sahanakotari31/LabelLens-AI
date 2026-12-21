"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";

type Scan = {
  id: string;
  fileName: string;
  analysis: string;
  scannedAt: string;
};

const markdownComponents = {
  h1: ({ children }: { children?: ReactNode }) => (
    <h1 className="mb-4 mt-7 border-b border-gray-200 pb-2 text-2xl font-extrabold text-black">
      {children}
    </h1>
  ),

  h2: ({ children }: { children?: ReactNode }) => (
    <h2 className="mb-3 mt-7 border-b border-gray-200 pb-2 text-xl font-extrabold text-black">
      {children}
    </h2>
  ),

  h3: ({ children }: { children?: ReactNode }) => (
    <h3 className="mb-2 mt-5 text-lg font-bold text-black">
      {children}
    </h3>
  ),

  p: ({ children }: { children?: ReactNode }) => (
    <p className="mb-4 text-[15px] leading-7 text-gray-700">
      {children}
    </p>
  ),

  strong: ({ children }: { children?: ReactNode }) => (
    <strong className="font-extrabold text-black">
      {children}
    </strong>
  ),

  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-gray-700">
      {children}
    </ul>
  ),

  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-6 text-gray-700">
      {children}
    </ol>
  ),

  li: ({ children }: { children?: ReactNode }) => (
    <li className="pl-1 text-[15px] leading-7 text-gray-700">
      {children}
    </li>
  ),

  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="my-5 rounded-xl border-l-4 border-purple-400 bg-purple-50 px-4 py-3 text-gray-800">
      {children}
    </blockquote>
  ),

  hr: () => <hr className="my-6 border-gray-200" />,
};

export default function ScanHistory() {
  const [scans, setScans] = useState<Scan[]>([]);
  const [selectedScan, setSelectedScan] = useState<Scan | null>(null);
  const [requestedScanId, setRequestedScanId] = useState<string | null>(null);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("labellens_scan_history") || "[]"
    );

    setScans(saved);

    const scanId = sessionStorage.getItem("labellens_selected_scan");

    if (scanId) {
      setRequestedScanId(scanId);
      sessionStorage.removeItem("labellens_selected_scan");
    }
  }, []);

  useEffect(() => {
    if (requestedScanId && scans.length > 0) {
      const scan = scans.find((item) => item.id === requestedScanId);

      if (scan) {
        setSelectedScan(scan);
      }

      setRequestedScanId(null);
    }
  }, [requestedScanId, scans]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString();

  return (
    <div className="space-y-6">

      {/* Scan History Introduction */}
      <div>
        <p className="mb-2 text-sm font-semibold text-[#8064c9]">
          YOUR ACTIVITY
        </p>

        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Your Previous Scans
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Revisit your scanned products and explore their AI-powered analysis reports.
        </p>
      </div>

      {/* Empty Scan History */}
      {scans.length === 0 ? (
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-8 text-center">
          <div className="text-4xl">📋</div>

          <h2 className="mt-3 font-semibold text-purple-800">
            No Scan History Yet
          </h2>

          <p className="mt-2 text-sm text-purple-700">
            Your scanned products will appear here.
          </p>
        </div>
      ) : (
        /* Scan History Cards */
        <div className="grid gap-5 md:grid-cols-2">
          {scans.map((scan) => (
            <div
              key={scan.id}
              className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="wrap-break-words font-bold text-gray-800">
                    {scan.fileName}
                  </h2>

                  <p className="mt-2 text-xs text-gray-500">
                    {formatDate(scan.scannedAt)}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                  Scanned
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedScan(scan)}
                className="mt-5 w-full rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                View Analysis
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Selected Scan Analysis */}
      {selectedScan && (
        <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="min-w-0 wrap-break-words text-xl font-bold text-gray-900">
              {selectedScan.fileName}
            </h2>

            <button
              type="button"
              onClick={() => setSelectedScan(null)}
              className="shrink-0 rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200"
            >
              Close
            </button>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            {formatDate(selectedScan.scannedAt)}
          </p>

          <div className="ai-answer mt-6 wrap-break-word text-gray-700">
            <ReactMarkdown components={markdownComponents}>
              {selectedScan.analysis}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}