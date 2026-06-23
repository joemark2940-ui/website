import React, { useState } from "react";

/**
 * TODO: Replace all placeholder testimonials below with real quotes.
 * Fields: quote, name, title, company, avatar (initials shown for now).
 */
const testimonials = [
  {
    quote:
      "Joe completely transformed our lead generation. We went from inconsistent, expensive leads to a predictable pipeline that our sales team actually loves working with. His understanding of the solar market and Meta Ads is second to none.",
    name:    "Client Name",   // TODO: Replace
    title:   "CEO",           // TODO: Replace
    company: "Solar Company, Australia", // TODO: Replace
    avatar:  "CN",
  },
  {
    quote:
      "What impressed me most was how Joe combined sharp media buying skills with real operational thinking. He didn't just run ads — he built us a system. The reporting dashboards alone saved us hours every week.",
    name:    "Client Name",   // TODO: Replace
    title:   "Founder",       // TODO: Replace
    company: "Solar Brand, India", // TODO: Replace
    avatar:  "CN",
  },
  {
    quote:
      "Working with Joe felt like having a full marketing team in one person. From campaign strategy to landing pages to automated reporting — he owned it all and delivered results that spoke for themselves.",
    name:    "Client Name",   // TODO: Replace
    title:   "Marketing Manager", // TODO: Replace
    company: "Energy Company", // TODO: Replace
    avatar:  "CN",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="reveal text-center mb-14">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Social Proof
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0f145e] leading-tight">
            What Clients Say
          </h2>
        </div>

        {/* Active testimonial */}
        <div className="reveal">
          <div className="bg-gradient-to-br from-[#060a3e] to-[#1a237e] rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            {/* Decorative quote mark */}
            <div className="absolute top-6 right-8 text-[9rem] font-serif leading-none text-white/5 select-none">
              "
            </div>

            <p className="text-white/90 text-lg sm:text-xl leading-relaxed font-light italic relative z-10 mb-8">
              "{t.quote}"
            </p>

            <div className="flex items-center gap-4 relative z-10">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {t.avatar}
                {/* TODO: Replace with <img src={t.avatarUrl} alt={t.name} className="w-12 h-12 rounded-full object-cover" /> */}
              </div>
              <div>
                <p className="text-white font-bold">{t.name}</p>
                <p className="text-white/50 text-sm">
                  {t.title} · {t.company}
                </p>
              </div>
            </div>
          </div>

          {/* Dots navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? "w-8 h-3 bg-orange-500"
                    : "w-3 h-3 bg-gray-200 hover:bg-gray-300"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={() => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1))}
              className="p-2 rounded-full border border-gray-200 hover:border-orange-400 hover:text-orange-500 transition-colors"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setActive((a) => (a + 1) % testimonials.length)}
              className="p-2 rounded-full border border-gray-200 hover:border-orange-400 hover:text-orange-500 transition-colors"
              aria-label="Next"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
