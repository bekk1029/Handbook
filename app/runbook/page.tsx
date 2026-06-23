import { supabase } from "@/lib/supabase";
import RunbookList from "../components/RunbookList";
import type { RunbookEntry } from "@/lib/types";

export const revalidate = 0;

export default async function RunbookPage() {
  const { data } = await supabase
    .from("runbook_entries")
    .select("*")
    .order("sort_order", { ascending: true });

  return <RunbookList entries={(data || []) as RunbookEntry[]} />;
}
