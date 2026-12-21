"use client";

import { useEffect, useState } from "react";
import ScanProduct from "./components/ScanProduct";
import CompareProducts from "./components/CompareProducts";
import ScanHistory from "./components/ScanHistory";
import AskAI from "./components/AskAI";
import About from "./components/About";
import Settings from "./components/Settings";
import FloatingChatbot from "./components/FloatingChatbot";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [recentScans, setRecentScans] = useState<
  { id: string; fileName: string; scannedAt: string }[]
>([]);

useEffect(() => {
  const savedScans = JSON.parse(
    localStorage.getItem("labellens_scan_history") || "[]"
  );

  setRecentScans(savedScans.slice(0, 3));
}, [activeTab]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const menuItems = [
    { name: "Dashboard", icon: "⌂" },
    { name: "About", icon: "ⓘ" },
    { name: "Scan Product", icon: "⌕" },
    { name: "Compare Products", icon: "⇄" },
    { name: "Scan History", icon: "◷" },
    { name: "Ask AI", icon: "✧" },
    { name: "Settings", icon: "⚙" },
  ];

  const selectPage = (name: string) => {
    setActiveTab(name);
    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#faf9ff] text-[#29243b]">

      {/* MOBILE HEADER */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#eeeaf7] bg-white px-5 py-4 md:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-[#8064c9]"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <h1 className="text-xl font-bold text-[#8064c9]">
          LabelLens AI
        </h1>

        <span className="text-xl text-[#8064c9]">✧</span>
      </header>

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 bg-black/40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        style={{
          transform: menuOpen ? "translateX(0)" : undefined,
        }}
        className={`fixed left-0 top-0 z-60 flex h-screen w-72 max-w-[85vw] flex-col border-r border-[#eeeaf7] bg-white p-6 shadow-xl transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:shadow-none`}
      >
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#8064c9]">
              LabelLens AI
            </h1>
            <p className="mt-2 text-xs text-gray-400">
              Understand what you use.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="text-2xl text-gray-400 md:hidden"
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Main Menu
        </p>

        <nav className="space-y-3">
          {menuItems.map((item) => (
            <button
              type="button"
              key={item.name}
              onClick={() => selectPage(item.name)}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition ${
                activeTab === item.name
                  ? "bg-[#eee8ff] font-semibold text-[#8064c9]"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-[#f5f0ff] p-4">
          <div className="text-xl">💜</div>
          <p className="mt-2 text-sm font-semibold text-[#8064c9]">
            Smart choices start here.
          </p>
          <p className="mt-1 text-xs leading-5 text-gray-500">
            Understand products before you choose them.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="min-h-screen md:ml-64">

        {/* DESKTOP HEADER */}
        <header className="hidden items-center justify-between border-b border-[#eeeaf7] bg-white px-10 py-5 md:flex">
          <div>
            <h2 className="text-xl font-semibold">{activeTab}</h2>
            <p className="text-sm text-gray-400">
              Your personal product intelligence assistant
            </p>
          </div>

          <div className="rounded-full bg-[#eee8ff] px-4 py-2 text-sm text-[#8064c9]">
            ✧ AI Assistant
          </div>
        </header>

        {/* MOBILE PAGE TITLE */}
        <div className="px-5 pt-6 md:hidden">
          <h2 className="text-xl font-semibold">{activeTab}</h2>
          <p className="mt-1 text-sm text-gray-400">
            Your personal product intelligence assistant
          </p>
        </div>

        {/* PAGE CONTENT */}
        <div className="p-5 md:p-10">

        {activeTab === "Scan Product" ? (
            <ScanProduct />
        ) : activeTab === "Compare Products" ? (
          <CompareProducts />
        ) : activeTab === "Scan History" ? (
          <ScanHistory />
        ) : activeTab === "Ask AI" ? (
          <AskAI />
        ) : activeTab === "About" ? (
          <About />
        ) : activeTab === "Settings" ? (
          <Settings />
        ) : (

            <>
  {/* WELCOME BANNER */}
  <div className="rounded-3xl bg-linear-to-r from-[#8064c9] to-[#a78bfa] p-7 text-white md:p-12">
    <p className="mb-3 text-sm text-purple-100">
      WELCOME TO LABEL LENS AI
    </p>

    <h2 className="max-w-xl text-3xl font-bold leading-tight md:text-4xl">
      Know what goes into the products you use.
    </h2>

    <p className="mt-4 max-w-lg text-sm leading-6 text-purple-100">
      Scan product labels, understand ingredients, discover
      important information and make informed choices.
    </p>

    <button
      type="button"
      onClick={() => selectPage("Scan Product")}
      className="mt-7 rounded-xl bg-white px-6 py-3 font-semibold text-[#8064c9] shadow-sm transition hover:bg-purple-50"
    >
      Start Scanning →
    </button>
  </div>

  {/* FEATURE CARDS */}
  <h3 className="mb-5 mt-10 text-xl font-semibold">
    Explore LabelLens AI
  </h3>

  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {[
      {
        icon: "📷",
        title: "Scan Product",
        description: "Upload or capture a product label for analysis.",
      },
      {
        icon: "🔍",
        title: "Compare Products",
        description: "Compare ingredients and product information.",
      },
      {
        icon: "📋",
        title: "Scan History",
        description: "Find your previously analysed products.",
      },
      {
        icon: "🤖",
        title: "Ask AI",
        description: "Ask questions about product ingredients.",
      },
      {
        icon: "🧴",
        title: "Ingredient Insights",
        description: "Understand ingredients in everyday products.",
      },
      {
        icon: "✨",
        title: "Smart Analysis",
        description: "Get clear explanations from product labels.",
      },
    ].map((card) => (
      <button
        type="button"
        key={card.title}
        onClick={() =>
          selectPage(
            card.title === "Ingredient Insights"
              ? "Ask AI"
              : card.title === "Smart Analysis"
              ? "Scan Product"
              : card.title
          )
        }
        className="rounded-2xl border border-[#eeeaf7] bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
      >
        <div className="mb-4 text-3xl">{card.icon}</div>
        <h4 className="font-semibold">{card.title}</h4>
        <p className="mt-2 text-sm leading-6 text-gray-400">
          {card.description}
        </p>
      </button>
    ))}
  </div>

  {/* RECENT SCANS */}
  <div className="mt-12">
    <div className="mb-5 flex items-center justify-between">
      <div>
        <h3 className="text-xl font-semibold">Recent Scans</h3>
        <p className="mt-1 text-sm text-gray-400">
          Your latest analysed products.
        </p>
      </div>

      <button
        type="button"
        onClick={() => selectPage("Scan History")}
        className="text-sm font-semibold text-[#8064c9] hover:underline"
      >
        View All →
      </button>
    </div>

    {recentScans.length === 0 ? (
      <div className="rounded-2xl border border-dashed border-[#dcd3f5] bg-white p-8 text-center">
        <div className="text-4xl">📦</div>

        <p className="mt-3 font-semibold text-gray-700">
          No scans yet
        </p>

        <p className="mt-1 text-sm text-gray-400">
          Your recently analysed products will appear here.
        </p>

        <button
          type="button"
          onClick={() => selectPage("Scan Product")}
          className="mt-5 rounded-xl bg-[#8064c9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#7053b8]"
        >
          Scan Your First Product
        </button>
      </div>
    ) : (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recentScans.map((scan) => (
  <div
    key={scan.id}
    className="rounded-2xl border border-[#eeeaf7] bg-white p-5 shadow-sm"
  >
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-[#f2edff] p-3 text-xl">
        🧴
      </div>
      <div className="min-w-0">
        <p className="truncate font-semibold text-gray-800">
          {scan.fileName}
        </p>
        <p className="mt-1 text-xs text-gray-400">
          {new Date(scan.scannedAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  </div>
))}
      </div>
    )}
  </div>
</>
          )}

        </div>
      </section>
      {activeTab !== "Ask AI"&&
      <FloatingChatbot />}
    </main>
  );
}