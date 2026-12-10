// Cliente de la entrada a las pantallas: código por aparato y PIN por persona (P2e). Lógica sin aspecto: la pantalla dibujada es P2 y la dibuja el boceto.
// Diseño: docs/architecture/horas-pantalla-oficina-r2/enmienda-1-entrada-pin.md §2.2 y §2.3. Habla solo con la Edge Function `entrada-pantallas`; no llama nunca a la base ni lleva ninguna persona hacia ella.
// Sin dependencias: sirve en el navegador y en Node (la batería lo importa). Todo lo de fuera entra por `crearEntrada`:
//   urlProyecto  https://<ref>.supabase.co          fetchFn  fetch          cripto  crypto (WebCrypto)          ahora  () => ms
//   llaves       almacén PERSISTENTE (IndexedDB en el navegador): guarda la llave del aparato (CryptoKey NO exportable) y su aparato_id
//   sesion       almacén de la sesión en curso (sessionStorage): el token de acceso, que muere con la pestaña
// El navegador no recibe nunca un refresh_token: del código recibe solo un permiso; de la entrada con PIN, solo el access_token.
//
//   const e = crearEntrada({ urlProyecto, fetchFn: fetch, cripto: crypto, ahora: Date.now, llaves: almacenIndexedDB("entrada"), sesion: almacenMemoria() });
//   await e.estado()                                 // {autorizado, aparato_id}
//   await e.pedirCodigo(correo)                      // el código de 6 cifras llega por correo (en pruebas no sale ningún correo)
//   await e.autorizar({ correo, codigo, nombre })    // o { correo, clave, nombre } con la contraseña provisional (solo pruebas) → {tiene_pin, permiso_id}
//   await e.fijarPin(permiso_id, "4827")             // el PIN se pone UNA vez, con el permiso del código. Si se olvida, root lo quita y se pone de nuevo como la primera vez (no hay «He olvidado mi PIN»)
//   await e.personas()                               // [{persona_id, nombre, tiene_pin, aviso}]
//   await e.entrar(persona_id, "4827")               // {ok, token} | {ok:false, error, quedan}
//   e.token()  e.actividad()  await e.tic()          // la página llama a tic() cada pocos segundos: renueva al 80 % de la vida del token y cierra por inactividad
//   await e.salir()
import { direccionFuncion } from "./region.mjs";

