import { createClient } from "@supabase/supabase-js";

// Эдгээр утгыг .env.local-аас уншина. Хэрэв байхгүй бол доорх default ашиглана.
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ufshsdbdpiovdmfypmxz.supabase.co";

const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmc2hzZGJkcGlvdmRtZnlwbXh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyMzAxNjMsImV4cCI6MjA5NjgwNjE2M30.1NAzSbQingnrn1dm8nCRmJWgEHXAhXE237IJBW_RbXk";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
