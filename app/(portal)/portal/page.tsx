import Image from "next/image";
import Link from "next/link";
import { DownloadIcon, FileIcon } from "@/components/icons";
import { PortalApprovals } from "@/components/PortalApprovals";

const phases = [
  {
    n: "01",
    title: "Anteproyecto y diseño",
    status: "done",
    date: "12 sep 2026",
    note: "Dos propuestas de distribución aprobadas por Marta y Luis.",
  },
  {
    n: "02",
    title: "Proyecto y licencias",
    status: "done",
    date: "30 oct 2026",
    note: "Proyecto técnico entregado y licencia de obra concedida.",
  },
  {
    n: "03",
    title: "Ejecución de obra",
    status: "current",
    date: "En curso · 64%",
    note: "Previsión de finalización: 20 ene 2027. Visitas semanales del estudio.",
  },
  {
    n: "04",
    title: "Mobiliario y styling",
    status: "todo",
    date: "Feb 2027",
    note: "Pedido de mobiliario, textiles e iluminación.",
  },
  {
    n: "05",
    title: "Entrega y checklist",
    status: "todo",
    date: "Mar 2027",
    note: "Repaso final, remates y documentación del proyecto.",
  },
];

const documents = [
  {
    name: "Plano de distribución · Planta baja",
    meta: "PDF · 2,4 MB · v3",
    date: "18 nov 2026",
  },
  {
    name: "Memoria de materiales y acabados",
    meta: "PDF · 1,1 MB",
    date: "12 nov 2026",
  },
  {
    name: "Presupuesto cerrado",
    meta: "PDF · 480 KB · v3",
    date: "4 nov 2026",
  },
  {
    name: "Acta de reunión de obra",
    meta: "DOCX · 84 KB",
    date: "12 nov 2026",
  },
  {
    name: "Licencia de obra",
    meta: "PDF · 310 KB",
    date: "30 oct 2026",
  },
];

const photos = [
  { src: "/img/proj-05.jpg", label: "Salón · semana 6", date: "12 dic" },
  { src: "/img/gal-08.jpg", label: "Cocina · semana 6", date: "12 dic" },
  { src: "/img/gal-04.jpg", label: "Fachada · semana 5", date: "5 dic" },
];

