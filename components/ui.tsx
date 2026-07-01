"use client";

import { ReactNode } from "react";

// ---------- Bloque de pregunta ----------
export function Campo({
  etiqueta,
  ayuda,
  children,
}: {
  etiqueta: string;
  ayuda?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-7">
      <label className="block font-serif text-lg text-tinta mb-1 leading-snug">
        {etiqueta}
      </label>
      {ayuda && (
        <p className="text-sm text-tintaSuave mb-2 leading-relaxed">{ayuda}</p>
      )}
      {children}
    </div>
  );
}

// ---------- Área de texto larga ----------
export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full rounded-2xl border border-arenaDark bg-white/70 px-4 py-3 text-tinta placeholder:text-tintaSuave/60 outline-none transition focus:border-acento focus:bg-white focus:ring-4 focus:ring-acentoSuave/40 resize-y leading-relaxed"
    />
  );
}

// ---------- Entrada de una línea ----------
export function Entrada({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-arenaDark bg-white/70 px-4 py-3 text-tinta placeholder:text-tintaSuave/60 outline-none transition focus:border-acento focus:bg-white focus:ring-4 focus:ring-acentoSuave/40"
    />
  );
}

// ---------- Chip seleccionable ----------
export function Chip({
  activo,
  onClick,
  children,
  destacado,
}: {
  activo: boolean;
  onClick: () => void;
  children: ReactNode;
  destacado?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition border ${
        activo
          ? destacado
            ? "bg-acento text-white border-acento shadow-suave"
            : "bg-tinta text-crema border-tinta"
          : "bg-white/60 text-tintaSuave border-arenaDark hover:border-acento hover:text-tinta"
      }`}
    >
      {children}
    </button>
  );
}

// ---------- Tarjeta seleccionable ----------
export function Tarjeta({
  activo,
  onClick,
  titulo,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  titulo: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-2xl px-4 py-3 transition border ${
        activo
          ? "bg-acentoSuave/40 border-acento shadow-suave"
          : "bg-white/60 border-arenaDark hover:border-acento"
      }`}
    >
      <span className="font-serif text-tinta">{titulo}</span>
      {children && (
        <span className="block text-sm text-tintaSuave mt-0.5">{children}</span>
      )}
    </button>
  );
}

// ---------- Nota tranquilizadora ----------
export function Nota({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-tintaSuave/80 italic mt-1 leading-relaxed">
      {children}
    </p>
  );
}
