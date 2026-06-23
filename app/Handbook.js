"use client";

import { useState } from "react";

const TAB_LABELS = {
  1: "Хуулга / Данс / Хүү",
  2: "Нууц / Харилцагч",
  3: "Зээл батлах алдаа",
};

const categoryColors = {
  "Хуулга": { bg: "#EFF6FF", text: "#1D4ED8", border: "#BFDBFE" },
  "Данс": { bg: "#F5F3FF", text: "#6D28D9", border: "#DDD6FE" },
  "Хүү": { bg: "#FFF7ED", text: "#C2410C", border: "#FED7AA" },
  "PDF": { bg: "#FEF2F2", text: "#B91C1C", border: "#FECACA" },
  "Систем": { bg: "#F8FAFC", text: "#475569", border: "#CBD5E1" },
  "Харилцагч": { bg: "#F0FDFA", text: "#0F766E", border: "#99F6E4" },
  "Зээл": { bg: "#F0FDF4", text: "#15803D", border: "#BBF7D0" },
};

function Img({ src }) {
  if (!src) return null;
  return (
    <div className="mt-2 rounded-lg overflow-hidden border border-gray-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="screenshot" className="w-full h-auto" />
    </div>
  );
}

function IssueCard({ issue, onExpand, expanded }) {
  const color = categoryColors[issue.category] || categoryColors["Систем"];
  return (
    <div
      className="border rounded-xl overflow-hidden mb-3 transition-all cursor-pointer"
      style={{
        borderColor: expanded ? "#3B5BDB" : "#E2E8F0",
        boxShadow: expanded ? "0 2px 12px rgba(59,91,219,0.10)" : undefined,
      }}
      onClick={() => onExpand(issue.id)}
    >
      <div className="flex items-center gap-3 px-4 py-3 bg-white">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full border"
          style={{ background: color.bg, color: color.text, borderColor: color.border }}
        >
          {issue.category}
        </span>
        <span className="flex-1 font-medium text-gray-800 text-sm">{issue.title}</span>
        <span className="text-gray-400 text-base select-none">{expanded ? "▲" : "▼"}</span>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-1 bg-white border-t border-gray-100 space-y-3">
          <div className="rounded-lg px-3 py-2" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: "#B91C1C" }}>⚠ Асуудал</p>
            <p className="text-sm text-gray-700">{issue.problem}</p>
          </div>
          <div className="rounded-lg px-3 py-2" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: "#15803D" }}>✓ Шийдэл</p>
            <p className="text-sm text-gray-700">{issue.solution}</p>
          </div>
          <div className="rounded-lg px-3 py-2" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: "#B45309" }}>💡 Шалтгаан</p>
            <p className="text-sm text-gray-700">{issue.cause}</p>
          </div>
          {issue.image_urls && issue.image_urls.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#6B7280" }}>📸 Дэлгэцийн зураг</p>
              <div className="space-y-2">
                {issue.image_urls.map((url, i) => <Img key={i} src={url} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Handbook({ issues, error }) {
  const [activeTab, setActiveTab] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [search, setSearch] = useState("");

  const tabIds = [...new Set(issues.map((i) => i.tab))].sort();
  const searchActive = search.trim().length > 0;

  const filtered = searchActive
    ? issues.filter((i) =>
        [i.title, i.category, i.problem, i.solution, i.cause]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : issues.filter((i) => i.tab === activeTab);

  const handleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  return (
    <div className="min-h-screen" style={{ background: "#F7F8FC" }}>
      <div style={{ background: "linear-gradient(135deg, #1A2980 0%, #26D0CE 100%)" }} className="px-6 py-5 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-2xl">🛠</span>
            <h1 className="text-white text-xl font-bold tracking-tight">IT Support Handbook</h1>
          </div>
          <p className="text-blue-100 text-sm ml-9">Асуудал · Шийдэл · Шалтгаан · Зураг</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="relative mb-4">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Асуудал хайх..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none shadow-sm"
            style={{ borderColor: search ? "#3B5BDB" : undefined }}
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm hover:text-gray-600">✕</button>
          )}
        </div>

        {error && <p className="text-center text-red-500 py-12 text-sm">Алдаа: {error}</p>}

        {!error && (
          <>
            {!searchActive && (
              <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                {tabIds.map((id) => (
                  <button
                    key={id}
                    onClick={() => { setActiveTab(id); setExpandedId(null); }}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border"
                    style={{
                      background: activeTab === id ? "#3B5BDB" : "white",
                      color: activeTab === id ? "white" : "#64748B",
                      borderColor: activeTab === id ? "#3B5BDB" : "#E2E8F0",
                    }}
                  >
                    {TAB_LABELS[id] || `Tab ${id}`}
                  </button>
                ))}
              </div>
            )}

            <p className="text-xs text-gray-400 mb-3">
              {filtered.length} асуудал{searchActive && ` · «${search}» хайлтын үр дүн`}
            </p>

            {filtered.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-3xl mb-2">🔎</p>
                <p className="text-sm">Тохирох асуудал олдсонгүй</p>
              </div>
            ) : (
              filtered.map((issue) => (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  expanded={expandedId === issue.id}
                  onExpand={handleExpand}
                />
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}
