import { createClient } from '@supabase/supabase-js';

let supabase = null;

export const getSupabase = () => {
    if (supabase) return supabase;

    console.log('[Supabase] Initializing Supabase client...');

    // Priority 1: Local Storage (Client Override)
    const settings = localStorage.getItem('pharmacy_settings');
    if (settings) {
        try {
            const { dbUrl, apiKey } = JSON.parse(settings);
            if (dbUrl && apiKey) {
                console.log('[Supabase] Using credentials from localStorage');
                supabase = createClient(dbUrl, apiKey);
                return supabase;
            }
        } catch (error) {
            console.error('[Supabase] Error parsing localStorage settings:', error);
        }
    }

    // Priority 2: Environment Variables
    const envUrl = import.meta.env.VITE_SUPABASE_URL;
    const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    console.log('[Supabase] Environment variables:', {
        hasUrl: !!envUrl,
        hasKey: !!envKey,
        url: envUrl ? envUrl.substring(0, 30) + '...' : 'undefined'
    });

    if (envUrl && envKey) {
        console.log('[Supabase] Using credentials from environment variables');
        supabase = createClient(envUrl, envKey);
        return supabase;
    }

    // No credentials available - app will run in localStorage-only mode
    console.warn('[Supabase] No Supabase credentials found');
    console.log('[Supabase] App will run in offline mode (localStorage only)');
    console.log('[Supabase] To enable cloud sync, provide credentials via:');
    console.log('[Supabase]   1. Environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)');
    console.log('[Supabase]   2. Settings page in the application');
    return null;

};

export const resetSupabase = () => {
    supabase = null;
};
