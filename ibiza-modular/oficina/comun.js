// Ayudas comunes de la pantalla: texto seguro, fechas de Madrid, números con coma y estado compartido. Sin literales de cara a Marta (esos van en aspecto/textos.js).
import { T } from "./aspecto/textos.js";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const madridHoy = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(new Date());
export function hoyMadrid(busqueda = "") {
  const p = new URLSearchParams(busqueda).get("hoy");   // ?hoy=2026-11-25 sirve para enseñar la pantalla en otro día
  return /^\d{4}-\d{2}-\d{2}$/.test(p || "") ? p : madridHoy();
}
const aUTC = (ymd) => { const [y, m, d] = ymd.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); };
export const sumaDias = (ymd, n) => { const d = aUTC(ymd); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const diaSemana = (ymd) => aUTC(ymd).getUTCDay();            // 0 = domingo
export const lunesDe = (ymd) => sumaDias(ymd, -((diaSemana(ymd) + 6) % 7));
export const fCorto = (ymd) => `${T.dias[diaSemana(ymd)]} ${Number(ymd.slice(8))}`;
export const fLargo = (ymd) => `${T.dias[diaSemana(ymd)]} ${Number(ymd.slice(8))} de ${T.meses[Number(ymd.slice(5, 7)) - 1]}`;
export const fLargoMayus = (ymd) => { const s = fLargo(ymd); return s[0].toUpperCase() + s.slice(1); };
export const mesDe = (ymd) => ymd.slice(0, 7) + "-01";
export const hm = (t) => (t ? String(t).slice(0, 5).replace(/^0/, "") : "");
export const num = (x) => (x === null || x === undefined || x === "" ? "" : String(Math.round(Number(x) * 100) / 100).replace(".", ","));
export const parseNum = (s) => { const v = Number(String(s ?? "").trim().replace(",", ".")); return Number.isFinite(v) ? v : null; };
export const horaMadrid = (iso) => { if (!iso) return ""; try { return new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" }).format(new Date(iso)); } catch { return ""; } };

// Estado que se enseña: un día confirmado que cambió después sale «cambiado» (lo marca la base con `cambiado_tras_confirmar`).
export const estadoDe = (fila) => (fila.cambiado_tras_confirmar && fila.estado === "confirmado" ? "cambiado" : fila.estado);
export const chip = (est, extra = "") => { const e = T.estados[est] || T.estados.sin_nada; return `<span class="${e.clase}" ${extra}><span aria-hidden="true">${e.marca}</span> ${e.texto}</span>`; };
export const hueco = (que) => `<div class="hueco" data-hueco="1">${esc(que ? T.todaviaCon(que) : T.todavia)}</div>`;
export const esTodavia = (r) => !r || r.ok === false && (r.error === "todavia_no");
export const avisoTexto = (a) => (T.avisos[a] ? T.avisos[a] : T.avisos.otro(a));
