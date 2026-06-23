-- ============================================
-- IT SUPPORT HANDBOOK — Supabase schema v2
-- Supabase Dashboard → SQL Editor дотор хуулж RUN дарна
-- ============================================

-- ── 1. Runbook entries (step-by-step зааварчилгаа) ──────────────────
create table if not exists runbook_entries (
  id serial primary key,
  title text not null,
  category text not null,
  system_name text not null default 'NETCORE',
  description text,
  steps jsonb not null default '[]',
  -- steps format:
  -- [{ "step": 1, "screen": "CUSTDETAIL", "action": "...", "image_url": "...", "recommendation": "..." }]
  tags text[] default '{}',
  sort_order integer default 0,
  created_at timestamp default now()
);

alter table runbook_entries enable row level security;
drop policy if exists "runbook allow all" on runbook_entries;
create policy "runbook allow all" on runbook_entries for all using (true) with check (true);

-- ── 2. Daily case log (өдөр тутмын бүртгэл) ────────────────────────
create table if not exists daily_cases (
  id serial primary key,
  date date not null default current_date,
  title text not null,
  category text not null,
  runbook_id integer references runbook_entries(id) on delete set null,
  description text,
  resolution text,
  status text not null default 'open' check (status in ('open', 'resolved')),
  created_at timestamp default now()
);

alter table daily_cases enable row level security;
drop policy if exists "cases allow all" on daily_cases;
create policy "cases allow all" on daily_cases for all using (true) with check (true);

-- ── 3. Legacy issues table (хуучин өгөгдөл) ─────────────────────────
create table if not exists issues (
  id serial primary key,
  tab integer not null,
  title text not null,
  category text not null,
  problem text,
  solution text,
  cause text,
  note text,
  image_urls text[] default '{}',
  sort_order integer default 0,
  created_at timestamp default now()
);

alter table issues enable row level security;
drop policy if exists "allow all read" on issues;
create policy "allow all read" on issues for select using (true);
drop policy if exists "allow all insert" on issues;
create policy "allow all insert" on issues for insert with check (true);
drop policy if exists "allow all update" on issues;
create policy "allow all update" on issues for update using (true);
drop policy if exists "allow all delete" on issues;
create policy "allow all delete" on issues for delete using (true);

-- ── 4. Sample runbook data ───────────────────────────────────────────
insert into runbook_entries (title, category, system_name, description, steps, sort_order) values
(
  'Банк хуулга дутуу татагдсан',
  'Хуулга',
  'NETCORE',
  'Харилцагчийн банк хуулга хугацааны мужид дутуу татагдах асуудал',
  '[
    {"step": 1, "screen": "CUSTDETAIL", "action": "CUSTDETAIL дэлгэц рүү орж харилцагчийн регистрийг оруулна", "image_url": "", "recommendation": ""},
    {"step": 2, "screen": "CUSTDETAIL → Банк хуулга", "action": "\"Банк хуулга\" табыг дарна", "image_url": "", "recommendation": ""},
    {"step": 3, "screen": "Банк хуулга → Огноо шүүлт", "action": "Сонгосон огноог шалгана, данс зөв сонгогдсон эсэхийг баталгаажуулна", "image_url": "", "recommendation": "Сонгосон хугацаанд тухайн данс дээр гүйлгээ хийгдээгүй байгаа тул хуулга дутуу татагдсан байна. Харилцагчид огноог өргөтгөж шалгахыг зөвлөнө."}
  ]',
  1
),
(
  'Нэвтрэх мэдээлэл олдсонгүй алдаа',
  'Хуулга',
  'NETCORE',
  'Банк тал «Нэвтрэх мэдээлэл олдсонгүй» алдаа өгч байгаа үед',
  '[
    {"step": 1, "screen": "CUSTDETAIL", "action": "CUSTDETAIL дэлгэц рүү орж харилцагчийн данс шалгана", "image_url": "", "recommendation": ""},
    {"step": 2, "screen": "CUSTDETAIL → Банк хуулга", "action": "Банк хуулга авах боломжгүй бол PDF хуулга сонголтыг туршина", "image_url": "", "recommendation": "PDF ч болохгүй бол: дансаа устгаад дахин нэмнэ. Банк системийн талаас өгч буй алдаа тул ЗМС рүү мэдэгдэнэ."}
  ]',
  2
),
(
  'Харилцагчийн мэдээлэл солих',
  'Харилцагч',
  'NETCORE',
  'Харилцагчийн үндсэн мэдээллийг нууц горимд солих',
  '[
    {"step": 1, "screen": "CUSTDETAIL", "action": "CUSTDETAIL дэлгэц рүү орж харилцагчийг хайна", "image_url": "", "recommendation": ""},
    {"step": 2, "screen": "CUSTDETAIL → Харилцах", "action": "\"Харилцах\" табыг нээнэ", "image_url": "", "recommendation": ""},
    {"step": 3, "screen": "Харилцах → Засах", "action": "Нууц горим идэвхжүүлж мэдээллийг засна", "image_url": "", "recommendation": "Зөвхөн нууц үед ашиглана. Аюулгүй байдлын шаардлагаар нууц горимд л хийнэ."}
  ]',
  3
),
(
  'Мерчанийн зээл батлах алдаа',
  'Зээл',
  'NETCORE',
  '5.0 саяын мерчан зээл батлахад алдаа гарах үед',
  '[
    {"step": 1, "screen": "Зээл → Батлах", "action": "Зээлийн батлах дэлгэц рүү орно", "image_url": "", "recommendation": ""},
    {"step": 2, "screen": "Зээл → Харилцагч шалгалт", "action": "Харилцагчийн мэдээлэл бүрэн эсэхийг шалгана", "image_url": "", "recommendation": "Алдаа давтагдвал ДСУХ-д хандаж тохиргоо хийлгүүлнэ. Системийн тохиргоо ДСУХ-аас удирдагддаг."}
  ]',
  4
)
on conflict do nothing;
