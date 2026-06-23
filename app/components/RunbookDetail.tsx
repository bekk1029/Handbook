"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Lightbulb, Monitor } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { RunbookEntry } from "@/lib/types";

const CAT_COLORS: Record<string, "default" | "success" | "warning" | "destructive" | "secondary"> = {
  "Хуулга": "default", "Данс": "secondary", "Харилцагч": "success",
  "Зээл": "success", "Систем": "secondary", "PDF": "destructive", "Хүү": "warning",
};

export default function RunbookDetail({ entry }: { entry: RunbookEntry }) {
  const steps = Array.isArray(entry.steps) ? entry.steps : [];

  return (
    <div className="max-w-2xl space-y-0">
      {/* Breadcrumb */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
        <Link href="/runbook"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ChevronLeft className="w-4 h-4" /> Runbook
        </Link>
      </motion.div>

      {/* Header card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant={CAT_COLORS[entry.category] ?? "secondary"}>{entry.category}</Badge>
              <Badge variant="outline">{entry.system_name}</Badge>
            </div>
            <h1 className="text-xl font-bold text-foreground mb-2">{entry.title}</h1>
            {entry.description && (
              <p className="text-sm text-muted-foreground">{entry.description}</p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Steps */}
      {steps.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground text-sm">Алхам бүртгэгдээгүй байна</div>
      ) : (
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border ml-0.5" />

          <div className="space-y-4">
            {steps.map((step, idx) => (
              <motion.div key={idx}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.07, duration: 0.35 }}
                className="relative pl-11">
                {/* Step circle */}
                <div className="absolute left-0 top-4 w-9 h-9 rounded-full bg-primary text-primary-foreground
                  flex items-center justify-center text-sm font-bold shadow-sm shadow-primary/30">
                  {step.step || idx + 1}
                </div>

                <Card className="hover:shadow-sm transition-shadow">
                  <CardContent className="p-5 space-y-3">
                    {/* Screen name */}
                    {step.screen && (
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                        <Monitor className="w-3.5 h-3.5" />
                        {step.screen}
                      </div>
                    )}

                    {/* Action */}
                    <p className="text-sm text-foreground font-medium">{step.action}</p>

                    {/* Screenshot */}
                    {step.image_url && (
                      <div className="rounded-lg overflow-hidden border border-border">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={step.image_url} alt={`Step ${step.step}`} className="w-full h-auto" />
                      </div>
                    )}

                    {/* Recommendation */}
                    {step.recommendation && (
                      <div className="flex gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-1">Зөвлөмж</p>
                          <p className="text-sm text-amber-800">{step.recommendation}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
