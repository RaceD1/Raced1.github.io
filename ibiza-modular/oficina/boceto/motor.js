// Motor mínimo del boceto: sustituye al `support.js` del lienzo. Entiende lo que usan las 14 páginas y nada más:
//   {{ nombre }} y {{ a.b }} en texto y atributos · <sc-for list="{{ lista }}" as="x"> · <sc-if value="{{ v }}"> · onClick/onChange="{{ función }}" · this.setState / this.state
// Cada setState vuelve a dibujar la página entera desde la plantilla (como el original) y conserva el desplazamiento.
(function () {
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p) { Object.assign(this.state, p); window.__dcDibujar(); };
  window.DCLogic = DCLogic;

  var SVG = "http://www.w3.org/2000/svg";
  var RE = /\{\{\s*([A-Za-z_$][\w$]*(?:\.[\w$]+)*)\s*\}\}/g, UNO = /^\s*\{\{\s*([A-Za-z_$][\w$]*(?:\.[\w$]+)*)\s*\}\}\s*$/;
  function valor(ruta, ambito) { var p = ruta.split("."), v = ambito[p[0]]; for (var i = 1; i < p.length && v != null; i++) v = v[p[i]]; return v; }
  function texto(t, ambito) { return t.replace(RE, function (_, r) { var v = valor(r, ambito); return v == null ? "" : String(v); }); }
  function hijos(nodo, ambito, destino) { for (var n = nodo.firstChild; n; n = n.nextSibling) expandir(n, ambito, destino); }
  function expandir(n, ambito, destino) {
    if (n.nodeType === 3) { destino.appendChild(document.createTextNode(texto(n.nodeValue, ambito))); return; }
    if (n.nodeType !== 1) return;
    var etq = n.localName;
    if (etq === "sc-for") {
      var lista = valor((n.getAttribute("list").match(UNO) || [])[1] || "", ambito) || [], como = n.getAttribute("as");
      lista.forEach(function (it) { var a = Object.create(ambito); a[como] = it; hijos(n, a, destino); });
      return;
    }
    if (etq === "sc-if") { if (valor((n.getAttribute("value").match(UNO) || [])[1] || "", ambito)) hijos(n, ambito, destino); return; }
    var e = (etq === "svg" || destino.namespaceURI === SVG) ? document.createElementNS(SVG, etq) : document.createElement(etq);
    Array.prototype.forEach.call(n.attributes, function (at) {
      var m = at.name.match(/^on(click|change)$/i);
      if (m) { var f = (at.value.match(UNO) || [])[1]; var fn = f && valor(f, ambito); if (typeof fn === "function") e.addEventListener(m[1].toLowerCase(), fn); return; }
      if (at.name.indexOf("hint-") === 0) return;
      e.setAttribute(at.name, texto(at.value, ambito));
    });
    if (etq === "input" && e.hasAttribute("value")) e.value = e.getAttribute("value");
    hijos(n, ambito, e);
    destino.appendChild(e);
  }
  var comp;
  window.__dcDibujar = function () {
    var raiz = document.getElementById("raiz"), plantilla = document.getElementById("plantilla"), y = window.scrollY;
    var frag = document.createDocumentFragment(), vals = comp.renderVals();
    hijos(plantilla.content, vals, frag);
    raiz.replaceChildren(frag); window.scrollTo(0, y);
  };
  document.addEventListener("DOMContentLoaded", function () { if (window.__imGuardia === false) return; comp = new window.__DCComponente({}); window.__dcDibujar(); });
})();
