import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { vercelMedia } from "./scripts/vercel-media";

// Vercel deployments use the owner's own Supabase project instead of the Lovable-managed backend.
// These are public browser keys and override any older values in Vercel's environment settings.
if (process.env.VERCEL) {
  process.env.VITE_SUPABASE_URL = "https://izwnsbtbgsiayuzxtwnb.supabase.co";
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HHmmKgobtehwKHGKLrS2JQ_CpezKaZx";
  process.env.VITE_SUPABASE_PROJECT_ID = "izwnsbtbgsiayuzxtwnb";
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [vercelMedia(), react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
