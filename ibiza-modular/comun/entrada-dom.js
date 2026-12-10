// Monta la entrada en la página: dibuja cada estado del flujo, recoge los pulsos y manda al flujo. Es la única parte de la entrada que toca el DOM.
//   const dom = montarEntrada({ raiz, flujo, textos: T.entrada, doc: document });
//   dom.arrancar();   // dibuja, escucha pulsos y actividad, y llama a flujo.tic() cada 5 s
import { dibujarEntrada } from "./entrada-vista.js";

export function montarEntrada({ raiz, flujo, textos, doc = document, ventana = window, cadaMs = 5000 }) {
  const dibujar = (e) => {
    raiz.innerHTML = dibujarEntrada(e, textos);
    const primero = raiz.querySelector("input:not([type=hidden])");
    if (primero) primero.focus();
  };
  const datos = (form) => Object.fromEntries(new FormData(form).entries());
  const alPulsar = async (ev) => {
    flujo.actividad();
    const b = ev.target.closest?.("[data-accion]"); if (!b || !raiz.contains(b)) return;
    const a = b.dataset.accion;
    if (a === "elegir") return flujo.elegir(b.dataset.persona);
    if (a === "tecla") return flujo.teclear(b.dataset.tecla);
    if (a === "borrar") return flujo.borrar();
    if (a === "olvidado") return flujo.olvidado();
    if (a === "volver") return flujo.volver();
    if (a === "otraPersona") return flujo.otraPersona();
    if (a === "conMiCorreo") return flujo.conMiCorreo();
    if (a === "salir") return flujo.salir();
  };
  const alFormulario = async (ev) => {
    const f = ev.target.closest?.("[data-form]"); if (!f) return;
    ev.preventDefault(); flujo.actividad();
    const d = datos(f);
    if (f.dataset.form === "pedir_codigo") return flujo.pedirCodigo(d.correo);
    if (f.dataset.form === "autorizar") return flujo.autorizar({ correo: d.correo, codigo: d.codigo, nombre: d.nombre });
    if (f.dataset.form === "fijar_pin") return flujo.fijarPin(d.pin, d.pin2);
    if (f.dataset.form === "clave") return flujo.entrarConClave(d.correo_clave, d.clave, d.nombre_clave);
  };
  return {
    dibujar,
    arrancar: () => {
      raiz.addEventListener("click", alPulsar);
      raiz.addEventListener("submit", alFormulario);
      for (const t of ["keydown", "pointerdown", "touchstart"]) doc.addEventListener(t, () => flujo.actividad(), { passive: true });
      ventana.setInterval(() => { flujo.tic().catch(() => {}); }, cadaMs);
      return flujo.iniciar();
    },
  };
}
