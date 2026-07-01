"use client";

import { useState } from "react";
import { useWorkbook } from "@/lib/useWorkbook";
import {
  Corazon,
  Persona,
  Personalidad,
  Visual,
  Logo,
  Nombre,
  Promesa,
  Libre,
} from "./sections";
import Summary from "./Summary";

// Definición de cada paso del flujo.
const SECCIONES = [
  { num: "1", titulo: "El corazón", subtitulo: "El sentimiento", Comp: Corazon },
  { num: "2", titulo: "La persona", subtitulo: "A quién le hablamos", Comp: Persona },
  { num: "3", titulo: "Personalidad y voz", subtitulo: "Cómo suena la marca", Comp: Personalidad },
  { num: "4", titulo: "Mundo visual", subtitulo: "Colores y sensaciones", Comp: Visual },
  { num: "5", titulo: "Ideas de logo", subtitulo: "Formas y símbolos", Comp: Logo },
  { num: "6", titulo: "El nombre", subtitulo: "Candidatos y favoritos", Comp: Nombre },
  { num: "7", titulo: "La promesa", subtitulo: "Lo que prometemos", Comp: Promesa },
  { num: "8", titulo: "Espacio libre", subtitulo: "Todo lo demás", Comp: Libre },
];

// pasos: 0 = bienvenida, 1..8 = secciones, 9 = resumen
const TOTAL = SECCIONES.length + 2;

export default function Workbook() {
  const { data, update, setNombres, reiniciar, cargado, estadoGuardado } =
    useWorkbook();
  const [paso, setPaso] = useState(0);

  function ir(n: number) {
    setPaso(Math.max(0, Math.min(TOTAL - 1, n)));
    if (typeof window !== "undefined")
      window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Evita parpadeo del estado inicial antes de cargar localStorage.
  if (!cargado)
    return (
      <main className="min-h-screen flex items-center justify-center text-tintaSuave">
        <p className="font-serif text-xl">Abriendo el diario…</p>
      </main>
    );

  const esBienvenida = paso === 0;
  const esResumen = paso === TOTAL - 1;
  const seccion = !esBienvenida && !esResumen ? SECCIONES[paso - 1] : null;
  const progreso = (paso / (TOTAL - 1)) * 100;

  return (
    <main className="min-h-screen pb-28">
      {/* Barra de progreso + autoguardado */}
      {!esBienvenida && (
        <div className="no-print sticky top-0 z-10 bg-crema/90 backdrop-blur border-b border-arena">
          <div className="mx-auto max-w-2xl px-5 py-3">
            <div className="flex items-center justify-between text-xs text-tintaSuave mb-2">
              <span>
                {esResumen ? "Resumen" : `Paso ${paso} de ${SECCIONES.length}`}
              </span>
              <span
                className={`transition ${
                  estadoGuardado === "guardado"
                    ? "text-acento"
                    : "text-tintaSuave/60"
                }`}
              >
                {estadoGuardado === "guardando"
                  ? "Guardando…"
                  : "Guardado ✓"}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-arena overflow-hidden">
              <div
                className="h-full rounded-full bg-acento transition-all duration-500"
                style={{ width: `${progreso}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-2xl px-5">
        {/* ---------- Pantalla 0: Bienvenida ---------- */}
        {esBienvenida && (
          <section className="fade-up min-h-screen flex flex-col items-center justify-center text-center py-16">
            <p className="text-acento tracking-widest uppercase text-sm mb-4">
              Un diario íntimo
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-tinta leading-tight mb-6">
              El alma de
              <br />
              nuestra marca
            </h1>
            <p className="text-tintaSuave leading-relaxed max-w-md mb-3">
              Este es un espacio tranquilo para descubrir, sin prisa, el alma de
              la marca que estamos creando juntos. No es un formulario: es una
              conversación contigo misma.
            </p>
            <p className="font-serif text-tinta text-lg mb-2">
              La única regla:
            </p>
            <p className="text-tintaSuave max-w-md mb-8">
              No hay respuestas equivocadas. Esto es explorar. Todo se guarda
              solo, así que puedes cerrar y volver cuando quieras. 💛
            </p>
            <button
              onClick={() => ir(1)}
              className="rounded-full bg-tinta px-10 py-4 text-crema text-lg shadow-suave hover:bg-acento transition"
            >
              Empezar
            </button>
          </section>
        )}

        {/* ---------- Secciones 1–8 ---------- */}
        {seccion && (
          <section key={paso} className="fade-up py-8">
            <div className="mb-8">
              <p className="text-acento text-sm tracking-wide mb-1">
                Sección {seccion.num} · {seccion.subtitulo}
              </p>
              <h2 className="font-serif text-3xl text-tinta">
                {seccion.titulo}
              </h2>
            </div>
            <seccion.Comp data={data} update={update} setNombres={setNombres} />
          </section>
        )}

        {/* ---------- Resumen ---------- */}
        {esResumen && (
          <section key="resumen" className="fade-up py-8">
            <Summary data={data} onReiniciar={() => { reiniciar(); ir(0); }} />
          </section>
        )}
      </div>

      {/* ---------- Navegación inferior ---------- */}
      {!esBienvenida && (
        <div className="no-print fixed bottom-0 inset-x-0 bg-crema/90 backdrop-blur border-t border-arena">
          <div className="mx-auto max-w-2xl px-5 py-3 flex items-center justify-between gap-3">
            <button
              onClick={() => ir(paso - 1)}
              className="rounded-2xl px-5 py-3 text-tintaSuave hover:text-tinta transition"
            >
              ← Atrás
            </button>
            {!esResumen ? (
              <button
                onClick={() => ir(paso + 1)}
                className="rounded-2xl bg-tinta px-7 py-3 text-crema hover:bg-acento transition"
              >
                {paso === SECCIONES.length ? "Ver resumen" : "Siguiente →"}
              </button>
            ) : (
              <span className="text-sm text-tintaSuave italic">
                Tómate tu tiempo 💛
              </span>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
