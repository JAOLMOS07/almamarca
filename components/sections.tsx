"use client";

import { useState } from "react";
import {
  BrandSoul,
  PALABRAS_PERSONALIDAD,
  SENSACIONES_VISUALES,
  TIPOS_LOGO,
  FORMAS_LOGO,
  NombreCandidato,
} from "@/lib/types";
import { Campo, TextArea, Entrada, Chip, Tarjeta, Nota } from "./ui";

type Props = {
  data: BrandSoul;
  update: <K extends keyof BrandSoul>(
    key: K,
    valor: Partial<BrandSoul[K]>
  ) => void;
  setNombres: (n: NombreCandidato[]) => void;
};

// Pequeño helper para alternar valores en un array de strings.
function toggle(lista: string[], valor: string): string[] {
  return lista.includes(valor)
    ? lista.filter((x) => x !== valor)
    : [...lista, valor];
}

// =================== 1 · El corazón ===================
export function Corazon({ data, update }: Props) {
  const c = data.corazon;
  return (
    <div>
      <Campo etiqueta="¿Cómo queremos que se sienta una clienta sobre sí misma al usar la marca?">
        <TextArea
          value={c.sentimiento}
          onChange={(v) => update("corazon", { sentimiento: v })}
          placeholder="Segura, vista, libre, hermosa tal como es…"
          rows={4}
        />
      </Campo>
      <Campo etiqueta="¿Qué problema o frustración queremos cambiarle?">
        <TextArea
          value={c.problemaQueCambiamos}
          onChange={(v) => update("corazon", { problemaQueCambiamos: v })}
          placeholder="Lo que hoy le incomoda, le falta o la hace dudar…"
          rows={4}
        />
      </Campo>
      <Campo etiqueta="Si la marca le dijera una sola cosa al oído a cada clienta, ¿qué le diría?">
        <TextArea
          value={c.mensajeAlOido}
          onChange={(v) => update("corazon", { mensajeAlOido: v })}
          placeholder="Una frase corta, dicha con cariño…"
          rows={3}
        />
      </Campo>
    </div>
  );
}

// =================== 2 · La persona ===================
export function Persona({ data, update }: Props) {
  const p = data.persona;
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Campo etiqueta="Nombre imaginario">
          <Entrada
            value={p.nombre}
            onChange={(v) => update("persona", { nombre: v })}
            placeholder="Ej: Valentina"
          />
        </Campo>
        <Campo etiqueta="Edad">
          <Entrada
            value={p.edad}
            onChange={(v) => update("persona", { edad: v })}
            placeholder="Ej: 27"
          />
        </Campo>
        <Campo etiqueta="¿A qué se dedica / estudia?">
          <Entrada
            value={p.ocupacion}
            onChange={(v) => update("persona", { ocupacion: v })}
            placeholder="Ej: diseñadora"
          />
        </Campo>
      </div>
      <Campo
        etiqueta="La frase exacta que diría frente al espejo"
        ayuda="Su mayor frustración con la ropa, en sus propias palabras."
      >
        <TextArea
          value={p.fraseFrenteAlEspejo}
          onChange={(v) => update("persona", { fraseFrenteAlEspejo: v })}
          placeholder="“Nunca encuentro algo que…”"
          rows={3}
        />
      </Campo>
      <Campo etiqueta="¿Qué la haría decir “¡esto es justo lo que necesitaba!”?">
        <TextArea
          value={p.momentoFeliz}
          onChange={(v) => update("persona", { momentoFeliz: v })}
          rows={3}
        />
      </Campo>
      <Campo etiqueta="¿Qué cuentas o tipo de contenido sigue en redes?">
        <TextArea
          value={p.cuentasQueSigue}
          onChange={(v) => update("persona", { cuentasQueSigue: v })}
          placeholder="Marcas, creadoras, estética que le gusta…"
          rows={3}
        />
      </Campo>
    </div>
  );
}

