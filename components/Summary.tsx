"use client";

import { BrandSoul } from "@/lib/types";

function exportarJSON(data: BrandSoul) {
  const payload: BrandSoul = {
    ...data,
    completedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "alma-de-marca.json";
  a.click();
  URL.revokeObjectURL(url);
}

// Bloque reutilizable del resumen.
function Bloque({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="print-break mb-7">
      <h3 className="font-serif text-xl text-tinta border-b border-arenaDark pb-1 mb-3">
        {titulo}
      </h3>
      <div className="space-y-2 text-tinta leading-relaxed">{children}</div>
    </section>
  );
}

function Dato({ etiqueta, valor }: { etiqueta: string; valor?: string }) {
  if (!valor || !valor.trim())
    return (
      <p>
        <span className="text-tintaSuave">{etiqueta}: </span>
        <span className="text-tintaSuave/50 italic">— sin responder —</span>
      </p>
    );
  return (
    <p>
      <span className="text-tintaSuave">{etiqueta}: </span>
      <span>{valor}</span>
    </p>
  );
}

export default function Summary({
  data,
  onReiniciar,
}: {
  data: BrandSoul;
  onReiniciar: () => void;
}) {
  const favoritos = data.nombres.filter((n) => n.favorito);

  return (
    <div>
      <div className="no-print mb-6 text-center">
        <h2 className="font-serif text-3xl text-tinta">
          El alma de nuestra marca
        </h2>
        <p className="text-tintaSuave mt-1">
          Todo lo que descubriste, reunido en un solo lugar 💛
        </p>
      </div>

      {/* Botones de acción */}
      <div className="no-print mb-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => exportarJSON(data)}
          className="rounded-2xl bg-tinta px-6 py-3 text-crema hover:bg-acento transition"
        >
          Exportar JSON
        </button>
        <button
          onClick={() => window.print()}
          className="rounded-2xl border border-tinta px-6 py-3 text-tinta hover:bg-tinta hover:text-crema transition"
        >
          Exportar PDF
        </button>
        <button
          onClick={() => {
            if (
              window.confirm(
                "¿Seguro que quieres empezar de nuevo? Se borrará todo lo guardado."
              )
            )
              onReiniciar();
          }}
          className="rounded-2xl border border-arenaDark px-6 py-3 text-tintaSuave hover:border-acento transition"
        >
          Reiniciar
        </button>
      </div>

      {/* Área imprimible */}
      <div className="print-area rounded-3xl bg-white/70 border border-arenaDark p-6 sm:p-8 shadow-suave">
        <Bloque titulo="El corazón">
          <Dato etiqueta="Cómo queremos que se sienta" valor={data.corazon.sentimiento} />
          <Dato etiqueta="Qué cambiamos" valor={data.corazon.problemaQueCambiamos} />
          <Dato etiqueta="Mensaje al oído" valor={data.corazon.mensajeAlOido} />
        </Bloque>

        <Bloque titulo="La persona a la que le hablamos">
          <Dato etiqueta="Nombre" valor={data.persona.nombre} />
          <Dato etiqueta="Edad" valor={data.persona.edad} />
          <Dato etiqueta="Ocupación" valor={data.persona.ocupacion} />
          <Dato etiqueta="Frente al espejo" valor={data.persona.fraseFrenteAlEspejo} />
          <Dato etiqueta="Su momento feliz" valor={data.persona.momentoFeliz} />
          <Dato etiqueta="Sigue en redes" valor={data.persona.cuentasQueSigue} />
        </Bloque>

        <Bloque titulo="Personalidad y voz">
          {data.personalidad.palabrasTop3.length > 0 && (
            <p>
              <span className="text-tintaSuave">Top 3: </span>
              <span className="font-serif text-acento">
                {data.personalidad.palabrasTop3.join(" · ")}
              </span>
            </p>
          )}
          {data.personalidad.palabras.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {data.personalidad.palabras.map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-arena px-3 py-1 text-sm text-tinta"
                >
                  {p}
                </span>
              ))}
            </div>
          )}
          <Dato
            etiqueta="Trato"
            valor={data.personalidad.trato === "tu" ? "De tú" : "De usted"}
          />
          <Dato
            etiqueta="Emojis"
            valor={data.personalidad.usaEmojis ? "Sí" : "No"}
          />
          <Dato etiqueta="Frase de ejemplo" valor={data.personalidad.fraseEjemplo} />
        </Bloque>

        <Bloque titulo="Mundo visual y colores">
          {data.visual.paleta.length > 0 && (
            <div className="flex flex-wrap gap-3 pb-2">
              {data.visual.paleta.map((sw, i) => (
                <div key={i} className="w-24">
                  <div
                    className="h-16 w-24 rounded-xl border border-arenaDark"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <p className="text-xs font-mono text-tintaSuave mt-1">{sw.hex}</p>
                  {sw.nota && <p className="text-xs text-tinta">{sw.nota}</p>}
                </div>
              ))}
            </div>
          )}
          {data.visual.sensaciones.length > 0 && (
            <Dato etiqueta="Sensaciones" valor={data.visual.sensaciones.join(", ")} />
          )}
          <Dato etiqueta="Pinterest" valor={data.visual.pinterestUrl} />
          {data.visual.imagenesInspiracion.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {data.visual.imagenesInspiracion.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt={`Inspiración ${i + 1}`}
                  className="h-20 w-20 rounded-xl border border-arenaDark object-cover"
                />
              ))}
            </div>
          )}
        </Bloque>

        <Bloque titulo="Ideas de logo">
          {data.logo.tipos.length > 0 && (
            <Dato etiqueta="Tipos" valor={data.logo.tipos.join(", ")} />
          )}
          {data.logo.formas.length > 0 && (
            <Dato etiqueta="Formas" valor={data.logo.formas.join(", ")} />
          )}
          <Dato etiqueta="Símbolos" valor={data.logo.simbolos} />
          {data.logo.referencias.length > 0 && (
            <div className="pt-1">
              <span className="text-tintaSuave">Referencias:</span>
              <ul className="list-disc list-inside">
                {data.logo.referencias.map((r, i) => (
                  <li key={i}>
                    {r.url && <span className="text-acento">{r.url} </span>}
                    {r.nota}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Bloque>

        <Bloque titulo="El nombre">
          {favoritos.length > 0 && (
            <div className="rounded-2xl bg-acentoSuave/40 px-4 py-3 mb-2">
              <p className="text-xs uppercase tracking-wide text-tintaSuave mb-1">
                Favoritos
              </p>
              <p className="font-serif text-xl text-tinta">
                {favoritos.map((n) => `★ ${n.nombre}`).join("   ")}
              </p>
            </div>
          )}
          {data.nombres.length > 0 ? (
            <ul className="space-y-1">
              {data.nombres.map((n, i) => (
                <li key={i}>
                  <span className={n.favorito ? "text-acento" : ""}>
                    {n.favorito ? "★ " : "• "}
                    {n.nombre}
                  </span>
                  {n.nota && (
                    <span className="text-tintaSuave"> — {n.nota}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-tintaSuave/50 italic">— sin nombres aún —</p>
          )}
        </Bloque>

        <Bloque titulo="La promesa">
          <p className="font-serif text-xl text-tinta">
            {data.promesa.fraseLibre?.trim()
              ? data.promesa.fraseLibre
              : `Ayudamos a ${data.promesa.ayudamosA || "___"} a ${
                  data.promesa.a || "___"
                }, sin ${data.promesa.sin || "___"}.`}
          </p>
        </Bloque>

        <Bloque titulo="Espacio libre">
          <Dato etiqueta="Marcas que ama" valor={data.libre.marcasQueAma} />
          <Dato etiqueta="Lo que NO quiere" valor={data.libre.loQueNoQuiere} />
          <Dato etiqueta="Extra" valor={data.libre.extra} />
        </Bloque>
      </div>
    </div>
  );
}
