import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import type { Entry } from './editorial';
export function publicClient() {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  return createClient<Database>(process.env['SUPABASE_URL']!, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey',key); return fetch(input,{...init,headers}); } } });
}
export async function resolveImages<T extends Entry>(entries: T[], client: ReturnType<typeof publicClient>): Promise<T[]> {
 return Promise.all(entries.map(async e => { if (!e.image_url.startsWith('storage:')) return e; const { data,error } = await client.storage.from('editorial-images').createSignedUrl(e.image_url.slice(8),3600); if (error) throw new Error('Não foi possível carregar a fotografia.'); return {...e,image_url:data.signedUrl}; }));
}
