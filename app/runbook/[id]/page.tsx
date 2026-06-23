import { supabase } from "@/lib/supabase";
import RunbookDetail from "../../components/RunbookDetail";
import { notFound } from "next/navigation";
import type { RunbookEntry } from "@/lib/types";

export const revalidate = 0;

export default async function RunbookDetailPage({ params }: { params: { id: string } }) {
  const { data } = await supabase
    .from("runbook_entries")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!data) notFound();

  return <RunbookDetail entry={data as RunbookEntry} />;
}
