// Arranque de la pantalla de Marta: la entrada (P2-b) y, tras entrar, el boceto. El resto de la pantalla (barra, «Hoy», horas, paneles, «Aparatos») espera al sí de Marta al boceto.
import { CONFIG } from "./config.js";
import { T } from "./aspecto/textos.js";
import { crearAcceso } from "./acceso.js";
import { crearEntrada, almacenIndexedDB, almacenMemoria } from "../comun/entrada.js";
import { crearFlujo } from "../comun/entrada-flujo.js";
import { montarEntrada } from "../comun/entrada-dom.js";
import { montarMarco } from "./boceto-marco.js";

const acceso = crearAcceso(CONFIG);
const entrada = crearEntrada({ urlProyecto: CONFIG.url, fetchFn: (u, o) => fetch(u, o), cripto: crypto, ahora: Date.now, llaves: almacenIndexedDB("entrada-ibiza-modular"), sesion: almacenMemoria() });
// Solo el nombre que se le puso al aparato (no es un secreto). La llave del aparato vive en IndexedDB, no exportable; el token, en memoria.
const preferencias = { get: async (k) => { try { return localStorage.getItem("im:" + k) ?? undefined; } catch { return undefined; } }, set: async (k, v) => { try { localStorage.setItem("im:" + k, v); } catch { /* sin almacén: se vuelve a preguntar */ } } };
const flujo = crearFlujo({ entrada, quien: (token) => acceso.quien(token), entorno: CONFIG.entorno, preferencias, alCambiar: (e) => { dom.dibujar(e); marco.mostrar(e.vista === "dentro"); } });
// Tras entrar bien, la pantalla lleva al boceto (con datos de ejemplo); el resto de la pantalla espera al sí de Marta.
const marco = montarMarco({ entrada: document.getElementById("entrada"), cabecera: document.querySelector(".cabecera"), salir: () => flujo.salir() });
const dom = montarEntrada({ raiz: document.getElementById("entrada"), flujo, textos: T.entrada });
dom.arrancar();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
