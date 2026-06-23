"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Search, Plus, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DailyCase } from "@/lib/types";

const stagger: Variants = { show: { transition: { staggerChildren: 0.05 } } };
const fadeUp: Variants  = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export default function CaseList({ cases, runbookMap }: {
  cases: DailyCase[];
  runbookMap: Record<number, string>;
}) {
  const [statusFilter, setStatusFilter] = useState<"Бүгд" | "open" | "resolved">("Бүгд");
  const [search, setSearch]             = useState("");

  const filtered = cases.filter((c) => {
    const matchStatus = statusFilter === "Бүгд" || c.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch = !q || [c.title, c.category, c.description ?? ""].join(" ").toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const filters: Array<"Бүгд" | "open" | "resolved"> = ["Бүгд", "open", "resolved"];
  const filterLabels: Record<string, string> = { "Бүгд": "Бүгд", open: "Нээлттэй", resolved: "Шийдвэрлэсэн" };

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between mb-7">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Cases</h1>
          <p className="text-muted-foreground text-sm mt-1">Өдөр тутмын дэмжлэгийн бүртгэл</p>
        </div>
        <Button asChild>
          <Link href="/cases/new"><Plus className="w-4 h-4" /> Шинэ case</Link>
        </Button>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Хайх..." className="pl-9" />
        </div>
        <div className="flex gap-2">
          {filters.map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200",
                statusFilter === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              )}>
              {filterLabels[s]}
            </button>
          ))}
        </div>
      </motion.div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-30" />
          <p className="text-sm">Бүртгэл олдсонгүй</p>
        </div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-2">
          {filtered.map((c) => {
            const runbook = c.runbook_id ? runbookMap[c.runbook_id] : null;
            return (
              <motion.div key={c.id} variants={fadeUp}>
                <Card className="hover:shadow-sm transition-shadow">
                  <CardContent className="flex items-center gap-4 p-4">
                    <Badge variant={c.status === "resolved" ? "success" : "warning"}>
                      {c.status === "resolved" ? "Шийдвэрлэсэн" : "Нээлттэй"}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{c.title}</p>
                      {c.description && (
                        <p className="text-xs text-muted-foreground truncate mt-0.5">{c.description}</p>
                      )}
                      {runbook && (
                        <Link href={`/runbook/${c.runbook_id}`}
                          className="text-xs text-primary hover:underline mt-0.5 inline-flex items-center gap-1">
                          <BookOpen className="w-3 h-3" /> {runbook}
                        </Link>
                      )}
                    </div>
                    <Badge variant="outline" className="shrink-0">{c.category}</Badge>
                    <span className="text-xs text-muted-foreground shrink-0 w-24 text-right">{c.date}</span>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
