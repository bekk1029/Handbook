"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { RunbookEntry } from "@/lib/types";

const CAT_COLORS: Record<string, "default" | "success" | "warning" | "destructive" | "secondary"> = {
  "Хуулга":    "default",
  "Данс":      "secondary",
  "Харилцагч": "success",
  "Зээл":      "success",
  "Систем":    "secondary",
  "PDF":       "destructive",
  "Хүү":       "warning",
};

const stagger: Variants = { show: { transition: { staggerChildren: 0.07 } } };
const fadeUp: Variants  = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function RunbookList({ entries }: { entries: RunbookEntry[] }) {
  const [search, setSearch]       = useState("");
  const [filterCat, setFilterCat] = useState("Бүгд");

  const categories = ["Бүгд", ...Array.from(new Set(entries.map((e) => e.category)))];

  const filtered = entries.filter((e) => {
    const matchCat    = filterCat === "Бүгд" || e.category === filterCat;
    const q           = search.toLowerCase();
    const matchSearch = !q || [e.title, e.category, e.description ?? ""].join(" ").toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
        <h1 className="text-2xl font-bold text-foreground">Runbook</h1>
        <p className="text-muted-foreground text-sm mt-1">Алхам алхамаар дэлгэцийн зааварчилгаа</p>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Хайх..." className="pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilterCat(cat)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200",
                filterCat === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              )}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-sm">Тохирох зааварчилгаа олдсонгүй</p>
        </div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show"
          className="grid grid-cols-2 gap-4">
          {filtered.map((entry) => (
            <motion.div key={entry.id} variants={fadeUp}>
              <Link href={`/runbook/${entry.id}`}>
                <Card className="h-full hover:shadow-md hover:border-primary/30 transition-all duration-300 group">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant={CAT_COLORS[entry.category] ?? "secondary"}>
                        {entry.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{entry.system_name}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                      {entry.title}
                    </h3>
                    {entry.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{entry.description}</p>
                    )}
                    <div className="flex items-center gap-1 text-xs text-primary font-medium mt-auto">
                      {(entry.steps?.length ?? 0)} алхам
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