const enc = new TextEncoder();
const hexBytes = (h) => Uint8Array.from(h.match(/../g) ?? [], (x) => parseInt(x, 16));
const aB64u = (b) => { let s = ""; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unir = (...p) => { const o = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { o.set(x, i); i += x.length; } return o; };

export function almacenMemoria() {
  const m = new Map();
  return { get: async (k) => m.get(k), set: async (k, v) => { m.set(k, v); }, del: async (k) => { m.delete(k); } };
}
// IndexedDB guarda el CryptoKey tal cual (clonado estructurado): la llave privada se puede usar desde la página, pero no leer ni exportar.
export function almacenIndexedDB(nombre = "entrada") {
  const abrir = () => new Promise((ok, mal) => { const r = indexedDB.open(nombre, 1); r.onupgradeneeded = () => r.result.createObjectStore("v"); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
  const tx = async (modo, f) => { const db = await abrir(); return new Promise((ok, mal) => { const t = db.transaction("v", modo), q = f(t.objectStore("v")); t.oncomplete = () => ok(q?.result); t.onerror = () => mal(t.error); }); };
  return { get: (k) => tx("readonly", (s) => s.get(k)), set: (k, v) => tx("readwrite", (s) => s.put(v, k)), del: (k) => tx("readwrite", (s) => s.delete(k)) };
}

export function crearEntrada({ urlProyecto, fetchFn, cripto, ahora = Date.now, llaves, sesion, inactividadMs = 30 * 60 * 1000, reintentoMs = 15000 }) {
  let tokenActual = null, caducaEn = 0, vidaMs = 600000, sesionId = null, ultimaActividad = ahora(), proximoReintento = 0, reintentando = false, personaAbierta = null;

  async function post(ruta, cuerpo, cab = {}) {
    const raw = JSON.stringify(cuerpo ?? {});
    const r = await fetchFn(direccionFuncion(urlProyecto, "entrada-pantallas", ruta), { method: "POST", headers: { "Content-Type": "application/json", ...cab }, body: raw });
    const t = await r.text(); let c = null; try { c = JSON.parse(t); } catch { /* sin cuerpo */ }
    return { status: r.status, c, raw };
  }
  // Pide un reto y firma: reto ‖ ruta ‖ 0 ‖ aparato_id ‖ 0 ‖ sha256(cuerpo en bruto). El cuerpo se serializa una vez y es el mismo que se manda.
  async function firmado(ruta, cuerpo, aparatoId, clavePrivada) {
    const raw = JSON.stringify(cuerpo);
    const rr = await post("/reto", { aparato_id: aparatoId ?? undefined });
    if (rr.status !== 200 || !rr.c?.reto) throw new Error(`no se pudo pedir el reto (HTTP ${rr.status}${rr.c?.error ? " " + rr.c.error : ""})`);
    const h = new Uint8Array(await cripto.subtle.digest("SHA-256", enc.encode(raw)));
    const msg = unir(hexBytes(rr.c.reto), enc.encode(ruta), new Uint8Array([0]), enc.encode(aparatoId ?? ""), new Uint8Array([0]), h);
    const firma = await cripto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, clavePrivada, msg);
    const r = await fetchFn(direccionFuncion(urlProyecto, "entrada-pantallas", ruta), { method: "POST", headers: { "Content-Type": "application/json", "x-reto": rr.c.reto, "x-firma": aB64u(firma) }, body: raw });
    const t = await r.text(); let c = null; try { c = JSON.parse(t); } catch { /* sin cuerpo */ }
    return { status: r.status, c };
  }
  const aparato = async () => { const id = await llaves.get("aparato_id"), k = await llaves.get("llave"); return id && k ? { id, privada: k.privateKey } : null; };
  const guardarToken = (c) => { tokenActual = c.access_token; vidaMs = (Number(c.expires_in) || 600) * 1000; caducaEn = ahora() + vidaMs; reintentando = false; };

  return {
    token: () => tokenActual,
    sesionId: () => sesionId,
    reintentando: () => reintentando,
    actividad: () => { ultimaActividad = ahora(); },
    estado: async () => { const a = await aparato(); return { autorizado: !!a, aparato_id: a?.id ?? null }; },

    pedirCodigo: async (correo) => { const r = await post("/codigo/pedir", { correo }); return { ok: r.status === 200, status: r.status, error: r.c?.error }; },

    // Crea la llave del aparato AHORA (par ECDSA P-256, privada no exportable), canjea el código (o la contraseña provisional) en la función y, si pasa, guarda la llave y el aparato.
    // Para reautorizar un aparato que pide el código, se pasa su aparato_id (el guardado) y la llave nueva sustituye a la vieja.
    autorizar: async function ({ correo, codigo, clave, nombre }, _reintento = false) {
      const previo = _reintento ? null : await llaves.get("aparato_id");
      // La llave se reutiliza entre intentos mientras el aparato no se haya autorizado: así el límite de canjes por llave o aparato cuenta de verdad (D1 de la ronda 2).
      let par = await llaves.get("llave_pendiente");
      if (!par) { par = await cripto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]); await llaves.set("llave_pendiente", par); }
      const pub = await cripto.subtle.exportKey("jwk", par.publicKey);
      const cuerpo = { correo, nombre, clave_publica: { kty: pub.kty, crv: pub.crv, x: pub.x, y: pub.y }, ...(previo ? { aparato_id: previo } : {}), ...(codigo !== undefined ? { codigo } : { clave }) };
      const r = await firmado("/codigo/canjear", cuerpo, previo ?? null, par.privateKey);
      if (r.status !== 200 && previo && ["aparato_quitado", "aparato_no_valido"].includes(r.c?.error)) {   // el aparato guardado ya no existe o se quitó: se autoriza uno nuevo
        await llaves.del("aparato_id"); await llaves.del("llave");   // la llave pendiente se queda: sigue sin estar autorizada
        return this.autorizar({ correo, codigo, clave, nombre }, true);
      }
      if (r.status !== 200) return { ok: false, error: r.c?.error ?? "error", status: r.status };
      await llaves.set("llave", par); await llaves.set("aparato_id", r.c.aparato_id); await llaves.del("llave_pendiente");
      return { ok: true, aparato_id: r.c.aparato_id, tiene_pin: r.c.tiene_pin, permiso_id: r.c.permiso_id };
    },

    fijarPin: async (permisoId, pin) => {
      const a = await aparato(); if (!a) return { ok: false, error: "sin_aparato" };
      const r = await firmado("/pin/fijar", { aparato_id: a.id, permiso_id: permisoId, pin_nuevo: pin }, a.id, a.privada);
      return r.status === 200 ? { ok: true } : { ok: false, error: r.c?.error ?? "error" };
    },

    personas: async () => {
      const a = await aparato(); if (!a) return { ok: false, error: "sin_aparato" };
      const r = await firmado("/personas", { aparato_id: a.id }, a.id, a.privada);
      return r.status === 200 ? { ok: true, personas: r.c.personas ?? [] } : { ok: false, error: r.c?.error ?? "error" };
    },

    // Entra con el PIN. La persona sale de la sesión, no de este dato: `persona_id` solo dice contra qué verificador se compara.
    entrar: async (personaId, pin) => {
      const a = await aparato(); if (!a) return { ok: false, error: "sin_aparato" };
      const r = await firmado("/pin/entrar", { aparato_id: a.id, persona_id: personaId, pin }, a.id, a.privada);
      if (r.status === 200) {
        guardarToken(r.c); sesionId = r.c.sesion_id; ultimaActividad = ahora(); personaAbierta = personaId;
        await sesion.set("sesion", { sesion_id: sesionId, caduca: caducaEn });
        return { ok: true, token: tokenActual, sesion_id: sesionId };
      }
      return { ok: false, error: r.c?.error ?? "error", quedan: r.c?.quedan, reintentar_en: r.c?.reintentar_en };
    },

    // Renueva con la firma del aparato. Con Auth ocupado (429) no cierra nada: sigue con el token vivo y reintenta cada 15 s. Si el token caduca antes, vuelve a la entrada.
    renovar: async () => {
      const a = await aparato(); if (!a || !sesionId) return { ok: false, error: "sin_sesion" };
      const r = await firmado("/renovar", { aparato_id: a.id, sesion_id: sesionId }, a.id, a.privada);
      if (r.status === 200) { guardarToken(r.c); return { ok: true }; }
      if (r.c?.error === "auth_ocupado") { reintentando = true; proximoReintento = ahora() + (Number(r.c.reintentar_en) || 15) * 1000; return { ok: false, error: "auth_ocupado" }; }
      await cerrarLocal(); return { ok: false, error: r.c?.error ?? "error" };
    },

    // Una vuelta del reloj de la página. Devuelve lo que ha hecho: "inactivo" (vuelve a la entrada), "caducado", "renovado", "reintento", "ocupado" o "nada".
    tic: async function () {
      if (!tokenActual) return "nada";
      const t = ahora();
      if (t - ultimaActividad > inactividadMs) { await this.salir(); return "inactivo"; }   // sin actividad no se renueva: se cierra
      if (t >= caducaEn) { await cerrarLocal(); return "caducado"; }
      if (reintentando) { if (t < proximoReintento) return "ocupado"; const r = await this.renovar(); return r.ok ? "renovado" : (reintentando ? "reintento" : "caducado"); }
      if (t >= caducaEn - vidaMs * 0.2) { const r = await this.renovar(); return r.ok ? "renovado" : (reintentando ? "reintento" : "caducado"); }   // al 80 % de la vida del token
      return "nada";
    },

    salir: async () => {
      const a = await aparato();
      if (a && sesionId) { try { await firmado("/salir", { aparato_id: a.id, sesion_id: sesionId }, a.id, a.privada); } catch { /* el servidor cierra al caducar */ } }
      await cerrarLocal();
      return { ok: true };
    },
  };

  async function cerrarLocal() { tokenActual = null; sesionId = null; reintentando = false; personaAbierta = null; await sesion.del("sesion"); }
}
