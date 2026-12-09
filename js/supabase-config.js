// Supabase 設定：2026-12-09 起改用「角爸塔羅共用會員中心」（跟模擬占同一個專案、同一批會員）
// anon key 本來就是公開的；service_role key 絕對不能放這裡。
const SUPABASE_URL = 'https://vnjtwhcjzlpqhfukuzrd.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZuanR3aGNqemxwcWhmdWt1enJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTI5OTgsImV4cCI6MjExMTg4ODk5OH0.wY3I461Gwc_JbGfI0dY2X8f8kytQ-oE5Sh35AIXl7o8';

// 注意：不能取名為 supabase，會跟函式庫本身的全域變數撞名（2025-12 之後登入壞掉的原因）
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function isSupabaseConfigured() {
    return !!(SUPABASE_URL && SUPABASE_ANON_KEY);
}
