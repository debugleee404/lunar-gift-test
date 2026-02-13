/**
 * Supabase 클라이언트
 * 로컬: .env에 VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
 * GitHub Pages: 레포 Settings → Secrets에 등록 후 deploy.yml에서 env로 주입
 */
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase: VITE_SUPABASE_URL 또는 VITE_SUPABASE_ANON_KEY가 없습니다. .env를 확인하세요.')
}

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null
