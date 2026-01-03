"use client";
import Link from "next/link";
import Footer from "@/components/Footer";
import { authUserGithub } from "@/lib/supabase/server";

export default function LoginPage() {
    const handleAuthUserGithub = async () => {
        const url = await authUserGithub();
        if (url) {
            window.location.href = url;
        }
    }
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans overflow-x-hidden">
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center lg:justify-between px-8 lg:px-0">
        {/* Large Logo Column */}
        <div className="flex-1 flex items-center justify-center p-8 lg:p-10">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-14 lg:h-96 w-auto fill-white"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
          </svg>
        </div>

        {/* Content Column */}
        <div className="flex-1 w-full max-w-[600px] flex flex-col justify-center gap-12 py-8">
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight">
            Lo que está pasando ahora
          </h1>

          <div className="flex flex-col gap-8 w-full max-w-[300px]">
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl font-bold">Únete Hoy</h2>

              <button className="w-full bg-white text-black font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all active:scale-95 cursor-pointer">
                <svg viewBox="0 0 48 48" className="w-5 h-5">
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  ></path>
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  ></path>
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  ></path>
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  ></path>
                </svg>
                <span className="text-sm">Registrarse con Google</span>
              </button>

              <button className="w-full bg-white text-black font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all active:scale-95 cursor-pointer">
                <svg viewBox="0 0 384 512" className="w-4 h-4 fill-black">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-39-19.9-54.7-46-54.7-91.9 0-36.6 20.7-65.4 53.3-84.7a136.2 136.2 0 0 0-51.1-13c-35-1.6-64.3 21.6-80.1 21.6-15.6 0-48.4-19.5-74-19.5C85.5 140.2 36.7 184 36.7 274.6c0 43.1 12.8 91.3 28.3 135.3 18.2 51.1 59.8 126 102.8 124.7 23.3-.7 39.3-17.5 70.8-17.5 31.5 0 46.2 17.5 70.4 17.5 43.7-.6 81.5-74.5 92.4-110.1-35.1-17.9-54-46-54-85.8zM249.1 82c16.3-19.5 26.3-46.3 23.5-73-23.3 1.2-50.4 15.6-67.1 35.5-14.7 17.5-27.1 45.4-23.5 71.9 26.2.7 51.5-14.9 67.1-34.4z"></path>
                </svg>
                <span className="text-sm">Registrarse con Apple</span>
              </button>
              <button onClick={handleAuthUserGithub} className="w-full bg-white text-black font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all active:scale-95 cursor-pointer">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-black">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"></path>
                </svg>
                <span className="text-sm">Registrarse con GitHub</span>
              </button>

              <div className="flex items-center gap-2 w-full my-1">
                <div className="h-px bg-zinc-800 flex-1"></div>
                <span className="text-zinc-500 text-sm">o</span>
                <div className="h-px bg-zinc-800 flex-1"></div>
              </div>

              <button className="w-full bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold py-2.5 rounded-full transition-all active:scale-95 cursor-pointer text-[15px]">
                Crear cuenta
              </button>

              <p className="text-[11px] text-zinc-500 leading-tight pr-4">
                Al registrarte, aceptas los{" "}
                <Link href="#" className="text-[#1d9bf0] hover:underline">
                  Términos de servicio
                </Link>{" "}
                y la{" "}
                <Link href="#" className="text-[#1d9bf0] hover:underline">
                  Política de privacidad
                </Link>
                , incluida la política de{" "}
                <Link href="#" className="text-[#1d9bf0] hover:underline">
                  Uso de Cookies
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-4 mt-12">
              <h3 className="text-[17px] font-bold">¿Ya tienes una cuenta?</h3>
              <button className="w-full bg-black border border-zinc-700 hover:bg-zinc-900 text-[#1d9bf0] font-bold py-2.5 rounded-full transition-all active:scale-95 cursor-pointer text-[15px]">
                Iniciar sesión
              </button>

              {/* Extra Grok Button as per Image */}
              <button className="w-full bg-black border border-zinc-700 hover:bg-zinc-900 text-white font-bold py-2.5 rounded-full flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer text-[15px]">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-white"
                >
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm3.5-9h-7c-.276 0-.5.224-.5.5s.224.5.5.5h7c.276 0 .5-.224.5-.5s-.224-.5-.5-.5z"></path>
                </svg>
                Obtén Grok
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
