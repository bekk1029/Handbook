import { supabase } from "@/lib/supabase";
import NewCaseForm from "../../components/NewCaseForm";
import type { RunbookEntry } from "@/lib/types";

export const revalidate = 0;

export default async function NewCasePage() {
  const { data } = await supabase
    .from("runbook_entries")
    .select("id, title, category, system_name, description, steps, tags, sort_order, created_at")
    .order("sort_order", { ascending: true });

  return <NewCaseForm runbookEntries={(data || []) as RunbookEntry[]} />;
}
