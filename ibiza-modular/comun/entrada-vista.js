// Dibujo de la pantalla de entrada (P2-b): de un estado de `entrada-flujo.js` y los textos de la pantalla (`T.entrada`) saca HTML. Función pura, sin DOM.
// Sin estilos en línea ni scripts en línea (la CSP de la página no los deja): todo el aspecto está en CSS, y las acciones van en `data-accion`.
// Los textos no están aquí: viven en `aspecto/textos.js` de cada pantalla, con la identidad de su cliente.
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const campo = (id, etiqueta, valor, extra = "") => `<label class="campo" for="${id}">${esc(etiqueta)}<input id="${id}" name="${id}" value="${esc(valor)}" ${extra}></label>`;
const boton = (accion, texto, clase = "btn btn-pri", extra = "") => `<button type="button" class="${clase}" data-accion="${accion}" ${extra}>${esc(texto)}</button>`;
const pulsoFormulario = (texto) => `<button type="submit" class="btn btn-pri">${esc(texto)}</button>`;

function mensajes(e, E) {
  const o = [];
  if (e.aviso && E.avisos[e.aviso]) o.push(`<div class="aviso" role="status">${esc(E.avisos[e.aviso])}</div>`);
  if (e.ocupado) o.push(`<div class="aviso" role="status">${esc(E.ocupado)}</div>`);
  if (e.error) {
    const t = e.error === "pin_no_valido" ? E.errores.pin_no_valido() : (E.errores[e.error] ?? E.errores.otro);
    o.push(`<div class="aviso aviso-rojo" role="alert">${esc(t)}</div>`);
  }
  return o.join("");
}

export function dibujarEntrada(e, E) {
  const m = mensajes(e, E);
  switch (e.vista) {
    case "cargando": return `<section class="entrada"><p>${esc(E.cargando)}</p></section>`;
    case "correo": return `<section class="entrada"><h1>${esc(E.titulo)}</h1>${m}
      <form class="entrada-form" data-form="pedir_codigo">${E.primera ? `<p>${esc(E.primera)}</p>` : ""}
        ${campo("correo", E.correo, e.correo ?? "", 'type="email" autocomplete="email" required')}
        ${pulsoFormulario(E.pedirCodigo)}
      </form>
      ${e.pruebas ? `<form class="entrada-form entrada-pruebas" data-form="clave"><h2>${esc(E.pruebas.titulo)}</h2><p class="pequena">${esc(E.pruebas.ayuda)}</p>
        ${campo("correo_clave", E.correo, e.correo ?? "", 'type="email" autocomplete="email" required')}
        ${campo("clave", E.pruebas.clave, "", 'type="password" autocomplete="current-password" required')}
        ${campo("nombre_clave", E.nombreAparato, "", 'autocomplete="off" required maxlength="60"')}
        ${pulsoFormulario(E.pruebas.entrar)}
      </form>` : ""}
    </section>`;
    case "codigo": return `<section class="entrada"><h1>${esc(E.titulo)}</h1>${m}
      <p>${esc(E.codigoEnviado(e.correo))}</p>
      <form class="entrada-form" data-form="autorizar">
        <input type="hidden" name="correo" value="${esc(e.correo)}">
        ${campo("codigo", E.codigo, "", 'inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required')}
        ${campo("nombre", E.nombreAparato, e.nombre ?? "", 'autocomplete="off" required maxlength="60"')}
        ${pulsoFormulario(E.autorizar)}
      </form>
      <p>${boton("conMiCorreo", E.otroCorreo, "enlace")}</p>
    </section>`;
    case "pin_nuevo": return `<section class="entrada"><h1>${esc(E.pinNuevoTitulo)}</h1>${m}
      <p>${esc(E.pinNuevoAyuda)}</p>
      <form class="entrada-form" data-form="fijar_pin">
        ${campo("pin", E.pinNuevo, "", 'type="password" inputmode="numeric" autocomplete="new-password" pattern="[0-9]{4}" maxlength="4" required')}
        ${campo("pin2", E.pinRepite, "", 'type="password" inputmode="numeric" autocomplete="new-password" pattern="[0-9]{4}" maxlength="4" required')}
        ${pulsoFormulario(E.pinGuardar)}
      </form>
    </section>`;
    case "nombres": {
      const lista = (e.personas ?? []).map((p) => `<li><button type="button" class="btn btn-sec entrada-nombre" data-accion="elegir" data-persona="${esc(p.persona_id)}">${esc(p.nombre)}${p.tiene_pin ? "" : ` <span class="pequena">${esc(E.sinPin)}</span>`}</button></li>`).join("");
      return `<section class="entrada"><h1>${esc(E.nombresTitulo)}</h1>${m}<p>${esc(E.nombresAyuda)}</p>
        ${lista ? `<ul class="entrada-lista">${lista}</ul>` : `<p class="pequena">${esc(E.nadie)}</p>`}
        <p>${boton("conMiCorreo", E.conMiCorreo, "enlace")}</p>
      </section>`;
    }
    case "pin": {
      const puntos = [0, 1, 2, 3].map((i) => `<span class="entrada-punto${i < e.pin.length ? " lleno" : ""}" aria-hidden="true">${i < e.pin.length ? "●" : "○"}</span>`).join("");
      const teclas = ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => `<button type="button" class="btn btn-sec entrada-tecla" data-accion="tecla" data-tecla="${d}">${d}</button>`).join("")
        + boton("otraPersona", E.cambiarPersona, "btn btn-sec entrada-tecla entrada-tecla-txt") + `<button type="button" class="btn btn-sec entrada-tecla" data-accion="tecla" data-tecla="0">0</button>` + boton("borrar", E.borrar, "btn btn-sec entrada-tecla entrada-tecla-txt");
      return `<section class="entrada"><h1>${esc(E.pinTitulo(e.persona.nombre))}</h1>${m}
        <p>${esc(E.pinPide)}</p>
        <div class="entrada-puntos" role="img" aria-label="${esc(E.pinEscrito(e.pin.length))}">${puntos}</div>
        ${e.quedan === null || e.quedan === undefined ? "" : `<p class="entrada-quedan">${esc(E.quedan(e.quedan))}</p>`}
        <div class="entrada-teclado">${teclas}</div>
        <p>${boton("olvidado", E.olvidado, "enlace")}</p>
      </section>`;
    }
    case "olvidado": return `<section class="entrada"><h1>${esc(E.olvidadoTitulo)}</h1><p>${esc(E.olvidadoTexto)}</p>
      <p>${boton("volver", E.volver)}</p></section>`;
    case "dentro": return `<section class="entrada"><p class="entrada-hola">${esc(E.dentro(e.nombre))}</p><p>${boton("salir", E.salir, "btn btn-sec")}</p></section>`;
    case "sin_acceso": return `<section class="entrada"><p class="aviso aviso-rojo" role="alert">${esc(E.sinAcceso)}</p><p>${boton("salir", E.salir, "btn btn-sec")}</p></section>`;
    default: return `<section class="entrada"><p>${esc(E.cargando)}</p></section>`;
  }
}
