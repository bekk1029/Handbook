"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Save, FileText, Tag, Calendar, AlignLeft, Lightbulb, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import type { RunbookEntry } from "@/lib/types";

const CATEGORIES = ["Хуулга", "Данс", "Харилцагч", "Зээл", "Систем", "PDF", "Хүү", "Бусад"];

const CAT_COLORS: Record<string, string> = {
  "Хуулга": "#6366f1", "Данс": "#8b5cf6", "Харилцагч": "#10b981",
  "Зээл": "#22c55e", "Систем": "#64748b", "PDF": "#ef4444", "Хүү": "#f59e0b", "Бусад": "#94a3b8",
};

interface FormState {
  title: string; category: string; date: string;
  description: string; resolution: string;
  status: "open" | "resolved"; runbook_id: string;
}

export default function NewCaseForm({ runbookEntries }: { runbookEntries: RunbookEntry[] }) {
  const router = useRouter();
  const today  = new Date().toISOString().split("T")[0];

  const [form, setForm]   = useState<FormState>({ title: "", category: "Хуулга", date: today, description: "", resolution: "", status: "open", runbook_id: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true); setError(null);
    const { error: err } = await supabase.from("daily_cases").insert({
      title: form.title.trim(), category: form.category, date: form.date,
      description: form.description.trim() || null, resolution: form.resolution.trim() || null,
      status: form.status, runbook_id: form.runbook_id ? Number(form.runbook_id) : null,
    });
    if (err) { setError(err.message); setSaving(false); }
    else { router.push("/cases"); router.refresh(); }
  }

  const inputCls = "w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white/80 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all";
  const labelCls = "flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2";

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <Link href="/cases"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-indigo-600 transition-colors mb-4">
          <ChevronLeft className="w-4 h-4" /> Cases
        </Link>
        <h1 className="text-2xl font-bold text-slate-800">Шинэ case нэмэх</h1>
        <p className="text-slate-400 text-sm mt-1">Өдөр тутмын дэмжлэгийн бүртгэл</p>
      </motion.div>

      <form onSubmit={handleSubmit}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-5">

        {/* Left: main form */}
        <div className="col-span-2 space-y-4">
          {/* Title */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <label className={labelCls}><FileText className="w-3.5 h-3.5" /> Гарчиг <span className="text-red-400">*</span></label>
            <Input value={form.title} onChange={(e) => set("title", e.target.value)}
              placeholder="Асуудлын товч гарчиг" required
              className="h-11 rounded-xl text-base font-medium border-slate-200 focus:border-indigo-400 focus:ring-indigo-500/20" />
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <label className={labelCls}><AlignLeft className="w-3.5 h-3.5" /> Тайлбар</label>
            <textarea value={form.description} onChange={(e) => set("description", e.target.value)}
              placeholder="Асуудлын дэлгэрэнгүй тайлбар..."
              rows={4}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all resize-none" />
          </div>

          {/* Resolution */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <label className={labelCls}><Lightbulb className="w-3.5 h-3.5" /> Шийдэл / Хариу</label>
            <textarea value={form.resolution} onChange={(e) => set("resolution", e.target.value)}
              placeholder="Яаж шийдвэрлэсэн..."
              rows={3}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all resize-none" />
          </div>
        </div>

        {/* Right: sidebar fields */}
        <div className="space-y-4">
          {/* Category */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <label className={labelCls}><Tag className="w-3.5 h-3.5" /> Категори</label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button key={cat} type="button" onClick={() => set("category", cat)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all duration-150"
                  style={{
                    background: form.category === cat ? CAT_COLORS[cat] + "18" : "transparent",
                    borderColor: form.category === cat ? CAT_COLORS[cat] + "60" : "#e2e8f0",
                    color: form.category === cat ? CAT_COLORS[cat] : "#64748b",
                  }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <label className={labelCls}><Calendar className="w-3.5 h-3.5" /> Огноо</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              className={inputCls}
              style={{ colorScheme: "light" }}
            />
          </div>

          {/* Runbook */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <label className={labelCls}><Link2 className="w-3.5 h-3.5" /> Runbook холбох</label>
            <select value={form.runbook_id} onChange={(e) => set("runbook_id", e.target.value)}
              className={inputCls} style={{ cursor: "pointer" }}>
              <option value="">— Runbook сонгохгүй —</option>
              {runbookEntries.map((r) => (
                <option key={r.id} value={r.id}>[{r.category}] {r.title}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-3">Статус</p>
            <div className="space-y-2">
              {(["open", "resolved"] as const).map((s) => (
                <label key={s}
                  className="flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all"
                  style={{
                    borderColor: form.status === s ? (s === "open" ? "#f59e0b" : "#10b981") : "#f1f5f9",
                    background: form.status === s ? (s === "open" ? "#fefce8" : "#f0fdf4") : "transparent",
                  }}>
                  <input type="radio" name="status" value={s} checked={form.status === s}
                    onChange={() => set("status", s)} className="accent-indigo-600" />
                  <span className="text-sm font-medium" style={{ color: form.status === s ? (s === "open" ? "#b45309" : "#15803d") : "#64748b" }}>
                    {s === "open" ? "🟡 Нээлттэй" : "✅ Шийдвэрлэсэн"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">
              Алдаа: {error}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Button type="submit" disabled={saving} className="w-full h-10 rounded-xl">
              <Save className="w-4 h-4" />
              {saving ? "Хадгалж байна..." : "Хадгалах"}
            </Button>
            <Button type="button" variant="outline" asChild className="w-full h-10 rounded-xl">
              <Link href="/cases">Буцах</Link>
            </Button>
          </div>
        </div>
      </motion.div>
      </form>
    </div>
  );
}
