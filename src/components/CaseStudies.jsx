import React from "react";

/**
 * TODO: Replace placeholder values with real client data.
 * Each card has: tag (industry/service), title, client (optional), metrics array, description.
 */
const cases = [
  {
    tag: "Meta Ads · Solar · Australia",
    title: "Scaled Lead Volume While Cutting CPL",
    client: "Client A — Solar Installer, Australia", // TODO: Replace with real client name or "Confidential"
    metrics: [
      { value: "X%",   label: "Reduction in Cost-Per-Lead" },
      { value: "$X K", label: "Monthly Ad Spend Managed"   },
      { value: "X K+", label: "Leads Generated"            },
    ],
    description:
      // TODO: Replace with real case study description (3-4 sentences about the challenge, approach, and outcome)
      "Ran end-to-end Meta Ads campaigns for a solar installation company targeting Australian homeowners. Developed audience segmentation strategy, tested multiple creative angles, and implemented a lead routing system that improved contact rates significantly. Achieved consistent CPL reductions over a X-month engagement while scaling monthly spend.",
    accent: "orange",
  },
  {
    tag: "Lead Generation · Solar · India",
    title: "Built a Lead Generation Engine from Scratch",
    client: "Client B — Solar Brand, India", // TODO: Replace with real client name or "Confidential"
    metrics: [
      { value: "X K+", label: "Leads in X Months"        },
      { value: "X%",   label: "Lead-to-Appointment Rate" },
      { value: "X",    label: "Campaigns Launched"       },
    ],
    description:
      // TODO: Replace with real case study description
      "Designed and launched a full-funnel lead generation system for a solar brand entering the Indian residential market. Built landing pages, configured Meta Ads campaigns, set up CRM integrations, and created automated follow-up workflows. Delivered X,000+ leads within the first X months of operations.",
    accent: "blue",
  },
  {
    tag: "Marketing Operations · Reporting",
    title: "Automated Reporting & Campaign Operations",
    client: "Multi-Client Engagement", // TODO: Replace with real client name or context
    metrics: [
      { value: "X hrs", label: "Saved Weekly on Reporting" },
      { value: "X+",    label: "Dashboards Built"          },
      { value: "X%",    label: "Faster Campaign Iteration" },
    ],
    description:
      // TODO: Replace with real case study description
      "Developed automated reporting pipelines using Google Sheets, Apps Script, and AI tools — consolidating data from Meta Ads Manager and Google Analytics into weekly client-ready dashboards. Reduced manual reporting time by X hours per week and enabled faster decision-making for campaign optimisation.",
    accent: "orange",
  },
  {
    tag: "Campaign Strategy · Cross-Market",
    title: "Cross-Market Performance Campaign Strategy",
    client: "Solar Group — AU & IN Markets", // TODO: Replace with real client name or "Confidential"
    metrics: [
      { value: "2",    label: "Markets Managed Simultaneously" },
      { value: "$X M", label: "Total Ad Spend Managed"         },
      { value: "X%",   label: "Avg. ROAS Improvement"          },
    ],
    description:
      // TODO: Replace with real case study description
      "Managed simultaneous performance marketing campaigns across Australia and India for a solar energy group — each market with its own targeting approach, creative strategy, and budget allocation. Developed a unified campaign reporting framework that gave leadership clear visibility across both markets in a single view.",
    accent: "blue",
  },
];

const accentMap = {
  orange: {
    tag:    "bg-orange-50 text-orange-600 border-orange-200",
    metric: "text-orange-500",
    bar:    "bg-orange-500",
  },
  blue: {
    tag:    "bg-blue-50 text-blue-700 border-blue-200",
    metric: "text-[#0f145e]",
    bar:    "bg-[#0f145e]",
  },
};

export default function CaseStudies() {
  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Proof of Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0f145e] leading-tight">
            Case Studies &amp; Results
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-lg">
            Real campaigns. Real outcomes. Numbers to be filled with your actual data.
          </p>
        </div>

        {/* Cards */}
        <div className="reveal stagger grid sm:grid-cols-2 gap-7">
          {cases.map((c) => {
            const a = accentMap[c.accent];
            return (
              <div
                key={c.title}
                className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Top bar */}
                <div className={`h-1.5 w-full ${a.bar}`} />

                <div className="p-7">
                  {/* Tag + client */}
                  <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${a.tag}`}>
                      {c.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0f145e] mb-1">{c.title}</h3>
                  <p className="text-xs text-gray-400 mb-5">{c.client}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {c.metrics.map((m) => (
                      <div key={m.label} className="text-center bg-gray-50 rounded-xl py-3 px-1">
                        <p className={`text-2xl font-extrabold ${a.metric}`}>{m.value}</p>
                        <p className="text-xs text-gray-400 mt-0.5 leading-tight">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed">{c.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="reveal text-center mt-10 text-sm text-gray-400">
          * Placeholder metrics — replace with your actual results before publishing.
        </p>
      </div>
    </section>
  );
}
