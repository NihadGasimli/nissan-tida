const SUPABASE_URL = "https://zlkfumqlneprbzpgbayb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ocMCqzIpz8WCe-mSCcVZNw_ULvSxPhe";

window.supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

if (!window.supabaseClient) {
  console.error("Supabase SDK yüklənmədi. İnternet bağlantısını və ya CDN skriptini yoxlayın.");
}
