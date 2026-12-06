// Festivos y días sin clase de 2026 en Castilla-La Mancha.
// Formato de fecha: "AAAA-MM-DD". Puedes añadir o quitar líneas.

const FESTIVOS = {
  // ---- Festivos nacionales (toda España) ----
  "2026-01-01": { tipo: "nacional", nombre: "Año Nuevo" },
  "2026-01-06": { tipo: "nacional", nombre: "Epifanía del Señor (Reyes)" },
  "2026-04-03": { tipo: "nacional", nombre: "Viernes Santo" },
  "2026-05-01": { tipo: "nacional", nombre: "Fiesta del Trabajo" },
  "2026-08-15": { tipo: "nacional", nombre: "Asunción de la Virgen" },
  "2026-10-12": { tipo: "nacional", nombre: "Fiesta Nacional de España" },
  "2026-11-01": { tipo: "nacional", nombre: "Todos los Santos" },
  "2026-12-06": { tipo: "nacional", nombre: "Día de la Constitución" },
  "2026-12-08": { tipo: "nacional", nombre: "Inmaculada Concepción" },
  "2026-12-25": { tipo: "nacional", nombre: "Navidad" },

  // ---- Festivos en Castilla-La Mancha (no en toda España) ----
  "2026-04-02": { tipo: "clm", nombre: "Jueves Santo", nota: "festivo en casi toda España, excepto Cataluña y Comunitat Valenciana" },
  "2026-04-06": { tipo: "clm", nombre: "Lunes de Pascua", nota: "festivo en Castilla-La Mancha y otras 6 comunidades" },
  "2026-06-04": { tipo: "clm", nombre: "Corpus Christi", nota: "festivo autonómico de Castilla-La Mancha" },
  "2026-11-02": { tipo: "clm", nombre: "Día siguiente a Todos los Santos", nota: "festivo en Castilla-La Mancha y otras 8 comunidades" }
};

// ---- Días sin clase en institutos de Castilla-La Mancha ----
// Cursos 2025/26 (enero-junio) y 2026/27 (septiembre-diciembre).
// Los festivos de arriba tampoco son lectivos.
const SIN_CLASES = [
  { desde: "2026-01-01", hasta: "2026-01-07", nombre: "Vacaciones de Navidad" },
  { desde: "2026-02-16", hasta: "2026-02-17", nombre: "Días de libre disposición" },
  { desde: "2026-03-30", hasta: "2026-04-06", nombre: "Vacaciones de Semana Santa" },
  { desde: "2026-06-18", hasta: "2026-09-07", nombre: "Vacaciones de verano", verano: true },
  { desde: "2026-11-20", hasta: "2026-11-20", nombre: "Día de la Enseñanza" },
  { desde: "2026-12-07", hasta: "2026-12-07", nombre: "Día no lectivo (puente de la Constitución)" },
  { desde: "2026-12-23", hasta: "2026-12-31", nombre: "Vacaciones de Navidad (hasta el 8 de enero)" }
];