// Capa de datos de la pantalla de Marta. Una función por llamada a la base. Ninguna cifra se calcula aquí.
// Este fichero lo completa el Builder del acceso (nombres `panel_horas_<x>`, persona y clase sacadas de la sesión, nunca del navegador).
// Mientras tanto lo escribió el Builder de la pantalla con las llamadas a esos nombres: si la función no existe en la base,
// devuelve { ok:false, error:"todavia_no" } y la pantalla enseña «todavía no».
// Cada función devuelve el objeto de la base: { ok, ... } o { ok:false, error }.
import { CONFIG } from "./config.js";

// El token lo da la entrada con PIN (`comun/entrada.js`) y vive solo en memoria: el cliente no guarda sesión, no la renueva y no lee enlaces (P2-b; enmienda 1 §5, «Se quitan el enlace y el cliente que persiste la sesión»).
let cliente = null, dameToken = () => null;
export const usarToken = (f) => { dameToken = f; };
export function clienteSupabase() {
  if (!cliente) cliente = globalThis.supabase.createClient(CONFIG.url, CONFIG.anon, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, accessToken: async () => dameToken() });
  return cliente;
}

const FALTA = /PGRST202|42883|Could not find the function|does not exist/i;
async function llamar(nombre, args = {}) {
  const p = {};
  for (const [k, v] of Object.entries(args)) if (v !== undefined) p["p_" + k] = v;
  const { data, error } = await clienteSupabase().rpc("panel_horas_" + nombre, p);
  if (error) {
    if (FALTA.test(`${error.code} ${error.message}`)) return { ok: false, error: "todavia_no" };
    return { ok: false, error: error.message || "error" };
  }
  return data ?? { ok: false, error: "sin_respuesta" };
}

export const api = {
  // lecturas que existen (envoltorios de horas_panel_*)
  dias: (desde, hasta) => llamar("dias", { desde, hasta }),
  original: (entrada_id) => llamar("original", { entrada_id }),
  material: (desde, hasta) => llamar("material", { desde, hasta }),
  obras: (mes) => llamar("obras", { mes }),
  trabajadores: () => llamar("trabajadores"),
  registros: (mes) => llamar("registros", { mes }),
  // acciones que existen
  confirmarDia: (trabajador_id, dia, version) => llamar("confirmar_dia", { trabajador_id, dia, version }),
  preguntar: (trabajador_id, nombre_visto, texto, registro_id, dia) => llamar("preguntar", { trabajador_id, nombre_visto, texto, registro_id, dia }),
  notaOficinaGuardar: (trabajador_id, dia, texto) => llamar("nota_oficina_guardar", { trabajador_id, dia, texto }),
  materialVisto: (entrada_id) => llamar("material_visto", { entrada_id }),
  obraConfirmar: (obra_id) => llamar("obra_confirmar", { obra_id }),
  obraEs: (pendiente_id, obra_id) => llamar("obra_es", { pendiente_id, obra_id }),
  trabajadorGuardar: (datos) => llamar("trabajador_guardar", { datos }),
  registroGenerar: (mes, trabajador_id) => llamar("registro_generar", { mes, trabajador_id }),
  // lo que la base aún no tiene (se pide por su nombre previsto; si no existe, «todavía no»)
  hoy: (dia) => llamar("hoy", { dia }),
  porCompletar: () => llamar("por_completar"),
  cambios: () => llamar("cambios"),
  cambioVisto: (registro_id) => llamar("cambio_visto", { registro_id }),
  diasAnteriores: (hasta) => llamar("dias_anteriores", { hasta }),
  semanaPasada: () => llamar("semana_pasada"),
  altasPendientes: () => llamar("altas_pendientes"),
  altaResolver: (alta_id, resolucion, datos) => llamar("alta_resolver", { alta_id, resolucion, datos }),
  obrasLista: () => llamar("obras_lista"),
  obraCrear: (nombre, tipo, cliente) => llamar("obra_crear", { nombre, tipo, cliente }),
  obraParecidas: (texto) => llamar("obras_parecidas", { texto }),
  obraArchivar: (obra_id) => llamar("obra_archivar", { obra_id }),
  obraDesarchivar: (obra_id) => llamar("obra_desarchivar", { obra_id }),
  accion: (acc, clave) => llamar("accion", { acc, clave }),                      // anotar, corregir, anular, completar
  confirmacionQuitar: (trabajador_id, dia) => llamar("confirmacion_quitar", { trabajador_id, dia }),
  cerrarSinHoras: (incompleto_id) => llamar("cerrar_sin_horas", { incompleto_id }),
  sonLasMismas: (incompleto_id) => llamar("son_las_mismas", { incompleto_id }),
  cierreDeshacer: (rastro_id) => llamar("cierre_deshacer", { rastro_id }),
  firmar: (tipo, id) => llamar("ruta", { tipo, id }),
};
