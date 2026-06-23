import React from "react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image / visual block */}
          <div className="reveal-left order-2 lg:order-1">
            <div className="relative">
              {/* TODO: Replace the placeholder below with <img src="your-photo.jpg" /> */}
              <div className="w-full aspect-[4/5] max-w-sm mx-auto rounded-2xl bg-gradient-to-br from-[#0f145e] to-[#1e2a8a] flex items-center justify-center overflow-hidden shadow-2xl">
                <div className="text-center text-white/30 p-8">
                  {/* TODO: Drop your photo here */}
                  <svg className="w-24 h-24 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-sm">Your photo here</p>
                </div>
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-5 -right-5 bg-orange-500 text-white rounded-2xl px-5 py-4 shadow-xl shadow-orange-500/30 hidden sm:block">
                <p className="text-3xl font-extrabold leading-none">
                  {/* TODO: Update this number */}
                  X+
                </p>
                <p className="text-xs font-medium mt-1 text-orange-100">Years of Experience</p>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100 hidden sm:flex items-center gap-2">
                <span className="text-2xl">🌏</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 leading-none">AU &amp; IN</p>
                  <p className="text-xs text-gray-500">Markets</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <div className="reveal">
              <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">
                About Me
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0f145e] leading-tight mb-8">
                Performance Marketing{" "}
                <span className="text-orange-500">Built for Results</span>
              </h2>
            </div>

            <div className="reveal space-y-5 text-gray-600 leading-relaxed text-[1.05rem]">
              <p>
                {/*
                  TODO: Replace with your real bio paragraph 1.
                  Suggested content: How you got started in digital marketing, your background, what drives you.
                */}
                I'm Joe Mark — a digital marketer and agency founder who specialises in building
                performance-driven growth systems for businesses in the solar energy sector. With
                hands-on experience running paid media, building marketing operations, and developing
                data-backed campaigns from scratch, I've helped solar brands generate qualified leads
                and scale efficiently without wasting ad spend.
              </p>
              <p>
                {/*
                  TODO: Replace with your real bio paragraph 2.
                  Suggested content: Your cross-market experience, depth of work (Australia + India), what you specifically do day-to-day.
                */}
                My work spans two distinct markets — <strong className="text-[#0f145e]">Australia</strong> and{" "}
                <strong className="text-[#0f145e]">India</strong> — each with its own media landscape,
                customer psychology, and regulatory environment. From running Meta Ads campaigns and
                building lead generation funnels to creating landing pages, managing campaign reporting,
                and automating marketing workflows with AI tools, I handle the full-stack of digital
                marketing operations end-to-end.
              </p>
              <p>
                {/*
                  TODO: Replace with your real bio paragraph 3.
                  Suggested content: Your philosophy, what makes you different, how AI tools enhance your work.
                */}
                What sets my approach apart is the integration of AI-powered workflows — from automating
                reporting pipelines to accelerating creative production — so every campaign is faster,
                leaner, and more measurable. I'm not just a media buyer; I'm a marketing operator who
                thinks in systems.
              </p>
            </div>

            {/* Specialties chips */}
            <div className="reveal mt-8 flex flex-wrap gap-2">
              {[
                "Performance Marketing",
                "Meta Ads",
                "Lead Generation",
                "Marketing Ops",
                "AI Workflows",
                "Solar Industry",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-[#0f145e]/8 border border-[#0f145e]/15 rounded-full text-sm font-medium text-[#0f145e]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
