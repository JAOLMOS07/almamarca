// Estructura de datos del workbook. El JSON exportado respeta exactamente
// este esquema (ver README).

export type ColorSwatch = { hex: string; nota: string };
export type Referencia = { url: string; nota: string };
export type NombreCandidato = { nombre: string; favorito: boolean; nota: string };

export interface BrandSoul {
  version: number;
  completedAt: string;
  corazon: {
    sentimiento: string;
    problemaQueCambiamos: string;
    mensajeAlOido: string;
  };
  persona: {
    nombre: string;
    edad: string;
    ocupacion: string;
    fraseFrenteAlEspejo: string;
    momentoFeliz: string;
    cuentasQueSigue: string;
  };
  personalidad: {
    palabras: string[];
    palabrasTop3: string[];
    trato: "tu" | "usted";
    usaEmojis: boolean;
    fraseEjemplo: string;
  };
  visual: {
    paleta: ColorSwatch[];
    sensaciones: string[];
    pinterestUrl: string;
    imagenesInspiracion: string[];
  };
  logo: {
    tipos: string[];
    formas: string[];
    simbolos: string;
    referencias: Referencia[];
  };
  nombres: NombreCandidato[];
  promesa: {
    ayudamosA: string;
    a: string;
    sin: string;
    fraseLibre: string;
  };
  libre: {
    marcasQueAma: string;
    loQueNoQuiere: string;
    extra: string;
  };
}

export const estadoInicial: BrandSoul = {
  version: 1,
  completedAt: "",
  corazon: {
    sentimiento: "",
    problemaQueCambiamos: "",
    mensajeAlOido: "",
  },
  persona: {
    nombre: "",
    edad: "",
    ocupacion: "",
    fraseFrenteAlEspejo: "",
    momentoFeliz: "",
    cuentasQueSigue: "",
  },
  personalidad: {
    palabras: [],
    palabrasTop3: [],
    trato: "tu",
    usaEmojis: true,
    fraseEjemplo: "",
  },
  visual: {
    paleta: [],
    sensaciones: [],
    pinterestUrl: "",
    imagenesInspiracion: [],
  },
  logo: {
    tipos: [],
    formas: [],
    simbolos: "",
    referencias: [],
  },
  nombres: [],
  promesa: {
    ayudamosA: "",
    a: "",
    sin: "",
    fraseLibre: "",
  },
  libre: {
    marcasQueAma: "",
    loQueNoQuiere: "",
    extra: "",
  },
};

// Opciones predefinidas reutilizadas en la interfaz.
export const PALABRAS_PERSONALIDAD = [
  "cercana",
  "honesta",
  "fresca",
  "sofisticada",
  "divertida",
  "atrevida",
  "serena",
  "cómplice",
  "real",
  "elegante",
  "maternal",
  "luminosa",
  "delicada",
  "valiente",
];

export const SENSACIONES_VISUALES = [
  "Minimalista y limpio",
  "Cálido y terroso",
  "Vibrante y alegre",
  "Elegante y sobrio",
  "Romántico y suave",
  "Urbano y fresco",
];

export const TIPOS_LOGO = [
  "Símbolo / ícono",
  "Iniciales",
  "Palabra completa (wordmark)",
  "Emblema",
];

export const FORMAS_LOGO = [
  "círculos",
  "líneas finas",
  "orgánico",
  "geométrico",
  "floral",
  "minimalista",
  "abstracto",
  "curvas suaves",
];
