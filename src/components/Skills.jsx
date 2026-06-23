import React from "react";

const toolCategories = [
  {
    category: "Paid Media",
    tools: [
      {
        name: "Meta Ads Manager",
        icon: "📊",
        // TODO: Swap emoji for real SVG logo if desired
      },
      {
        name: "Google Ads",
        icon: "🎯",
      },
    ],
  },
  {
    category: "Analytics & Reporting",
    tools: [
      { name: "Google Analytics", icon: "📈" },
      { name: "Excel / Google Sheets", icon: "📋" },
      { name: "Google Apps Script", icon: "⚙️" },
    ],
  },
  {
    category: "Creative & Content",
    tools: [
      { name: "Canva", icon: "🎨" },
    ],
  },
  {
    category: "AI & Automation",
    tools: [
      { name: "Claude AI", icon: "🤖" },
      { name: "AI Marketing Workflows", icon: "⚡" },
    ],
  },
];

const coreSkills = [
  { skill: "Meta Ads Strategy",         pct: 95 },
  { skill: "Lead Generation",           pct: 92 },
  { skill: "Campaign Reporting",        pct: 88 },
  { skill: "Marketing Automation",      pct: 85 },
  { skill: "Landing Page Development",  pct: 80 },
  { skill: "Content & Creative",        pct: 82 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="reveal text-center mb-16">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0f145e] leading-tight">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Skill bars */}
          <div className="reveal">
            <h3 className="text-lg font-bold text-[#0f145e] mb-7">Core Competencies</h3>
            <div className="space-y-5">
              {coreSkills.map((s) => (
                <div key={s.skill}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-700">{s.skill}</span>
                    <span className="text-sm font-semibold text-orange-500">{s.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0f145e] to-orange-500 rounded-full transition-all duration-1000"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tool chips by category */}
          <div className="reveal space-y-7">
            {toolCategories.map((cat) => (
              <div key={cat.category}>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.tools.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm hover:border-orange-400 hover:shadow-md transition-all duration-200 group cursor-default"
                    >
                      <span className="text-xl">{t.icon}</span>
                      {/* TODO: Replace emoji above with actual SVG/PNG logo of the tool */}
                      <span className="text-sm font-medium text-gray-700 group-hover:text-[#0f145e]">
                        {t.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
