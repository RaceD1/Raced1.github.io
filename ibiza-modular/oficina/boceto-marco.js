// Marco del boceto: tras una entrada correcta, esconde la entrada y enseña el boceto de la pantalla (datos de ejemplo) en un marco de la propia página, bajo una franja que lo dice y con «Salir».
// El boceto comprueba desde su página que está dentro de este marco (`window.__imBoceto`); abierto suelto, vuelve a la entrada. No guarda nada en el navegador.
export function montarMarco({ entrada, cabecera, salir, doc = document, ventana = window, ruta = "boceto/Main.html" }) {
  let caja = null;
  const quitar = () => { caja?.remove(); caja = null; ventana.__imBoceto = false; entrada.hidden = false; if (cabecera) cabecera.hidden = false; };
  const poner = () => {
    if (caja) return;
    ventana.__imBoceto = true; entrada.hidden = true; if (cabecera) cabecera.hidden = true;
    caja = doc.createElement("div"); caja.className = "marco-boceto";
    const franja = doc.createElement("div"); franja.className = "marco-franja";
    const t = doc.createElement("span"); t.textContent = "Boceto de tu pantalla, con datos de ejemplo.";
    const b = doc.createElement("button"); b.type = "button"; b.className = "enlace"; b.dataset.accion = "salir-boceto"; b.textContent = "Salir";
    b.addEventListener("click", () => { Promise.resolve(salir()).catch(() => {}); });
    franja.append(t, b);
    const m = doc.createElement("iframe"); m.src = ruta; m.title = "Boceto de la pantalla";
    caja.append(franja, m); doc.body.append(caja);
  };
  return { mostrar: (dentro) => (dentro ? poner() : quitar()) };
}
