"use server";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseConfig } from "./config";
//types
import { Database } from "@/lib/types/supabase.types";

export async function createClient() {
    const cookieStore = await cookies();

    return createServerClient<Database>(
        supabaseConfig.url,
        supabaseConfig.anonKey,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll()
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
                    } catch {
                        // The `setAll` method was called from a Server Component.
                        // This can be ignored if you have middleware refreshing
                        // user sessions.
                    }
                },
            },
        }
    );
}

export async function getPost() {
    const supabase = await createClient();
    const { data, error } = await supabase.from("posts").select("*");
    return { data, error };
}

export async function authUserGithub() {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
            redirectTo: "http://localhost:3000/auth/callback",
        },
    })
    if (error) {
        throw error;
    }
    if (data.url) {
        return data.url;
    }
}

export async function sigOutUser() {
    const supabase = await createClient();
    await supabase.auth.signOut();
}