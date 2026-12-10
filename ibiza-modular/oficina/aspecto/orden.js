// Orden de la barra, de las tarjetas de «Hoy» y de las pestañas. Un cambio de la visita se hace aquí.
export const ORDEN = {
  barra: ["hoy", "horas", "cambios", "porcompletar", "trabajadores", "obras", "material"],
  barraAlFinal: ["material"],   // lo que va separado a la derecha
  tarjetasHoy: ["horas", "cambios", "porcompletar", "anteriores", "obrasnuevas", "altas", "semana", "material"],
  obrasSugeridas: 3,
  diasAtras: 21,        // cuánto histórico se pide a la base para Horas y Días anteriores
  diasMaterial: 31,
};
