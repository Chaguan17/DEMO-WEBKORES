"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "./icons";

type ApprovalState = "pending" | "approved" | "changes";

interface Approval {
  id: string;
  tag: string;
  title: string;
  detail: string;
  meta: string;
  state: ApprovalState;
  resolvedAt?: string;
}

const initialApprovals: Approval[] = [
  {
    id: "encimera",
    tag: "Material",
    title: "Encimera de cocina",
    detail:
      "Calacatta Oro, 20 mm, canto recto. La muestra física está disponible en el estudio.",
    meta: "Solicitada el 12 dic 2026 · Equipo Fernando Artacho",
    state: "pending",
  },
  {
    id: "griferia",
    tag: "Cambio de alcance",
    title: "Grifería del baño principal",
    detail: "Acabado latón cepillado en lugar de cromado. Incremento estimado: +420 €.",
    meta: "Solicitada el 10 dic 2026 · Equipo Fernando Artacho",
    state: "pending",
  },
  {
    id: "distribucion",
    tag: "Distribución",
    title: "Cocina abierta al salón",
    detail: "Apertura del tabique a la zona de día y nueva isla central de 3,5 m.",
    meta: "Solicitada el 28 oct 2026 · Equipo Fernando Artacho",
    state: "approved",
    resolvedAt: "3 nov 2026",
  },
];

const stateLabel: Record<Exclude<ApprovalState, "pending">, string> = {
  approved: "Aprobado",
  changes: "Cambios solicitados",
};

export function PortalApprovals() {
  const [approvals, setApprovals] = useState<Approval[]>(initialApprovals);

  function decide(id: string, state: Exclude<ApprovalState, "pending">) {
    setApprovals((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, state, resolvedAt: "14 dic 2026" } : item,
      ),
    );
  }

  const pending = approvals.filter((item) => item.state === "pending").length;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Aprobaciones</p>
        <span
          className={`border px-2.5 py-1 text-[9.5px] uppercase tracking-[0.14em] ${
            pending > 0
              ? "border-clay/30 bg-clay/10 text-clay"
              : "border-olive/30 bg-olive/10 text-olive"
          }`}
        >
          {pending > 0 ? `${pending} pendientes` : "Todo al día"}
        </span>
      </div>

      <ul className="mt-5 space-y-4">
        {approvals.map((item) => (
          <li key={item.id} className="border border-line bg-bone/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[9.5px] uppercase tracking-[0.16em] text-ink/45">
                {item.tag}
              </span>
              {item.state === "pending" ? (
                <span className="border border-clay/30 bg-clay/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-clay">
                  Pendiente
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] ${
                    item.state === "approved"
                      ? "bg-olive/12 text-olive"
                      : "bg-ink/8 text-ink/65"
                  }`}
                >
                  <Check className="h-3 w-3" />
                  {stateLabel[item.state]}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-[24px] leading-tight">{item.title}</h3>
            <p className="mt-2 text-[13px] leading-[1.65] text-ink/60">{item.detail}</p>
            <p className="mt-3 text-[10.5px] uppercase tracking-[0.1em] text-ink/40">
              {item.meta}
            </p>

            {item.state === "pending" ? (
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => decide(item.id, "approved")}
                  className="inline-flex items-center gap-2.5 bg-ink px-4 py-2.5 text-[9.5px] uppercase tracking-[0.16em] text-bone transition-colors hover:bg-olive"
                >
                  <Check className="h-3.5 w-3.5" />
                  Aprobar
                </button>
                <button
                  type="button"
                  onClick={() => decide(item.id, "changes")}
                  className="inline-flex items-center gap-2 border border-line px-4 py-2.5 text-[9.5px] uppercase tracking-[0.16em] text-ink/65 transition-colors hover:border-ink hover:text-ink"
                >
                  Pedir cambios
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <p className="mt-4 flex items-center gap-2 text-[11px] text-ink/50">
                <span className="h-1 w-1 rounded-full bg-olive" aria-hidden="true" />
                Registrado el {item.resolvedAt} · Marta Ruiz
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
