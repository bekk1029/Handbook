// ============================================
// IT SUPPORT HANDBOOK — өгөгдөл шилжүүлэх script
// Ажиллуулах:
//   1) cd supabase-package
//   2) npm install @supabase/supabase-js
//   3) node 2-migrate.mjs
// ============================================

import { createClient } from "@supabase/supabase-js";
import { readFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const SUPABASE_URL = "https://ufshsdbdpiovdmfypmxz.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmc2hzZGJkcGlvdmRtZnlwbXh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyMzAxNjMsImV4cCI6MjA5NjgwNjE2M30.1NAzSbQingnrn1dm8nCRmJWgEHXAhXE237IJBW_RbXk";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const __dirname = dirname(fileURLToPath(import.meta.url));
const BUCKET = "screenshots";

// --- 1. Зургуудыг Storage руу upload хийх ---
async function uploadImages() {
  const dir = join(__dirname, "..", "screenshots");
  const files = readdirSync(dir).filter((f) => f.endsWith(".png"));
  const urlMap = {};

  for (const file of files) {
    const buf = readFileSync(join(dir, file));
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(file, buf, { contentType: "image/png", upsert: true });
    if (error) {
      console.error(`✗ ${file}: ${error.message}`);
    } else {
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(file);
      urlMap[file] = data.publicUrl;
      console.log(`✓ ${file} uploaded`);
    }
  }
  return urlMap;
}

// --- 2. Асуудлын өгөгдөл ---
function buildIssues(u) {
  return [
    {
      tab: 1, sort_order: 1,
      title: "Хуулга татуулах — Нэвтрэх мэдээлэл олдсонгүй",
      category: "Хуулга",
      problem: "Банк тал «Нэвтрэх мэдээлэл олдсонгүй» алдаа өгч байна.",
      solution: "Мэдээлэлээ шалгаад үзнэ үү. Хэрэв болохгүй бол PDF-ээр авах, эсвэл гараас тооцоолол хийнэ. PDF ч болохгүй бол: дансаа устгаад дахин нэмнэ.",
      cause: "Банк системийн талаас өгч буй алдаа.",
      image_urls: [],
    },
    {
      tab: 1, sort_order: 2,
      title: "Дараа засах case — алаг-адуу ургын овог",
      category: "Данс",
      problem: "Case дараа засах шаардлагатай байна.",
      solution: "Алаг-адуу ургын овог тохиргоог шалгаж дараа засна.",
      cause: "Тохиргоо хийгдэх шаардлагатай.",
      image_urls: [u["image8.png"]].filter(Boolean),
    },
    {
      tab: 1, sort_order: 3,
      title: "Ижил данс давхар бүртгэгдсэн",
      category: "Данс",
      problem: "Дансны хуулга алхам дээр ижил данс давхар бүртгэгдсэн байна. Доод хүү 31.2%-аар тохируулагдсан.",
      solution: "Процессоо буцааж, дахин шинээр үүсгэнэ үү. Дансны хуулга алхам дээр ижил данс давхар бүртгэгдээгүй эсэхийг шалгана.",
      cause: "Процесс үүсгэх явцад ижил данс хоёр удаа нэмэгдсэн.",
      image_urls: [u["image14.png"]].filter(Boolean),
    },
    {
      tab: 1, sort_order: 4,
      title: "Доод хүү өөрчлөх шаардлагатай",
      category: "Хүү",
      problem: "Доод хүүний тохиргоо буруу байна.",
      solution: "Доод хүүг өөрчлөх бол ЭУГ рүү хандана уу.",
      cause: "Системийн хүүний тохиргоо ЭУГ-аас удирдагддаг.",
      image_urls: [],
    },
    {
      tab: 1, sort_order: 5,
      title: "Барьцаа хөрөнгийн нэмэлт — PDF алдаа",
      category: "PDF",
      problem: "Барьцаа хөрөнгийн нэмэлт хэсэгт PDF оруулахад алдаа заана.",
      solution: "File шалгана уу. ЗМС дээр PDF хуулга болж байгаа эсэхийг link дээр дарж шалгана.",
      cause: "Файлын формат эсвэл хэмжээний асуудал байж болзошгүй.",
      image_urls: [u["image2.png"], u["image4.png"], u["image11.png"]].filter(Boolean),
    },
    {
      tab: 1, sort_order: 6,
      title: "Netcore нэвтрэх алдаа",
      category: "Систем",
      problem: "Netcore системд нэвтрэх боломжгүй, алдаа заана.",
      solution: "Энэ алдааны хувьд заавал өгөх хариулт байж болно. ЗМС дээр PDF хуулга болж байгаа эсэхийг шалгана — link дээр дарна.",
      cause: "Netcore системийн холболтын асуудал.",
      image_urls: [u["image7.png"], u["image9.png"]].filter(Boolean),
    },
    {
      tab: 2, sort_order: 1,
      title: "Харилцагчийн мэдээлэл солих",
      category: "Харилцагч",
      problem: "Харилцагчийн мэдээлэл солих шаардлагатай байна.",
      solution: "Зөвхөн нууц үед ашиглана. Харилцагчийн мэдээлэл солих боломжтой.",
      cause: "Аюулгүй байдлын шаардлагаар нууц горимд л хийнэ.",
      image_urls: [u["image3.png"], u["image1.png"], u["image10.png"], u["image5.png"]].filter(Boolean),
    },
    {
      tab: 3, sort_order: 1,
      title: "Мерчанийн 5.0 саяын зээл батлах алдаа",
      category: "Зээл",
      problem: "91014047 харилцагч дээр мерчанийн 5.0 саяын зээл батлахад алдаа заана.",
      solution: "ДСУХ-д хандаж тохиргоо хийлгүүлнэ.",
      cause: "Системийн тохиргоо ДСУХ-аас удирдагддаг тул тэднээс тохируулга хийлгэх шаардлагатай.",
      image_urls: [u["image13.png"], u["image6.png"], u["image12.png"]].filter(Boolean),
    },
  ];
}

// --- 3. Гүйцэтгэх ---
async function main() {
  console.log("1. Зургуудыг upload хийж байна...");
  const urlMap = await uploadImages();

  console.log("\n2. Хуучин өгөгдлийг цэвэрлэж байна...");
  await supabase.from("issues").delete().neq("id", 0);

  console.log("3. Шинэ өгөгдөл оруулж байна...");
  const issues = buildIssues(urlMap);
  const { error } = await supabase.from("issues").insert(issues);
  if (error) {
    console.error("✗ Алдаа:", error.message);
  } else {
    console.log(`✓ ${issues.length} асуудал амжилттай орлоо!`);
  }
  console.log("\nДууслаа. App-аа ажиллуулж шалгаарай.");
}

main();
