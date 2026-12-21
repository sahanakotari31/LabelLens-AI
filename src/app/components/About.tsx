"use client";

const features = [
  {
    icon: "🔬",
    title: "Smart Label Scanning",
    description:
      "Upload a product label and let AI help you understand its ingredients, nutrition facts and important information.",
  },
  {
    icon: "🧬",
    title: "Ingredient Intelligence",
    description:
      "Explore ingredient purposes, common uses and scientifically supported information in simple language.",
  },
  {
    icon: "⚖️",
    title: "Product Comparison",
    description:
      "Compare the analyses of two products and understand their similarities and differences.",
  },
  {
    icon: "📚",
    title: "Personal Scan History",
    description:
      "Revisit your previous product scans and access their analysis whenever you need it.",
  },
  {
    icon: "✨",
    title: "AI-Powered Assistance",
    description:
      "Ask questions about ingredients, nutrition, preservatives and product labels through an AI-powered chat.",
  },
  {
    icon: "💡",
    title: "Simplified Information",
    description:
      "Turn complicated product label information into clear, understandable explanations.",
  },
];

export default function About() {
  return (
    <div className="space-y-12 pb-10">

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#eee8ff] via-[#f8f5ff] to-white px-6 py-14 md:px-12 md:py-20">

        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-purple-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-violet-200/40 blur-3xl" />

        <div className="relative z-10 max-w-3xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-medium text-purple-700">
            <span>✦</span>
            Discover the intelligence behind every label
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Understand What's
            <span className="block text-purple-600">
              Inside Your Products.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Welcome to LabelLens AI — an intelligent product label
            analysis platform designed to make complex ingredient
            and nutrition information easier to understand.
            Because knowing what goes into the products you choose
            should never be complicated.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <span className="rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200">
              AI-Powered Insights
            </span>
            <span className="rounded-xl border border-purple-200 bg-white px-6 py-3 text-sm font-semibold text-purple-700">
              Smarter Understanding
            </span>
          </div>

        </div>

        <div className="relative z-10 mt-12 flex justify-center md:absolute md:bottom-10 md:right-12 md:mt-0">
          <div className="flex h-40 w-40 items-center justify-center rounded-[2.5rem] border border-white/80 bg-white/70 text-7xl shadow-xl shadow-purple-200/50 backdrop-blur-md md:h-52 md:w-52 md:text-8xl">
            🔍
          </div>
        </div>

      </section>

      {/* Introduction */}
      <section className="grid gap-8 md:grid-cols-2 md:items-center">

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
            Who We Are
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            A clearer way to understand every product.
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Product labels contain valuable information, but
            understanding technical ingredient names, nutritional
            values and additives can be challenging.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            LabelLens AI brings artificial intelligence and
            accessible information together to help users explore
            product labels, understand their contents and make
            more informed purchasing decisions.
          </p>
        </div>

        <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-8">
          <div className="mb-5 text-5xl">🌷</div>

          <h3 className="text-2xl font-bold text-gray-900">
            Our Philosophy
          </h3>

          <p className="mt-4 text-lg italic leading-8 text-purple-700">
            "Knowledge transforms everyday choices into informed decisions."
          </p>

          <div className="mt-7 h-1.5 w-20 rounded-full bg-purple-500" />
        </div>

      </section>

      {/* Mission and Vision */}
      <section className="grid gap-5 md:grid-cols-2">

        <div className="rounded-3xl bg-[#f4efff] p-8">
          <div className="text-3xl">🎯</div>

          <h3 className="mt-5 text-2xl font-bold text-gray-900">
            Our Mission
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            To simplify complex product label information through
            AI-powered analysis and make ingredient and nutrition
            knowledge more accessible to everyone.
          </p>
        </div>

        <div className="rounded-3xl bg-[#f8f5ff] p-8">
          <div className="text-3xl">🚀</div>

          <h3 className="mt-5 text-2xl font-bold text-gray-900">
            Our Vision
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            To create a smarter digital experience where people
            can explore product information with confidence,
            curiosity and a better understanding of what they buy.
          </p>
        </div>

      </section>

      {/* Features */}
      <section>

        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
            What Makes Us Different
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Intelligence Behind Every Feature
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500">
            Explore the tools designed to make product information
            easier to discover, understand and compare.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-100/60"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-3xl transition group-hover:bg-purple-100">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {feature.description}
              </p>

              <div className="mt-5 h-1 w-10 rounded-full bg-purple-300 transition-all group-hover:w-20 group-hover:bg-purple-600" />
            </div>
          ))}
        </div>

      </section>

      {/* How It Works */}
      <section className="rounded-3xl bg-gray-950 px-6 py-12 text-white md:px-10">

        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">
            Simple. Smart. Informative.
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            How LabelLens AI Works
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
            Understanding a product label is just a few steps away.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          {[
            {
              number: "01",
              icon: "📸",
              title: "Scan a Product",
              description:
                "Upload or capture an image of a product label.",
            },
            {
              number: "02",
              icon: "🤖",
              title: "AI Analysis",
              description:
                "AI examines the visible label information and generates an explanation.",
            },
            {
              number: "03",
              icon: "💜",
              title: "Explore Insights",
              description:
                "Understand ingredients, nutrition and important product information.",
            },
          ].map((step) => (
            <div key={step.number} className="text-center">
              <p className="text-sm font-bold tracking-widest text-purple-300">
                STEP {step.number}
              </p>

              <div className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/10 text-4xl">
                {step.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {step.title}
              </h3>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-400">
                {step.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Responsible AI */}
      <section className="rounded-3xl border border-purple-100 bg-purple-50/70 p-7 md:p-9">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
            🛡️
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Responsible AI. Informed Choices.
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              LabelLens AI is designed as an informational tool.
              Its explanations are intended to help users understand
              visible product label information and general ingredient
              knowledge. AI-generated information may contain errors
              and should always be checked against the original
              packaging and reliable sources.
            </p>

            <p className="mt-3 leading-8 text-gray-600">
              Our platform does not replace professional medical,
              dietary or nutritional advice, and it does not
              diagnose health conditions.
            </p>
          </div>
        </div>

      </section>

      {/* Closing */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-violet-700 px-6 py-12 text-center text-white md:px-12 md:py-16">

        <div className="text-4xl">✦</div>

        <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">
          Look Beyond the Label.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-purple-100">
          Every product tells a story through its ingredients.
          Let LabelLens AI help you understand it — one scan at a time.
        </p>

        <p className="mt-8 text-sm font-semibold tracking-widest text-white/90">
          LABEL LENS AI · SEE MORE. UNDERSTAND BETTER.
        </p>

      </section>

    </div>
  );
}