import { supabase } from "@/lib/supabase";
import Dashboard from "./components/Dashboard";
import type { DailyCase, CategoryCount } from "@/lib/types";

export const revalidate = 0;

export default async function Page() {
  const { data } = await supabase
    .from("daily_cases")
    .select("id, date, title, category, status, description, runbook_id")
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  const allCases: DailyCase[] = (data || []) as DailyCase[];

  const stats = {
    total: allCases.length,
    open: allCases.filter((c) => c.status === "open").length,
    resolved: allCases.filter((c) => c.status === "resolved").length,
  };

  const catMap: Record<string, number> = {};
  allCases.forEach((c) => { catMap[c.category] = (catMap[c.category] || 0) + 1; });
  const categoryData: CategoryCount[] = Object.entries(catMap)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <Dashboard
      stats={stats}
      recentCases={allCases.slice(0, 8)}
      categoryData={categoryData}
      allCases={allCases}
    />
  );
}
