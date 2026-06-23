import { supabase } from "@/lib/supabase";
import CaseList from "../components/CaseList";
import type { DailyCase } from "@/lib/types";

export const revalidate = 0;

export default async function CasesPage() {
  const [{ data: cases }, { data: runbook }] = await Promise.all([
    supabase
      .from("daily_cases")
      .select("id, date, title, category, status, description, resolution, runbook_id")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase.from("runbook_entries").select("id, title"),
  ]);

  const runbookMap: Record<number, string> = Object.fromEntries(
    (runbook || []).map((r) => [r.id, r.title])
  );

  return <CaseList cases={(cases || []) as DailyCase[]} runbookMap={runbookMap} />;
}
