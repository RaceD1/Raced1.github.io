// Flujo de la pantalla de entrada (P2-b): qué vista toca y qué pasa al pulsar. Sin aspecto y sin DOM: la vista la dibuja `entrada-vista.js` y la monta `entrada-dom.js`.
// Diseño: docs/architecture/horas-pantalla-oficina-r2/enmienda-1-entrada-pin.md §1 (variante a: nombre y PIN) y §5 (P2-b).
// Habla solo con `crearEntrada` (entrada.js) y con `quien(token)`, que llama a `panel_horas_sesion`. Ni el PIN ni el navegador dicen quién es la persona: lo dice la sesión.
//
//   const f = crearFlujo({ entrada, quien, entorno: "pruebas", preferencias, alCambiar: (estado) => dibujar(estado) });
//   await f.iniciar();   // → vista "correo" (aparato sin autorizar) o "nombres" (autorizado)
// Vistas: cargando · correo · codigo · pin_nuevo · nombres · pin · olvidado · dentro · sin_acceso
export const ESPERA_OCUPADO_MS = 15000;
const PIN_RE = /^[0-9]{4}$/;
const CORREO_RE = /^[^@\s]{1,100}@[^@\s]{1,150}\.[^@\s]{2,}$/;
const AMBITO = "horas";

