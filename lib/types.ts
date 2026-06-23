export interface RunbookStep {
  step: number;
  screen: string;
  action: string;
  image_url?: string;
  recommendation?: string;
}

export interface RunbookEntry {
  id: number;
  title: string;
  category: string;
  system_name: string;
  description: string | null;
  steps: RunbookStep[];
  tags: string[];
  sort_order: number;
  created_at: string;
}

export interface DailyCase {
  id: number;
  date: string;
  title: string;
  category: string;
  runbook_id: number | null;
  description: string | null;
  resolution: string | null;
  status: "open" | "resolved";
  created_at: string;
}

export interface DashboardStats {
  total: number;
  open: number;
  resolved: number;
}

export interface CategoryCount {
  category: string;
  count: number;
}
