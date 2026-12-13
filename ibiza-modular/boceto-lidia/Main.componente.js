class Component extends DCLogic {
  constructor(props) { super(props); this.state = { modal: '', obraOk: false, oModo: 'alta', oElegida: '' }; }
  renderVals() {
    const s = this.state;
    const E = {
      confirmado: { marca: '✓', estado: 'confirmado', bg: '#E7F3EA', c: '#1B5E2F', borde: '2px solid #1B5E2F' },
      pendiente: { marca: '◷', estado: 'pendiente', bg: '#FFF4E0', c: '#6B3A00', borde: '2px solid #B45309' },
      cambiado: { marca: '⇄', estado: 'cambiado', bg: '#E6EEF8', c: '#014397', borde: '2px solid #014397' },
      falta: { marca: '–', estado: 'falta sin aceptar', bg: '#EEF0F3', c: '#2F3640', borde: '2px solid #5B6370' },
      nada: { marca: '○', estado: 'sin nada', bg: '#FFFFFF', c: '#2F3640', borde: '2px dashed #5B6370' } };
    const P = [
      ['Raúl', 'pendiente'], ['Dani', 'pendiente'], ['Mateo', 'pendiente'], ['Pablo', 'cambiado'],
      ['Elías', 'pendiente'], ['Hugo', 'nada'], ['Álvaro', 'pendiente'], ['Iván', 'falta'], ['Gael', 'nada'] ];
    const personas = P.map(([nombre, k]) => ({ nombre, ...E[k] }));
    const nHechos = P.filter((x) => x[1] === 'confirmado' || x[1] === 'cambiado').length;
    const T = {
      pend: { borde: '#B45309', fondo: '#FFF9EE', c: '#6B3A00' },
      camb: { borde: '#014397', fondo: '#F5F8FC', c: '#014397' },
      rojo: { borde: '#9B1C1C', fondo: '#FFFFFF', c: '#9B1C1C' } };
    const tareas = [
      { n: 8, marca: '◷', titulo: 'Horas', linea: 'Las de ayer, martes 24, persona por persona. Iván tiene una falta por aceptar y Gael no mandó nada. 2 se pueden confirmar ya, sin avisos.', boton: 'Empezar por Raúl', href: 'Dia.html', ...T.pend },
      { n: 3, marca: '⇄', titulo: 'Cambios', linea: 'Proponen cambiar algo que ya confirmaste: Pablo (martes 24), Hugo (lunes 23, anularlo) y Dani (viernes 20).', boton: 'Ver los cambios', href: 'DiaCambiadoDesdeHoy.html', ...T.camb },
      { n: 5, marca: '', tri: true, titulo: 'Por completar', linea: 'Llegaron a medias: a Dani le falta el horario y a Álvaro la obra. Elías mandó dos mensajes del martes que no cuadran: mira si son las mismas horas. Gael y Iván no mandaron nada un día de trabajo: anota sus horas, pregúntales o di que no hay.', boton: 'Completar', href: 'PorCompletar.html', ...T.rojo },
      { n: 5, marca: '◷', titulo: 'Días anteriores', linea: 'Sin confirmar: lunes 23, 2 personas; viernes 20, 1 persona; jueves 19, 1 persona; miércoles 18, 1 persona.', boton: 'Ver', href: 'Dia.html', ...T.pend },
      s.obraOk
        ? { n: 0, marca: '✓', titulo: 'Obras nuevas', linea: 'Casa Pinar, dada de alta (O-008). Las horas de Álvaro ya se pueden confirmar.', sin: true, borde: '#1B5E2F', fondo: '#F7FBF8', c: '#1B5E2F' }
        : { n: 1, marca: '⚠', titulo: 'Obras nuevas', linea: 'Casa Pinar, nombrada por Álvaro. Sus horas esperan a que la des de alta o elijas otra.', obra: true, ...T.rojo },
      { n: 1, marca: '⚠', titulo: 'Altas pendientes', linea: 'Raúl mandó el lunes 23 horas de «Jorge», que no está dado de alta. No se anotaron: al darlo de alta, anótalas tú o pide a Raúl que las vuelva a mandar.', boton: 'Ver en Trabajadores', href: 'Semana.html', ...T.rojo },
      { n: 3, marca: '◷', titulo: 'La semana pasada, sin terminar', linea: 'Del 16 al 22. Raúl: el jueves 19, con un aviso. Elías: la nota del miércoles 18. Álvaro: la obra del viernes 20. Sigue aquí hasta que lo termines; mientras, sus hojas no salen.', boton: 'Ver en Trabajadores', href: 'Semana.html', ...T.pend },
      { n: 3, marca: '●', titulo: 'Material nuevo', linea: 'Fotos, notas de voz y textos, tal como llegaron.', boton: 'Mirar', href: 'MaterialDesdeHoy.html', ...T.camb }, 
      { n: 6, marca: '▤', titulo: 'Facturas de compra', linea: 'Por confirmar: 2 sin avisos y 4 con un aviso (una con la empresa por confirmar, una con el mismo número que otra, una ilegible y una de Amazon sin grupo).', boton: 'Ver las facturas', href: 'Facturas.html', propuesta: true, ...T.camb } ];
    const opc = (lista, campo) => lista.map((o) => { const on = s[campo] === o.id; return { ...o, marca: on ? '●' : '○', bg: on ? '#E6EEF8' : '#FFFFFF', elegir: () => this.setState({ [campo]: o.id }) }; });
    const tabSt = (on) => on ? 'background:#014397;color:#FFFFFF;border:2px solid #014397' : 'background:#FFFFFF;color:#014397;border:2px solid #014397';
    return {
      personas, nHechos, nQuedan: P.length - nHechos,
      tareas: tareas.map((t) => ({ ...t, bst: 'solid', tri: !!t.tri, propuesta: !!t.propuesta, esLink: !t.sin && !t.obra, esObra: !!t.obra, href: t.href || '', boton: t.boton || '' })),
      mObra: s.modal === 'obra', abrirObra: () => this.setState({ modal: 'obra' }), cerrar: () => this.setState({ modal: '' }),
      oAlta: s.oModo === 'alta', oEs: s.oModo === 'es', stAlta: tabSt(s.oModo === 'alta'), stEs: tabSt(s.oModo === 'es'),
      verAlta: () => this.setState({ oModo: 'alta' }), verEs: () => this.setState({ oModo: 'es' }),
      opcNueva: opc([ { id: 'r1', n: 'Las Lomas', ref: 'O-007' }, { id: 'r2', n: 'Almacén Gamma', ref: 'O-001' }, { id: 'r3', n: 'Nave Beta', ref: 'O-005' } ], 'oElegida'),
      guardarObra: () => this.setState({ modal: '', obraOk: true }) };
  }
}
window.__DCComponente = Component;