export function crearFlujo({ entrada, quien, entorno = "real", preferencias, esperar = (ms) => new Promise((r) => setTimeout(r, ms)), alCambiar = () => {} }) {
  const pref = preferencias ?? { get: async () => undefined, set: async () => {} };
  let est = { vista: "cargando" };
  const poner = (e) => { est = { pruebas: entorno === "pruebas", ...e }; alCambiar(est); return est; };

  // Auth o el presupuesto de la función pueden estar ocupados: la pantalla lo dice y reintenta sola, con tope (E15 de la enmienda).
  async function conOcupado(f, vistaActual) {
    let r;
    for (let i = 0; i < 4; i++) {
      r = await f();
      if (r?.error !== "auth_ocupado") return r;
      poner({ ...vistaActual(), ocupado: true });
      await esperar(Number(r.reintentar_en) > 0 ? r.reintentar_en * 1000 : ESPERA_OCUPADO_MS);
    }
    return r;
  }

  async function cargarNombres(aviso) {
    const a = await entrada.estado();
    if (!a.autorizado) return poner({ vista: "correo", aviso });
    const r = await entrada.personas();
    if (r.ok) return poner({ vista: "nombres", personas: r.personas, aviso });
    if (["aparato_pide_codigo", "aparato_no_valido", "firma_no_valida", "sin_aparato"].includes(r.error)) return poner({ vista: "correo", bloqueado: true, aviso: "bloqueado" });
    return poner({ vista: "nombres", personas: [], error: r.error });
  }

  const flujo = {
    estado: () => est,
    iniciar: async () => { poner({ vista: "cargando" }); return cargarNombres(); },

    // Paso 1. En pruebas, además, la contraseña provisional ocupa el lugar del código (la canjea la función; fuera de pruebas la función la rechaza).
    pedirCodigo: async (correo) => {
      const c = String(correo ?? "").trim();
      const base = { bloqueado: est.bloqueado };
      if (!CORREO_RE.test(c)) return poner({ vista: "correo", ...base, correo: c, error: "correo_no_valido" });
      const r = await entrada.pedirCodigo(c);
      if (!r.ok) return poner({ vista: "correo", ...base, correo: c, error: r.error ?? "error" });
      return poner({ vista: "codigo", correo: c, nombre: (await pref.get("nombre_aparato")) ?? "", bloqueado: est.bloqueado });
    },
    entrarConClave: async (correo, clave, nombre) => {
      if (entorno !== "pruebas") return poner({ vista: "correo", error: "clave_no_permitida" });
      const c = String(correo ?? "").trim();
      if (!CORREO_RE.test(c) || !String(clave ?? "") || !String(nombre ?? "").trim()) return poner({ vista: "correo", correo: c, error: "faltan_datos", bloqueado: est.bloqueado });
      return autorizar({ correo: c, clave: String(clave), nombre: String(nombre).trim() }, () => ({ vista: "correo", correo: c, bloqueado: est.bloqueado }));
    },
    // Paso 2: el código de 6 cifras y el nombre del aparato.
    autorizar: async ({ correo, codigo, nombre }) => {
      const cod = String(codigo ?? "").trim(), nom = String(nombre ?? "").trim();
      const v = () => ({ vista: "codigo", correo, nombre: nom, bloqueado: est.bloqueado });
      if (!/^[0-9]{6}$/.test(cod)) return poner({ ...v(), error: "codigo_formato" });
      if (!nom) return poner({ ...v(), error: "nombre_vacio" });
      return autorizar({ correo, codigo: cod, nombre: nom }, v);
    },
    // Paso 3, solo la primera vez de cada persona: el PIN dos veces.
    fijarPin: async (pin, repite) => {
      const base = { vista: "pin_nuevo", permiso_id: est.permiso_id };
      if (!PIN_RE.test(String(pin ?? ""))) return poner({ ...base, error: "pin_formato" });
      if (pin !== repite) return poner({ ...base, error: "pin_distinto" });
      const r = await conOcupado(() => entrada.fijarPin(est.permiso_id, pin), () => base);
      if (r.ok) return cargarNombres("pin_guardado");
      if (r.error === "pin_trivial") return poner({ ...base, error: "pin_trivial" });
      if (["permiso_no_valido", "pin_ya_puesto"].includes(r.error)) return poner({ vista: "correo", error: "permiso_caducado" });
      return poner({ ...base, error: r.error ?? "error" });
    },

    elegir: async (personaId) => {
      const p = (est.personas ?? []).find((x) => String(x.persona_id) === String(personaId));
      if (!p) return est;
      if (!p.tiene_pin) return poner({ vista: "correo", aviso: "sin_pin", correo: "" });   // su primer PIN se pone con el código del correo
      return poner({ vista: "pin", persona: p, personas: est.personas, pin: "", quedan: null });
    },
    teclear: async (d) => {
      if (est.vista !== "pin" || est.ocupado || !/^[0-9]$/.test(String(d)) || est.pin.length >= 4) return est;
      entrada.actividad();
      const e = poner({ ...est, pin: est.pin + d, error: undefined });
      return e.pin.length === 4 ? flujo.entrarConPin(e.pin) : e;
    },
    borrar: async () => (est.vista === "pin" ? poner({ ...est, pin: est.pin.slice(0, -1) }) : est),
    entrarConPin: async (pin) => {
      const base = () => ({ vista: "pin", persona: est.persona, personas: est.personas, pin: "", quedan: est.quedan ?? null });
      if (!PIN_RE.test(String(pin ?? ""))) return poner({ ...base(), error: "pin_formato" });
      const persona = est.persona, personas = est.personas;
      const r = await conOcupado(() => entrada.entrar(persona.persona_id, pin), () => ({ ...base(), pin }));
      if (r.ok) return abrir(r.token, persona, personas);
      if (r.error === "pin_no_valido") return poner({ ...base(), error: "pin_no_valido", quedan: r.quedan });
      if (["aparato_pide_codigo", "aparato_no_valido", "firma_no_valida"].includes(r.error)) return poner({ vista: "correo", bloqueado: true, aviso: "bloqueado" });
      return poner({ ...base(), error: r.error ?? "error" });
    },
    olvidado: async () => poner({ vista: "olvidado", persona: est.persona, personas: est.personas }),
    volver: async () => cargarNombres(),
    otraPersona: async () => cargarNombres(),
    // «Soy yo y no tengo PIN» o «autorizar con mi correo»: vuelve al paso 1.
    conMiCorreo: async () => poner({ vista: "correo", correo: "" }),

    actividad: () => entrada.actividad(),
    // La página lo llama cada pocos segundos. Si la sesión se cierra (30 min sin tocar, 12 h, token que no se renueva) vuelve a la lista de nombres.
    tic: async () => {
      if (!["dentro", "sin_acceso"].includes(est.vista)) return "nada";
      const r = await entrada.tic();
      if (["inactivo", "caducado"].includes(r)) { await cargarNombres(r === "inactivo" ? "inactivo" : "caducado"); }
      return r;
    },
    salir: async () => { await entrada.salir(); return cargarNombres(); },
  };

  async function autorizar(datos, vistaActual) {
    const r = await conOcupado(() => entrada.autorizar(datos), vistaActual);
    if (!r.ok) return poner({ ...vistaActual(), error: r.error ?? "error" });
    await pref.set("nombre_aparato", datos.nombre);
    if (!r.tiene_pin) return poner({ vista: "pin_nuevo", permiso_id: r.permiso_id });
    return cargarNombres();
  }
  // La sesión sale de la base (panel_horas_sesion con el token de la entrada). El PIN no decide nada, ni tampoco lo que el navegador recuerde.
  async function abrir(token, persona, personas) {
    let s;
    try { s = await quien(token); } catch { s = null; }
    if (!s || s.error || !s.persona) { await entrada.salir(); return poner({ vista: "nombres", personas, error: "sin_sesion" }); }
    if (!Array.isArray(s.ambitos) || !s.ambitos.includes(AMBITO)) return poner({ vista: "sin_acceso", nombre: s.nombre });
    return poner({ vista: "dentro", nombre: s.nombre, persona: s.persona, ambitos: s.ambitos, prueba: !!s.prueba });
  }
  return flujo;
}
