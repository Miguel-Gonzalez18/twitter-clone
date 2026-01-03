import Link from "next/link";

const FOOTER_LINKS = [
  "Información",
  "Descarga la app de X",
  "Grok",
  "Centro de Ayuda",
  "Condiciones de Servicio",
  "Política de Privacidad",
  "Política de cookies",
  "Accesibilidad",
  "Información de anuncios",
  "Blog",
  "Empleos",
  "Recursos para marcas",
  "Publicidad",
  "Marketing",
  "X para empresas",
  "Desarrolladores",
  "Noticias",
  "Configuración",
];

export default function Footer() {
  return (
    <footer className="w-full py-4 px-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[13px] text-zinc-500 pb-8">
      {FOOTER_LINKS.map((link) => (
        <Link
          key={link}
          href="#"
          className="hover:underline transition-all whitespace-nowrap"
        >
          {link}
        </Link>
      ))}
      <span className="whitespace-nowrap">© 2026 X Corp.</span>
    </footer>
  );
}
