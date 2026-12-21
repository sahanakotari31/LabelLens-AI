"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ScanProduct() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [analysisError, setAnalysisError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleImage = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setSelectedImage((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return imageUrl;
    });

    setSelectedFile(file);
    setFileName(file.name);
    setCameraError("");
    setAnalysis("");
    setAnalysisError("");
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const openLaptopCamera = async () => {
    setCameraError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("Camera access is unavailable. Use HTTPS or localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });

      streamRef.current = stream;
      setCameraOpen(true);
    } catch {
      setCameraError(
        "Unable to access your camera. Please allow camera permission and check your webcam."
      );
    }
  };

  const openCamera = async () => {
    setCameraError("");

    const isMobile = /Android|iPhone|iPad|iPod/i.test(
      navigator.userAgent
    );

    if (isMobile) {
      cameraInputRef.current?.click();
      return;
    }

    await openLaptopCamera();
  };

  useEffect(() => {
    if (cameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {
        setCameraError("Could not start the camera preview.");
      });
    }
  }, [cameraOpen]);

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      setCameraError("Camera is not ready. Please wait a moment.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setCameraError("Unable to capture the photo.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setCameraError("Unable to create the captured image.");
          return;
        }

        const file = new File([blob], "captured-product-label.jpg", {
          type: "image/jpeg",
        });

        handleImage(file);
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  };

  const removeImage = () => {
    if (selectedImage) URL.revokeObjectURL(selectedImage);

    setSelectedImage(null);
    setSelectedFile(null);
    setFileName("");
    setCameraError("");
    setAnalysis("");
    setAnalysisError("");
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setAnalysisError("Please select an image first.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysis("");
    setAnalysisError("");

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Product analysis failed.");
      }

      const analysisText = data.analysis || "No analysis was returned.";

      setAnalysis(analysisText);

      // Save successful scan to browser storage
      const savedScans = JSON.parse(
        localStorage.getItem("labellens_scan_history") || "[]"
      );

      savedScans.unshift({
        id: Date.now().toString(),
        fileName: fileName,
        analysis: analysisText,
        scannedAt: new Date().toISOString(),
      });

      localStorage.setItem(
        "labellens_scan_history",
        JSON.stringify(savedScans)
      );
    } catch (error) {
      setAnalysisError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-[#8064c9]">
          PRODUCT SCANNER
        </p>

        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Understand Your Product Label
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Explore product ingredients, nutrition facts and important
          information with the help of AI.
        </p>
      </div>

      <div className="rounded-3xl border border-[#eeeaf7] bg-white p-5 shadow-sm md:p-8">
        {!selectedImage || cameraOpen ? (
          <div className="rounded-2xl border-2 border-dashed border-[#d9cafa] bg-[#faf8ff] px-5 py-12 text-center">
            {!cameraOpen ? (
              <>
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#eee8ff] text-4xl">
                  📷
                </div>

                <h3 className="text-lg font-semibold">
                  Upload Product Label
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-400">
                  Choose a clear image from your gallery or capture a
                  product label using your camera.
                </p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-xl bg-[#8064c9] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6e53b5]"
                  >
                    🖼️ Upload from Gallery
                  </button>

                  <button
                    type="button"
                    onClick={openCamera}
                    className="rounded-xl border border-[#d9cafa] bg-white px-6 py-3 text-sm font-semibold text-[#8064c9] hover:bg-[#f5f0ff]"
                  >
                    📸 Take Photo
                  </button>
                </div>

                {cameraError && (
                  <p className="mt-4 text-sm text-red-500">
                    {cameraError}
                  </p>
                )}
              </>
            ) : (
              <div>
                <h3 className="mb-4 text-lg font-semibold">
                  Laptop Camera
                </h3>

                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="mx-auto w-full max-w-xl rounded-2xl bg-black"
                />

                <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="rounded-xl bg-[#8064c9] px-6 py-3 text-sm font-semibold text-white"
                  >
                    📸 Capture Photo
                  </button>

                  <button
                    type="button"
                    onClick={stopCamera}
                    className="rounded-xl border border-red-200 bg-white px-6 py-3 text-sm font-semibold text-red-500"
                  >
                    Cancel
                  </button>
                </div>

                {cameraError && (
                  <p className="mt-4 text-sm text-red-500">
                    {cameraError}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div>
            <h3 className="mb-4 font-semibold">Image Preview</h3>

            <div className="overflow-hidden rounded-2xl bg-[#faf8ff] p-3">
              <img
                src={selectedImage}
                alt="Selected product label"
                className="mx-auto max-h-96 max-w-full rounded-xl object-contain"
              />
            </div>

            <p className="mt-3 break-all text-sm text-gray-500">
              {fileName}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="rounded-xl bg-[#8064c9] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#6e53b5] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                {isAnalyzing ? "⏳ Analyzing Product..." : "✨ Analyze Product"}
              </button>

              <button
                type="button"
                onClick={openCamera}
                disabled={isAnalyzing}
                className="rounded-xl border border-[#d9cafa] bg-white px-5 py-3 text-sm font-semibold text-[#8064c9] hover:bg-[#f5f0ff] disabled:opacity-50"
              >
                📸 Retake Photo
              </button>

              <button
                type="button"
                onClick={removeImage}
                disabled={isAnalyzing}
                className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 disabled:opacity-50"
              >
                Remove Image
              </button>
            </div>

            {cameraError && (
              <p className="mt-4 text-sm text-red-500">
                {cameraError}
              </p>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            handleImage(event.target.files?.[0]);
            event.currentTarget.value = "";
          }}
        />

        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(event) => {
            handleImage(event.target.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
      </div>

      {isAnalyzing && (
        <div className="mt-6 rounded-2xl border border-[#eeeaf7] bg-white p-6 text-center">
          <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#e9e1fb] border-t-[#8064c9]" />

          <h3 className="font-semibold text-[#8064c9]">
            LabelLens AI is analyzing your product
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Please wait while Gemini reads the product label.
          </p>
        </div>
      )}

      {analysisError && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
          <h3 className="font-semibold text-red-600">
            Analysis Failed
          </h3>

          <p className="mt-2 text-sm text-red-500">
            {analysisError}
          </p>
        </div>
      )}

      {analysis && (
        <div className="mt-6 rounded-3xl border border-[#e5dcf8] bg-white p-5 shadow-sm md:p-8">
          <div className="mb-5">
            <p className="text-sm font-semibold text-[#8064c9]">
              GEMINI AI RESULTS
            </p>

            <h3 className="mt-2 text-xl font-bold">
              Product Analysis
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Information extracted from your uploaded product label.
            </p>
          </div>

          {/* Professionally formatted AI analysis */}
          <div className="ai-answer wrap-break-words rounded-2xl bg-white text-sm leading-7 text-gray-700">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="mb-3 mt-7 border-b border-purple-100 pb-2 text-2xl font-extrabold text-purple-800">
                    {children}
                  </h1>
                ),

                h2: ({ children }) => (
                  <h2 className="mb-3 mt-7 border-b border-purple-100 pb-2 text-xl font-extrabold text-purple-800">
                    {children}
                  </h2>
                ),

                h3: ({ children }) => (
                  <h3 className="mb-2 mt-5 text-lg font-bold text-purple-700">
                    {children}
                  </h3>
                ),

                p: ({ children }) => (
                  <p className="mb-4 leading-7 text-gray-700">
                    {children}
                  </p>
                ),

                strong: ({ children }) => (
                  <strong className="font-extrabold text-purple-900">
                    {children}
                  </strong>
                ),

                ul: ({ children }) => (
                  <ul className="mb-5 list-disc space-y-2 pl-6">
                    {children}
                  </ul>
                ),

                ol: ({ children }) => (
                  <ol className="mb-5 list-decimal space-y-2 pl-6">
                    {children}
                  </ol>
                ),

                li: ({ children }) => (
                  <li className="pl-1 text-gray-700">
                    {children}
                  </li>
                ),

                blockquote: ({ children }) => (
                  <blockquote className="my-5 rounded-xl border-l-4 border-purple-400 bg-purple-50 px-4 py-3 text-purple-900">
                    {children}
                  </blockquote>
                ),

                hr: () => (
                  <hr className="my-6 border-purple-100" />
                ),
              }}
            >
              {analysis}
            </ReactMarkdown>
          </div>

          <p className="mt-6 border-t border-[#eeeaf7] pt-4 text-xs leading-5 text-gray-400">
            AI-generated information may contain errors. Always check the
            original product label. This analysis is not medical advice.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#eeeaf7] bg-white p-5">
          <div className="mb-3 text-2xl">💡</div>

          <h4 className="font-semibold">Image Tips</h4>

          <p className="mt-2 text-sm leading-6 text-gray-400">
            Use good lighting, keep the label in focus and make sure
            the text is readable.
          </p>
        </div>

        <div className="rounded-2xl border border-[#eeeaf7] bg-white p-5">
          <div className="mb-3 text-2xl">🔒</div>

          <h4 className="font-semibold">Clear Information</h4>

          <p className="mt-2 text-sm leading-6 text-gray-400">
            Capture the ingredients list and product details clearly
            for better analysis.
          </p>
        </div>
      </div>
    </div>
  );
}