const activity = [
  { date: "12 dic", text: "Fernando subió 4 fotos nuevas de obra." },
  { date: "12 dic", text: "Solicitud de aprobación: encimera de cocina." },
  { date: "10 dic", text: "Solicitud de aprobación: grifería del baño." },
  { date: "18 nov", text: "Nueva versión del plano de distribución (v3)." },
  { date: "3 nov", text: "Aprobaste la distribución de cocina abierta." },
];

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-bone lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="flex flex-col gap-9 bg-ink px-6 py-7 text-bone lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-bone/30 font-display text-[19px] leading-none">
              FA
            </span>
            <span className="text-[9px] uppercase leading-[1.5] tracking-[0.2em]">
              Fernando Artacho
              <span className="block opacity-50">Portal de cliente</span>
            </span>
          </div>
          <span className="mt-5 inline-block border border-clay/50 bg-clay/15 px-2.5 py-1 text-[8.5px] uppercase tracking-[0.16em] text-clay">
            Vista previa S3 · demo
          </span>
        </div>

        <div className="hidden border-y border-bone/15 py-5 lg:block">
          <p className="text-[8.5px] uppercase tracking-[0.2em] text-bone/40">Proyecto activo</p>
          <p className="mt-2 font-display text-[26px] leading-none">Casa Miraflores</p>
          <p className="mt-2 text-[11px] text-bone/50">La Moraleja, Madrid · 240 m²</p>
        </div>

        <nav aria-label="Portal" className="flex gap-5 overflow-x-auto lg:flex-col lg:gap-0">
          {[
            { href: "#resumen", label: "Resumen", active: true },
            { href: "#fases", label: "Fases", active: false },
            { href: "#fotos", label: "Fotos de obra", active: false },
            { href: "#aprobaciones", label: "Aprobaciones", active: false },
            { href: "#documentos", label: "Documentos", active: false },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between gap-6 whitespace-nowrap border-b border-bone/10 py-3 text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                item.active ? "text-bone" : "text-bone/45 hover:text-bone"
              }`}
            >
              {item.label}
              {item.active && <span className="h-1 w-1 rounded-full bg-clay" aria-hidden="true" />}
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-5">
          <div className="flex items-center gap-3 border-t border-bone/15 pt-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bone/10 text-[10px] tracking-wide">
              MR
            </span>
            <div className="text-[12px] leading-tight">
              Marta Ruiz
              <span className="mt-1 block text-[8.5px] uppercase tracking-[0.14em] text-bone/45">
                Cliente · Casa Miraflores
              </span>
            </div>
          </div>
          <Link
            href="/es"
            className="inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.16em] text-bone/45 transition-colors hover:text-bone"
          >
            ← Volver a la web
          </Link>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="border-b border-clay/20 bg-clay/10 px-6 py-3 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-clay md:px-10">
          Entorno de demostración · datos ficticios · el acceso real será con enlace mágico y RLS
          (Sprint 3)
        </div>

        <div className="px-6 py-8 md:px-10 md:py-10 xl:px-14">
          <header id="resumen" className="scroll-mt-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Proyecto · 2026 — 2027</p>
                <h1 className="mt-4 font-display text-[clamp(36px,4.6vw,64px)] leading-[0.95]">
                  Casa Miraflores
                </h1>
                <p className="mt-3 text-[13px] text-ink/55">
                  Reforma integral · La Moraleja, Madrid · 240 m²
                </p>
              </div>
              <span className="inline-flex items-center gap-2 border border-clay/30 bg-clay/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-clay">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden="true" />
                En obra
              </span>
            </div>

            <div className="mt-8 border border-line bg-paper p-5 md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="text-[13px]">
                  <span className="font-medium">Fase 3 de 5</span>
                  <span className="text-ink/50"> · Ejecución de obra</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-clay">64% completado</p>
              </div>
              <div className="mt-4 h-1 w-full bg-line">
                <div className="h-1 bg-clay" style={{ width: "64%" }} />
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-3 text-[10px] uppercase tracking-[0.12em] text-ink/40">
                <span>Inicio · 12 sep 2026</span>
                <span>Entrega prevista · 20 mar 2027</span>
              </div>
            </div>
          </header>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
            <div className="space-y-8">
              <section id="fases" className="scroll-mt-6 border border-line bg-paper p-6 md:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow">Fases del proyecto</p>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-ink/40">
                    Actualizado hoy
                  </span>
                </div>

                <ol className="mt-6">
                  {phases.map((phase) => (
                    <li
                      key={phase.n}
                      className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5 first:border-t-0 first:pt-0"
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border text-[10px] ${
                          phase.status === "done"
                            ? "border-olive bg-olive text-bone"
                            : phase.status === "current"
                              ? "border-clay text-clay"
                              : "border-line text-ink/35"
                        }`}
                      >
                        {phase.status === "done" ? (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="m4 12 5 5L20 6" />
                          </svg>
                        ) : (
                          phase.n
                        )}
                      </span>
                      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
                        <div>
                          <p
                            className={`font-display text-[22px] leading-tight ${
                              phase.status === "todo" ? "text-ink/45" : ""
                            }`}
                          >
                            {phase.title}
                          </p>
                          <p className="mt-1 max-w-md text-[12.5px] leading-relaxed text-ink/50">
                            {phase.note}
                          </p>
                        </div>
                        <span
                          className={`pt-1 text-[9.5px] uppercase tracking-[0.14em] ${
                            phase.status === "current" ? "text-clay" : "text-ink/40"
                          }`}
                        >
                          {phase.date}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="fotos" className="scroll-mt-6 border border-line bg-paper p-6 md:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow">Fotos de obra</p>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-ink/40">
                    Semana 6
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {photos.map((photo) => (
                    <figure key={photo.src}>
                      <div className="relative aspect-[4/3] overflow-hidden bg-line">
                        <Image
                          src={photo.src}
                          alt={`${photo.label} — avance de obra`}
                          fill
                          sizes="(min-width: 640px) 20vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2 flex items-center justify-between gap-2 text-[9.5px] uppercase tracking-[0.1em] text-ink/45">
                        <span>{photo.label}</span>
                        <span>{photo.date}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section id="documentos" className="scroll-mt-6 border border-line bg-paper p-6 md:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow">Documentos</p>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-ink/40">
                    {documents.length} archivos
                  </span>
                </div>

                <ul className="mt-5 divide-y divide-line">
                  {documents.map((document) => (
                    <li key={document.name} className="flex items-center justify-between gap-4 py-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-ink/50">
                          <FileIcon />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] leading-snug">{document.name}</p>
                          <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.1em] text-ink/40">
                            {document.meta} · {document.date}
                          </p>
                        </div>
                      </div>
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-ink/40"
                        title="Descarga disponible con Storage privado (S3)"
                      >
                        <DownloadIcon />
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[10px] leading-relaxed text-ink/40">
                  Las descargas se activan con Storage privado y URLs firmadas en el Sprint 3.
                </p>
              </section>
            </div>

            <div className="space-y-8">
              <section id="aprobaciones" className="scroll-mt-6 border border-line bg-paper p-6 md:p-7">
                <PortalApprovals />
              </section>

              <section className="border border-line bg-paper p-6 md:p-7">
                <p className="eyebrow">Actividad reciente</p>
                <ul className="mt-5 space-y-3.5">
                  {activity.map((event) => (
                    <li key={`${event.date}-${event.text}`} className="flex gap-4">
                      <span className="w-10 shrink-0 text-[9.5px] uppercase tracking-[0.1em] text-ink/35">
                        {event.date}
                      </span>
                      <span className="text-[12.5px] leading-snug text-ink/65">{event.text}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="border border-line bg-bone px-4 py-3 text-[10px] leading-relaxed text-ink/45">
                Mockup del Sprint 3. En producción: Supabase Auth, Storage privado, RLS por
                cliente y notificaciones por email con Resend.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
