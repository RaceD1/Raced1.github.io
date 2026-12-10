// La dirección de la Edge Function `panel` con la región de la UE fijada en la propia URL (`?forceFunctionRegion=eu-west-1`).
// Por defecto Supabase ejecuta una función en la región más cercana a quien la llama; una página estática no puede poner la cabecera `x-region`, y el parámetro de URL sí vale
// (medida en docs/investigacion/2026-11-21_telegram-webhook-region.md l.9-16). Vive en `sistema/pantallas/comun/`, que se publica junto con `sistema/pantallas/oficina/` (la página lo importa por `../comun/region.mjs`).
// Sin dependencias: sirve en el navegador y en Node (la batería de P1 lo importa para llamar a la función con la misma dirección que usará la pantalla).
export const REGION_FUNCIONES = "eu-west-1";

/** @param {string} urlProyecto  https://<ref>.supabase.co  @param {string} funcion  nombre de la función  @param {string} [ruta]  p. ej. "descarga" */
export function direccionFuncion(urlProyecto, funcion, ruta = "") {
  if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(urlProyecto ?? "")) throw new Error("region: url del proyecto no válida");
  if (!/^[a-z0-9-]+$/.test(funcion ?? "")) throw new Error("region: nombre de función no válido");
  const sub = ruta ? "/" + String(ruta).replace(/^\/+|\/+$/g, "") : "";
  return `${urlProyecto}/functions/v1/${funcion}${sub}?forceFunctionRegion=${REGION_FUNCIONES}`;
}
export const direccionPanel = (urlProyecto, ruta = "descarga") => direccionFuncion(urlProyecto, "panel", ruta);
