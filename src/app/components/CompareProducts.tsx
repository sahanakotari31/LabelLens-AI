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

type Comparison = {
  id: string;
  firstProductName: string;
  secondProductName: string;
  comparison: string;
  comparedAt: string;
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

export default function CompareProducts() {
  const [scans, setScans] = useState<Scan[]>([]);
  const [comparisonHistory, setComparisonHistory] = useState<Comparison[]>([]);
  const [selectedComparison, setSelectedComparison] =
    useState<Comparison | null>(null);

  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [comparison, setComparison] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("labellens_scan_history") || "[]"
    );

    setScans(saved);

    const savedComparisons = JSON.parse(
      localStorage.getItem("labellens_comparison_history") || "[]"
    );

    setComparisonHistory(savedComparisons);
  }, []);

  const firstProduct = scans.find((scan) => scan.id === firstId);
  const secondProduct = scans.find((scan) => scan.id === secondId);

  const handleCompare = async () => {
    if (!firstProduct || !secondProduct) {
      setError("Please select two products.");
      return;
    }

    if (firstId === secondId) {
      setError("Please select two different products.");
      return;
    }

    setLoading(true);
    setError("");
    setComparison("");
    setSelectedComparison(null);

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product1: firstProduct,
          product2: secondProduct,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Comparison failed.");
      }

      const comparisonText =
        data.comparison || "No comparison was generated.";

      setComparison(comparisonText);

      const newComparison: Comparison = {
        id: Date.now().toString(),
        firstProductName: firstProduct.fileName,
        secondProductName: secondProduct.fileName,
        comparison: comparisonText,
        comparedAt: new Date().toISOString(),
      };

      const updatedHistory = [
        newComparison,
        ...comparisonHistory,
      ];

      setComparisonHistory(updatedHistory);

      localStorage.setItem(
        "labellens_comparison_history",
        JSON.stringify(updatedHistory)
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to compare products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteComparison = (id: string) => {
    const updated = comparisonHistory.filter(
      (item) => item.id !== id
    );

    setComparisonHistory(updated);

    localStorage.setItem(
      "labellens_comparison_history",
      JSON.stringify(updated)
    );

    if (selectedComparison?.id === id) {
      setSelectedComparison(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      {/* Product Comparison Introduction */}
      <div>
        <p className="mb-2 text-sm font-semibold text-[#8064c9]">
          PRODUCT COMPARISON
        </p>

        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Compare Product Labels
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Compare ingredients, nutrition facts and important product
          information with the help of AI.
        </p>
      </div>

      {/* Comparison History */}
      {comparisonHistory.length > 0 && (
        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-xl font-bold text-gray-900">
            Comparison History
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your previously saved product comparisons.
          </p>

          <div className="mt-5 space-y-3">
            {comparisonHistory.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="wrap-break-words font-bold text-gray-900">
                    {item.firstProductName} vs {item.secondProductName}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(item.comparedAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedComparison(item);
                      setComparison("");
                      setError("");
                    }}
                    className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700"
                  >
                    View
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteComparison(item.id)}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Product Selection */}
      {scans.length < 2 ? (
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-6">
          <p className="font-semibold text-purple-800">
            Not enough scanned products yet.
          </p>

          <p className="mt-2 text-sm text-purple-700">
            Scan at least two products to compare them here.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
              <label className="mb-3 block font-semibold text-gray-800">
                Select First Product
              </label>

              <select
                value={firstId}
                onChange={(e) => {
                  setFirstId(e.target.value);
                  setComparison("");
                  setSelectedComparison(null);
                  setError("");
                }}
                className="w-full rounded-xl border border-gray-200 p-3 text-gray-700 outline-none focus:border-purple-400"
              >
                <option value="">Choose a product</option>

                {scans.map((scan) => (
                  <option key={scan.id} value={scan.id}>
                    {scan.fileName}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
              <label className="mb-3 block font-semibold text-gray-800">
                Select Second Product
              </label>

              <select
                value={secondId}
                onChange={(e) => {
                  setSecondId(e.target.value);
                  setComparison("");
                  setSelectedComparison(null);
                  setError("");
                }}
                className="w-full rounded-xl border border-gray-200 p-3 text-gray-700 outline-none focus:border-purple-400"
              >
                <option value="">Choose a product</option>

                {scans.map((scan) => (
                  <option key={scan.id} value={scan.id}>
                    {scan.fileName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCompare}
            disabled={!firstId || !secondId || loading}
            className="w-full rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "AI is Comparing Products..." : "✧ Compare Now"}
          </button>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {loading && (
            <div className="rounded-2xl border border-purple-100 bg-purple-50 p-8 text-center">
              <div className="text-3xl">🤖</div>

              <p className="mt-3 font-semibold text-purple-800">
                LabelLens AI is comparing your products.
              </p>

              <p className="mt-2 text-sm text-purple-600">
                Please wait while we prepare your comparison.
              </p>
            </div>
          )}
        </>
      )}

      {/* Previously Saved Comparison Report */}
      {selectedComparison && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">
          <div className="mb-6 flex flex-col gap-3 border-b border-gray-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-600">
                SAVED AI COMPARISON
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-gray-900">
                Product Comparison Report
              </h2>

              <p className="mt-2 wrap-break-words font-semibold text-gray-700">
                {selectedComparison.firstProductName} vs{" "}
                {selectedComparison.secondProductName}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {new Date(
                  selectedComparison.comparedAt
                ).toLocaleString()}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedComparison(null)}
              className="self-start rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
          </div>

          <div className="ai-answer wrap-break-word text-gray-700">
            <ReactMarkdown components={markdownComponents}>
              {selectedComparison.comparison}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Newly Generated Comparison Report */}
      {comparison && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">
          <div className="mb-6 border-b border-gray-200 pb-5">
            <p className="text-sm font-semibold text-purple-600">
              GEMINI AI RESULTS
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-gray-900">
              AI Product Comparison
            </h2>

            <p className="mt-2 wrap-break-words font-semibold text-gray-700">
              {firstProduct?.fileName} vs {secondProduct?.fileName}
            </p>
          </div>

          <div className="ai-answer wrap-break-word text-gray-700">
            <ReactMarkdown components={markdownComponents}>
              {comparison}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}