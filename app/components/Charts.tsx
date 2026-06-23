"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
  AreaChart, Area, CartesianGrid,
} from "recharts";
import type { CategoryCount } from "@/lib/types";

const PALETTE = ["#6366f1","#8b5cf6","#ec4899","#f59e0b","#10b981","#3b82f6","#ef4444"];

interface CategoryBarChartProps { data: CategoryCount[] }
export function CategoryBarChart({ data }: CategoryBarChartProps) {
  if (!data.length) return <Empty />;
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 90%)" vertical={false} />
        <XAxis dataKey="category" tick={{ fontSize: 11, fill: "hsl(215 16% 47%)" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "hsl(215 16% 47%)" }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip
          contentStyle={{ borderRadius: 10, border: "1px solid hsl(240 6% 90%)", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
          cursor={{ fill: "hsl(240 5% 96%)" }}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48}>
          {data.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

interface StatusPieProps { open: number; resolved: number }
export function StatusPieChart({ open, resolved }: StatusPieProps) {
  if (open + resolved === 0) return <Empty />;
  const data = [
    { name: "Нээлттэй", value: open },
    { name: "Шийдвэрлэсэн", value: resolved },
  ];
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} cx="50%" cy="44%" innerRadius={58} outerRadius={82}
          dataKey="value" paddingAngle={3} strokeWidth={0}>
          <Cell fill="#f59e0b" />
          <Cell fill="#10b981" />
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid hsl(240 6% 90%)" }} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

interface SparklineProps { data: { v: number }[]; color: string }
export function Sparkline({ data, color }: SparklineProps) {
  return (
    <ResponsiveContainer width="100%" height={48}>
      <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`sg-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2}
          fill={`url(#sg-${color})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function Empty() {
  return <div className="flex items-center justify-center h-[220px] text-sm text-muted-foreground">Өгөгдөл байхгүй</div>;
}
