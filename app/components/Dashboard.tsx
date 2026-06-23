"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { TrendingUp, AlertCircle, CheckCircle2, BookOpen, ArrowRight, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CategoryBarChart, StatusPieChart } from "./Charts";
import type { DashboardStats, CategoryCount, DailyCase } from "@/lib/types";

const stagger: Variants = { show: { transition: { staggerChildren: 0.1 } } };
const fadeUp: Variants  = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } } };

interface StatCardProps {
  label: string;
  value: number;
  total: number;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  barColor: string;
  sub: string;
}

function StatCard({ label, value, total, icon: Icon, iconBg, iconColor, barColor, sub }: StatCardProps) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <motion.div variants={fadeUp}
      className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl" style={{ background: iconBg }}>
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-slate-600">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
      <p className="text-slate-500 text-xs font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-slate-800 mb-1">{value.toLocaleString()}</p>
      <p className="text-xs text-slate-400 mb-3">{sub}</p>
      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] font-semibold text-slate-400">
          <span>{value} / {total}</span>
          <span>{pct}%</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: barColor }}
          />
        </div>
      </div>
    </motion.div>
  );
}

interface Props {
  stats: DashboardStats;
  recentCases: DailyCase[];
  categoryData: CategoryCount[];
  allCases: DailyCase[];
}

export default function Dashboard({ stats, recentCases, categoryData, allCases }: Props) {
  const todayStr    = new Date().toISOString().split("T")[0];
  const todayCount  = allCases.filter((c) => c.date === todayStr).length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">
          Өнөөдөр <span className="font-semibold text-indigo-600">{todayCount}</span> шинэ case ·{" "}
          {new Date().toLocaleDateString("mn-MN", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </motion.div>

      {/* Stat cards */}
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-3 gap-4">
        <StatCard
          label="Нийт cases"
          value={stats.total}
          total={stats.total || 1}
          icon={TrendingUp}
          iconBg="#EEF2FF"
          iconColor="#6366f1"
          barColor="linear-gradient(90deg,#6366f1,#8b5cf6)"
          sub="Бүх нийт бүртгэл"
        />
        <StatCard
          label="Нээлттэй"
          value={stats.open}
          total={stats.total || 1}
          icon={AlertCircle}
          iconBg="#FEF9C3"
          iconColor="#ca8a04"
          barColor="linear-gradient(90deg,#f59e0b,#fbbf24)"
          sub="Шийдвэрлэгдэх шаардлагатай"
        />
        <StatCard
          label="Шийдвэрлэсэн"
          value={stats.resolved}
          total={stats.total || 1}
          icon={CheckCircle2}
          iconBg="#DCFCE7"
          iconColor="#16a34a"
          barColor="linear-gradient(90deg,#10b981,#34d399)"
          sub="Амжилттай хаагдсан"
        />
      </motion.div>

      {/* Charts */}
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="grid grid-cols-5 gap-4">
        <div className="col-span-3 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-bold text-slate-700">Категориор</p>
              <p className="text-xs text-slate-400">Нийт case тоо</p>
            </div>
          </div>
          <CategoryBarChart data={categoryData} />
        </div>
        <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="mb-4">
            <p className="text-sm font-bold text-slate-700">Статус харьцаа</p>
            <p className="text-xs text-slate-400">Нийт бүртгэл</p>
          </div>
          <StatusPieChart open={stats.open} resolved={stats.resolved} />
        </div>
      </motion.div>

      {/* Recent cases */}
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
          <div>
            <p className="text-sm font-bold text-slate-700">Сүүлийн cases</p>
            <p className="text-xs text-slate-400">{recentCases.length} бүртгэл</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/cases" className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
              See More <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        {recentCases.length === 0 ? (
          <div className="py-14 text-center text-slate-400">
            <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-25" />
            <p className="text-sm">Бүртгэл байхгүй</p>
            <Button variant="outline" size="sm" asChild className="mt-3">
              <Link href="/cases/new">Шинэ case нэмэх</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_100px] gap-4 px-5 py-2.5 border-b border-slate-50 bg-slate-50/60">
              {["Гарчиг", "Категори", "Статус", "Огноо"].map((h) => (
                <p key={h} className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{h}</p>
              ))}
            </div>
            {recentCases.map((c, i) => (
              <motion.div key={c.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.04, duration: 0.3 }}
                className="grid grid-cols-[2fr_1fr_1fr_100px] gap-4 items-center px-5 py-3.5 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: `hsl(${(c.id * 47) % 360}, 65%, 55%)` }}>
                    {c.title.charAt(0)}
                  </div>
                  <p className="text-sm font-medium text-slate-700 truncate">{c.title}</p>
                </div>
                <p className="text-xs text-slate-500">{c.category}</p>
                <Badge variant={c.status === "resolved" ? "success" : "warning"}>
                  {c.status === "resolved" ? "Шийдвэрлэсэн" : "Нээлттэй"}
                </Badge>
                <p className="text-xs text-slate-400 text-right">{c.date}</p>
              </motion.div>
            ))}
          </>
        )}
      </motion.div>
    </div>
  );
}
