"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BrandSoul, estadoInicial } from "./types";

const STORAGE_KEY = "alma-de-marca:v1";

// Combina el estado guardado con el estado inicial para tolerar
// versiones antiguas o claves faltantes (no falla con datos incompletos).
function mezclar(base: BrandSoul, guardado: any): BrandSoul {
  if (!guardado || typeof guardado !== "object") return base;
  return {
    ...base,
    ...guardado,
    corazon: { ...base.corazon, ...(guardado.corazon || {}) },
    persona: { ...base.persona, ...(guardado.persona || {}) },
    personalidad: { ...base.personalidad, ...(guardado.personalidad || {}) },
    visual: { ...base.visual, ...(guardado.visual || {}) },
    logo: { ...base.logo, ...(guardado.logo || {}) },
    nombres: Array.isArray(guardado.nombres) ? guardado.nombres : base.nombres,
    promesa: { ...base.promesa, ...(guardado.promesa || {}) },
    libre: { ...base.libre, ...(guardado.libre || {}) },
  };
}

export type EstadoGuardado = "idle" | "guardando" | "guardado";

export function useWorkbook() {
  const [data, setData] = useState<BrandSoul>(estadoInicial);
  const [cargado, setCargado] = useState(false);
  const [estadoGuardado, setEstadoGuardado] = useState<EstadoGuardado>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cargar al iniciar.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setData(mezclar(estadoInicial, JSON.parse(raw)));
    } catch {
      /* ignorar datos corruptos */
    }
    setCargado(true);
  }, []);

  // Guardar en cada cambio (con un pequeño "debounce" para el indicador).
  useEffect(() => {
    if (!cargado) return;
    setEstadoGuardado("guardando");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* almacenamiento lleno: ignorar silenciosamente */
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setEstadoGuardado("guardado"), 350);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [data, cargado]);

  // Actualiza una sección concreta sin pisar el resto.
  const update = useCallback(
    <K extends keyof BrandSoul>(key: K, valor: Partial<BrandSoul[K]>) => {
      setData((prev) => ({
        ...prev,
        [key]:
          typeof prev[key] === "object" && !Array.isArray(prev[key])
            ? { ...(prev[key] as object), ...(valor as object) }
            : (valor as BrandSoul[K]),
      }));
    },
    []
  );

  const setNombres = useCallback((nombres: BrandSoul["nombres"]) => {
    setData((prev) => ({ ...prev, nombres }));
  }, []);

  const reiniciar = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
    setData(estadoInicial);
  }, []);

  return { data, update, setNombres, reiniciar, cargado, estadoGuardado };
}