// =================== 3 · Personalidad y voz ===================
export function Personalidad({ data, update }: Props) {
  const pe = data.personalidad;
  const [nueva, setNueva] = useState("");

  const todas = Array.from(
    new Set([...PALABRAS_PERSONALIDAD, ...pe.palabras])
  );

  function togglePalabra(palabra: string) {
    const palabras = toggle(pe.palabras, palabra);
    // si se deselecciona, quitarla también del top 3
    const palabrasTop3 = pe.palabrasTop3.filter((x) => palabras.includes(x));
    update("personalidad", { palabras, palabrasTop3 });
  }

  function toggleTop(palabra: string) {
    if (!pe.palabras.includes(palabra)) return;
    let top = pe.palabrasTop3;
    if (top.includes(palabra)) top = top.filter((x) => x !== palabra);
    else if (top.length < 3) top = [...top, palabra];
    update("personalidad", { palabrasTop3: top });
  }

  function agregarPropia() {
    const v = nueva.trim();
    if (!v) return;
    if (!pe.palabras.includes(v))
      update("personalidad", { palabras: [...pe.palabras, v] });
    setNueva("");
  }

  return (
    <div>
      <Campo
        etiqueta="¿Cómo es la personalidad de la marca?"
        ayuda="Toca todas las que resuenen. Puedes agregar palabras propias."
      >
        <div className="flex flex-wrap gap-2">
          {todas.map((palabra) => (
            <Chip
              key={palabra}
              activo={pe.palabras.includes(palabra)}
              onClick={() => togglePalabra(palabra)}
            >
              {palabra}
            </Chip>
          ))}
        </div>
        <div className="flex gap-2 mt-3">
          <Entrada
            value={nueva}
            onChange={setNueva}
            placeholder="Agregar una palabra propia…"
          />
          <button
            type="button"
            onClick={agregarPropia}
            className="shrink-0 rounded-2xl bg-tinta px-4 text-crema text-sm hover:bg-acento transition"
          >
            Agregar
          </button>
        </div>
      </Campo>

      {pe.palabras.length > 0 && (
        <Campo
          etiqueta="Y de esas… destaca tus 3 favoritas 💛"
          ayuda={`Elegidas: ${pe.palabrasTop3.length} de 3`}
        >
          <div className="flex flex-wrap gap-2">
            {pe.palabras.map((palabra) => (
              <Chip
                key={palabra}
                destacado
                activo={pe.palabrasTop3.includes(palabra)}
                onClick={() => toggleTop(palabra)}
              >
                {pe.palabrasTop3.includes(palabra) ? "★ " : ""}
                {palabra}
              </Chip>
            ))}
          </div>
        </Campo>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Campo etiqueta="¿Trata de “tú” o de “usted”?">
          <div className="flex gap-2">
            {(["tu", "usted"] as const).map((t) => (
              <Chip
                key={t}
                activo={pe.trato === t}
                onClick={() => update("personalidad", { trato: t })}
              >
                {t === "tu" ? "De tú" : "De usted"}
              </Chip>
            ))}
          </div>
        </Campo>
        <Campo etiqueta="¿Usa emojis?">
          <div className="flex gap-2">
            <Chip
              activo={pe.usaEmojis}
              onClick={() => update("personalidad", { usaEmojis: true })}
            >
              Sí, con cariño
            </Chip>
            <Chip
              activo={!pe.usaEmojis}
              onClick={() => update("personalidad", { usaEmojis: false })}
            >
              No
            </Chip>
          </div>
        </Campo>
      </div>

      <Campo
        etiqueta="Una frase de ejemplo, escrita como hablaría la marca"
        ayuda="Imagina un mensaje real a una clienta."
      >
        <TextArea
          value={pe.fraseEjemplo}
          onChange={(v) => update("personalidad", { fraseEjemplo: v })}
          rows={3}
        />
      </Campo>
    </div>
  );
}

// =================== 4 · Mundo visual ===================
export function Visual({ data, update }: Props) {
  const v = data.visual;
  const [color, setColor] = useState("#C98B6B");
  const [nota, setNota] = useState("");
  const [imgUrl, setImgUrl] = useState("");

  function agregarColor() {
    update("visual", {
      paleta: [...v.paleta, { hex: color, nota: nota.trim() }],
    });
    setNota("");
  }
  function quitarColor(i: number) {
    update("visual", { paleta: v.paleta.filter((_, idx) => idx !== i) });
  }
  function agregarImagen() {
    const u = imgUrl.trim();
    if (!u) return;
    update("visual", { imagenesInspiracion: [...v.imagenesInspiracion, u] });
    setImgUrl("");
  }
  function quitarImagen(i: number) {
    update("visual", {
      imagenesInspiracion: v.imagenesInspiracion.filter((_, idx) => idx !== i),
    });
  }
  function subirImagenes(files: FileList | null) {
    if (!files) return;
    const restantes = Math.max(0, 5 - v.imagenesInspiracion.length);
    Array.from(files)
      .slice(0, restantes)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string")
            update("visual", {
              imagenesInspiracion: [
                ...data.visual.imagenesInspiracion,
                reader.result,
              ],
            });
        };
        reader.readAsDataURL(file);
      });
  }

  return (
    <div>
      <Campo
        etiqueta="Arma tu paleta de colores"
        ayuda="Elige un color, ponle un nombre o nota si quieres, y agrégalo. Suma los que sientas."
      >
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col items-center">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-14 w-14 cursor-pointer rounded-2xl border border-arenaDark bg-white p-1"
              aria-label="Selector de color"
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <Entrada
              value={nota}
              onChange={setNota}
              placeholder="Nombre o nota (opcional)"
            />
          </div>
          <button
            type="button"
            onClick={agregarColor}
            className="rounded-2xl bg-tinta px-5 py-3 text-crema text-sm hover:bg-acento transition"
          >
            Agregar color
          </button>
        </div>

        {v.paleta.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {v.paleta.map((sw, i) => (
              <div key={i} className="group relative w-24">
                <div
                  className="h-20 w-24 rounded-2xl border border-arenaDark shadow-suave"
                  style={{ backgroundColor: sw.hex }}
                />
                <p className="mt-1 text-xs font-mono text-tintaSuave">
                  {sw.hex}
                </p>
                {sw.nota && (
                  <p className="text-xs text-tinta truncate">{sw.nota}</p>
                )}
                <button
                  type="button"
                  onClick={() => quitarColor(i)}
                  className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-white text-tintaSuave shadow opacity-0 group-hover:opacity-100 transition"
                  aria-label="Quitar"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </Campo>

      <Campo
        etiqueta="¿Qué sensación visual te llama?"
        ayuda="Puedes elegir una o varias."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SENSACIONES_VISUALES.map((s) => (
            <Tarjeta
              key={s}
              titulo={s}
              activo={v.sensaciones.includes(s)}
              onClick={() =>
                update("visual", { sensaciones: toggle(v.sensaciones, s) })
              }
            />
          ))}
        </div>
      </Campo>

      <Campo etiqueta="Tu tablero de Pinterest / moodboard">
        <Entrada
          value={v.pinterestUrl}
          onChange={(val) => update("visual", { pinterestUrl: val })}
          placeholder="https://pinterest.com/…"
        />
      </Campo>

      <Campo
        etiqueta="Imágenes de inspiración"
        ayuda="Pega enlaces de imágenes, o sube unas pocas. Mejor pocas y livianas para no llenar el almacenamiento."
      >
        <div className="flex gap-2">
          <Entrada
            value={imgUrl}
            onChange={setImgUrl}
            placeholder="https://… (url de imagen)"
          />
          <button
            type="button"
            onClick={agregarImagen}
            className="shrink-0 rounded-2xl bg-tinta px-4 text-crema text-sm hover:bg-acento transition"
          >
            Agregar
          </button>
        </div>
        <label className="mt-2 inline-block cursor-pointer text-sm text-acento hover:underline">
          o subir imágenes…
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => subirImagenes(e.target.files)}
          />
        </label>
        {v.imagenesInspiracion.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {v.imagenesInspiracion.map((src, i) => (
              <div key={i} className="group relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Inspiración ${i + 1}`}
                  className="h-24 w-24 rounded-2xl border border-arenaDark object-cover"
                />
                <button
                  type="button"
                  onClick={() => quitarImagen(i)}
                  className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-white text-tintaSuave shadow opacity-0 group-hover:opacity-100 transition"
                  aria-label="Quitar"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </Campo>
    </div>
  );
}

// =================== 5 · Ideas de logo ===================
export function Logo({ data, update }: Props) {
  const l = data.logo;
  const [forma, setForma] = useState("");
  const [refUrl, setRefUrl] = useState("");
  const [refNota, setRefNota] = useState("");

  const formas = Array.from(new Set([...FORMAS_LOGO, ...l.formas]));

  function agregarForma() {
    const v = forma.trim();
    if (v && !l.formas.includes(v))
      update("logo", { formas: [...l.formas, v] });
    setForma("");
  }
  function agregarRef() {
    if (!refUrl.trim() && !refNota.trim()) return;
    update("logo", {
      referencias: [...l.referencias, { url: refUrl.trim(), nota: refNota.trim() }],
    });
    setRefUrl("");
    setRefNota("");
  }
  function quitarRef(i: number) {
    update("logo", { referencias: l.referencias.filter((_, idx) => idx !== i) });
  }

  return (
    <div>
      <Campo etiqueta="¿Qué tipo de logo te atrae?" ayuda="Puedes elegir varios.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TIPOS_LOGO.map((t) => (
            <Tarjeta
              key={t}
              titulo={t}
              activo={l.tipos.includes(t)}
              onClick={() => update("logo", { tipos: toggle(l.tipos, t) })}
            />
          ))}
        </div>
      </Campo>

      <Campo etiqueta="Formas que te gustan">
        <div className="flex flex-wrap gap-2">
          {formas.map((f) => (
            <Chip
              key={f}
              activo={l.formas.includes(f)}
              onClick={() => update("logo", { formas: toggle(l.formas, f) })}
            >
              {f}
            </Chip>
          ))}
        </div>
        <div className="flex gap-2 mt-3">
          <Entrada
            value={forma}
            onChange={setForma}
            placeholder="Agregar una forma propia…"
          />
          <button
            type="button"
            onClick={agregarForma}
            className="shrink-0 rounded-2xl bg-tinta px-4 text-crema text-sm hover:bg-acento transition"
          >
            Agregar
          </button>
        </div>
      </Campo>

      <Campo etiqueta="Símbolos o elementos que sientes que representan la marca">
        <TextArea
          value={l.simbolos}
          onChange={(v) => update("logo", { simbolos: v })}
          placeholder="Una flor, una ola, una luna, una aguja e hilo…"
          rows={3}
        />
      </Campo>

      <Campo etiqueta="Logos que amas (referencias)" ayuda="Enlace o una nota.">
        <div className="flex flex-col sm:flex-row gap-2">
          <Entrada value={refUrl} onChange={setRefUrl} placeholder="Enlace…" />
          <Entrada value={refNota} onChange={setRefNota} placeholder="¿Por qué te gusta?" />
          <button
            type="button"
            onClick={agregarRef}
            className="shrink-0 rounded-2xl bg-tinta px-4 py-3 text-crema text-sm hover:bg-acento transition"
          >
            Agregar
          </button>
        </div>
        {l.referencias.length > 0 && (
          <ul className="mt-3 space-y-2">
            {l.referencias.map((r, i) => (
              <li
                key={i}
                className="flex items-start justify-between gap-3 rounded-2xl bg-white/60 border border-arenaDark px-4 py-2"
              >
                <span className="text-sm text-tinta break-all">
                  {r.url && <span className="text-acento">{r.url} </span>}
                  {r.nota}
                </span>
                <button
                  type="button"
                  onClick={() => quitarRef(i)}
                  className="shrink-0 text-tintaSuave hover:text-tinta"
                  aria-label="Quitar"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </Campo>
    </div>
  );
}

// =================== 6 · El nombre ===================
export function Nombre({ data, setNombres }: Props) {
  const [nuevo, setNuevo] = useState("");

  function agregar() {
    const v = nuevo.trim();
    if (!v) return;
    setNombres([...data.nombres, { nombre: v, favorito: false, nota: "" }]);
    setNuevo("");
  }
  function actualizar(i: number, campo: Partial<NombreCandidato>) {
    setNombres(
      data.nombres.map((n, idx) => (idx === i ? { ...n, ...campo } : n))
    );
  }
  function quitar(i: number) {
    setNombres(data.nombres.filter((_, idx) => idx !== i));
  }

  return (
    <div>
      <Campo
        etiqueta="Nombres candidatos"
        ayuda="Agrega todos los que se te ocurran. Marca con ★ tus favoritos y anota por qué te gustan."
      >
        <div className="flex gap-2">
          <Entrada
            value={nuevo}
            onChange={setNuevo}
            placeholder="Escribe un nombre…"
          />
          <button
            type="button"
            onClick={agregar}
            className="shrink-0 rounded-2xl bg-tinta px-5 text-crema text-sm hover:bg-acento transition"
          >
            Agregar
          </button>
        </div>

        {data.nombres.length > 0 && (
          <ul className="mt-4 space-y-3">
            {data.nombres.map((n, i) => (
              <li
                key={i}
                className="rounded-2xl bg-white/60 border border-arenaDark px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => actualizar(i, { favorito: !n.favorito })}
                    className={`text-xl transition ${
                      n.favorito ? "text-acento" : "text-arenaDark hover:text-acento"
                    }`}
                    aria-label="Marcar favorito"
                  >
                    {n.favorito ? "★" : "☆"}
                  </button>
                  <span className="font-serif text-lg text-tinta flex-1">
                    {n.nombre}
                  </span>
                  <button
                    type="button"
                    onClick={() => quitar(i)}
                    className="text-tintaSuave hover:text-tinta"
                    aria-label="Quitar"
                  >
                    ×
                  </button>
                </div>
                <input
                  value={n.nota}
                  onChange={(e) => actualizar(i, { nota: e.target.value })}
                  placeholder="¿Por qué te gusta? (opcional)"
                  className="mt-2 w-full rounded-xl border border-arenaDark bg-white/70 px-3 py-2 text-sm text-tinta placeholder:text-tintaSuave/60 outline-none focus:border-acento"
                />
              </li>
            ))}
          </ul>
        )}
      </Campo>
    </div>
  );
}

// =================== 7 · La promesa ===================
export function Promesa({ data, update }: Props) {
  const p = data.promesa;
  const vivo =
    p.ayudamosA || p.a || p.sin
      ? `Ayudamos a ${p.ayudamosA || "___"} a ${p.a || "___"}, sin ${
          p.sin || "___"
        }.`
      : "Ayudamos a ___ a ___, sin ___.";

  return (
    <div>
      <Campo
        etiqueta="Completa nuestra promesa"
        ayuda="Llena los espacios. No tiene que ser perfecto."
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-serif text-tinta">Ayudamos a</span>
            <input
              value={p.ayudamosA}
              onChange={(e) => update("promesa", { ayudamosA: e.target.value })}
              placeholder="quién"
              className="flex-1 min-w-[120px] rounded-xl border border-arenaDark bg-white/70 px-3 py-2 outline-none focus:border-acento"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-serif text-tinta">a</span>
            <input
              value={p.a}
              onChange={(e) => update("promesa", { a: e.target.value })}
              placeholder="lograr qué"
              className="flex-1 min-w-[120px] rounded-xl border border-arenaDark bg-white/70 px-3 py-2 outline-none focus:border-acento"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-serif text-tinta">sin</span>
            <input
              value={p.sin}
              onChange={(e) => update("promesa", { sin: e.target.value })}
              placeholder="qué obstáculo"
              className="flex-1 min-w-[120px] rounded-xl border border-arenaDark bg-white/70 px-3 py-2 outline-none focus:border-acento"
            />
          </div>
        </div>
      </Campo>

      <div className="rounded-2xl bg-acentoSuave/30 border border-acentoSuave px-5 py-4 mb-7">
        <p className="text-xs uppercase tracking-wide text-tintaSuave mb-1">
          Vista previa
        </p>
        <p className="font-serif text-xl text-tinta leading-snug">{vivo}</p>
      </div>

      <Campo
        etiqueta="¿Prefieres escribir la tuya con tus palabras?"
        ayuda="Opcional. Si la escribes aquí, esta será la versión final."
      >
        <TextArea
          value={p.fraseLibre}
          onChange={(v) => update("promesa", { fraseLibre: v })}
          rows={3}
        />
      </Campo>
    </div>
  );
}

// =================== 8 · Espacio libre ===================
export function Libre({ data, update }: Props) {
  const l = data.libre;
  return (
    <div>
      <Campo etiqueta="Marcas que amas y por qué">
        <TextArea
          value={l.marcasQueAma}
          onChange={(v) => update("libre", { marcasQueAma: v })}
          rows={4}
        />
      </Campo>
      <Campo etiqueta="Cosas que NO quieres que la marca sea o parezca">
        <TextArea
          value={l.loQueNoQuiere}
          onChange={(v) => update("libre", { loQueNoQuiere: v })}
          rows={4}
        />
      </Campo>
      <Campo etiqueta="Cualquier otra cosa que quieras aportar">
        <TextArea
          value={l.extra}
          onChange={(v) => update("libre", { extra: v })}
          rows={4}
        />
        <Nota>Aquí cabe todo: una sensación, un recuerdo, una palabra suelta.</Nota>
      </Campo>
    </div>
  );
}
