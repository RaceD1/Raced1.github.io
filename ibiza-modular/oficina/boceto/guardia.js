// Guardia del boceto: solo se ve dentro de la pantalla de entrada, tras una entrada correcta. Si alguien abre esta página directamente (o la entrada ya no está), vuelve a la entrada.
// Es una comprobación del lado del navegador y no protege nada: el boceto solo tiene datos de ejemplo. La sesión real (token) vive en memoria de la entrada y no se guarda en ningún sitio.
(function () {
  var dentro = false;
  try { dentro = window.parent !== window && window.parent.__imBoceto === true; } catch (e) { dentro = false; }
  window.__imGuardia = dentro;
  if (!dentro) { document.documentElement.style.display = "none"; window.location.replace("../index.html"); }
})();
