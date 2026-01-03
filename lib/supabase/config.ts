// Importa estos valores en tu aplicación
export const supabaseConfig = {
  // URL de tu proyecto Supabase
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  
  // Clave anónima para el cliente (segura para usar en el frontend)
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
};