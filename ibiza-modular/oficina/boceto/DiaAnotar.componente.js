class Component extends DCLogic {
  constructor(props) { super(props); this.state = { conf: {}, sel: 'hilario', modal: 'anotar', obraOk: false, dudosaOk: false, oModo: 'alta', oElegida: '', dElegida: 'obra3', aDia: 24, aDesde: '8:00', aHasta: '16:00', aExtra: '0', aObra: '', aCal: true, anotado: null }; }
  renderVals() {
    const s = this.state, conf = s.conf;
    const nv = (h, dur, extra) => ({ h, voz: true, dur, dijo: '[transcripción de la nota, tal cual]', ...(extra || {}) });
    const tx = (h, extra) => ({ h, texto: true, dijo: '[el mensaje, tal cual]', ...(extra || {}) });
    const as = (h, dijo) => ({ h, asis: true, dijo });
    const base = [
      { id: 'evaristo', nombre: 'Raúl', rol: 'encargado (rol de ejemplo)', estado: 'pendiente',
        tramos: [ { h: '8:30–12:00', obra: s.dudosaOk ? 'Piso Azul' : '«el piso»', dudosa: !s.dudosaOk, con: 'con Dani', autor: 'él', voz: true },
                  { h: '13:30–16:00', obra: 'Nave Beta', con: 'con Dani', autor: 'él', auto: 'el texto de las 18:20 dice lo mismo que el de las 18:05, ahora con la obra.' } ],
        total: '6 h', reparto: 'extra −2', resta: true, material: '1 foto de material',
        notas: [ nv('17:38', '0:09'), nv('17:40', '0:21', { dijo: '[transcripción de la nota, tal cual: dice «el piso» sin decir cuál]' }), as('17:41', 'ACLARACIÓN DE HORAS\n\n1. ¿En qué piso estuviste por la mañana?\nA. Piso Azul\nB. Piso Verde\nC. Otra obra'), tx('18:05', { dijo: 'por la tarde 2 horas y media' }), as('18:06', 'ACLARACIÓN DE HORAS\n\n1. ¿En qué obra estuviste por la tarde?\nA. Nave Beta\nB. Almacén Alfa\nC. Otra obra'), tx('18:20', { dijo: 'por la tarde de 13:30 a 16:00 en Nave Beta con Dani' }) ],
        avisos: s.dudosaOk ? [] : [ { t: '«el piso» no dice cuál es. A la pregunta de las 17:41 no ha contestado (lo que mandó después es de la tarde): elige la obra.', k: 'aviso' } ],
        bloqueoTxt: s.dudosaOk ? '' : 'Se confirma cuando elijas la obra.' },
      { id: 'casimiro', nombre: 'Dani', rol: 'peón (rol de ejemplo)', estado: 'pendiente',
        tramos: [ { h: '8:30–12:00', obra: 'Piso Azul', con: 'con Raúl', autor: 'él', voz: true },
                  { h: '13:30–16:30', obra: 'Nave Beta', con: 'con Raúl', autor: 'él' } ],
        total: '6,5 h', reparto: 'extra −1,5', resta: true, notas: [ nv('17:15', '0:14', { dijo: '[transcripción de la nota, tal cual: dice «el piso» sin decir cuál]' }), as('17:16', 'ACLARACIÓN DE HORAS\n\n1. ¿En qué piso estuviste por la mañana?\nA. Piso Azul\nB. Piso Verde\nC. Otra obra'), tx('17:20', { dijo: 'A' }) ],
        avisos: [] },
      { id: 'baltasar', nombre: 'Mateo', rol: 'oficial (rol de ejemplo)', estado: 'pendiente',
        tramos: [ { h: '8:00–17:30', obra: 'Almacén Alfa', con: 'con Pablo', autor: 'él', rect: 'antes 8:00–16:00, 8 h · lo cambió Mateo a las 18:40' } ],
        notas: [ nv('16:05', '0:24'), nv('16:07', '0:11'), nv('18:40', '0:16', { corrige: true }), nv('18:42', '0:07') ],
        total: '9,5 h', reparto: 'extra 1,5', avisos: [] },
      { id: 'teodoro', nombre: 'Pablo', rol: 'oficial (rol de ejemplo)', estado: 'confirmado', trasConf: true,
        tramos: [ { h: '8:00–17:30', obra: 'Almacén Alfa', con: 'con Mateo', autor: 'él' } ],
        notas: [ nv('16:20', '0:18') ],
        total: '9,5 h', reparto: 'extra 1,5', avisos: [ { t: 'Pablo propone cambiar lo que confirmaste: de 9,5 h a 8 h (8:00–16:00). Decide en Cambios.', k: 'cambio' } ] },
      { id: 'rogelio', nombre: 'Elías', rol: 'herrero (rol de ejemplo)', estado: 'pendiente',
        tramos: [ { h: '11:00–17:00', obra: 'Taller (base)', con: 'solo', autor: 'él' } ],
        notas: [ tx('16:00', { dijo: 'hoy 5 horas en el taller' }), as('16:01', 'ACLARACIÓN DE HORAS\n\n1. ¿A qué hora empezaste y a qué hora terminaste en el taller?'), tx('17:05', { dijo: 'de 8 a 11 gestiones y de 11 a 17 en el taller, 6 horas' }) ], nota: '«gestiones de 8 a 11»', notaFalta: true, total: '6 h', reparto: 'extra −2', resta: true, material: '1 nota de voz de material',
        avisos: [ { t: 'Hay una falta y también horas: «gestiones de 8 a 11» y 6 h en el taller.', k: 'aviso' }, { t: 'El texto de las 16:00 decía 5 h en el taller, sin horario, y el de las 17:05 dice 11:00–17:00, 6 h. No se sabe si son las mismas horas: está en Por completar.', k: 'aviso' } ] },
      { id: 'trabL', nombre: 'Hugo', rol: 'peón (rol de ejemplo)', estado: 'nada',
        tramos: [ { h: '8:00–16:00', obra: 'Nave Beta', con: 'con Elías', autor: 'él', tachado: true, rect: 'antes 8 h, ahora anulado · lo anuló el asistente a las 18:20, tras un mensaje de Hugo' } ],
        notas: [ tx('16:10'), tx('18:20') ], total: '0 h', reparto: 'anulado', avisos: [] },
      { id: 'nicasio', nombre: 'Álvaro', rol: 'peón (rol de ejemplo)', estado: 'pendiente',
        tramos: [ { h: '8:00–13:00', obra: s.obraOk ? 'Casa Pinar' : 'Casa Pinar', nueva: !s.obraOk, con: 'solo', autor: 'él' } ], notas: [ nv('13:30', '0:12') ],
        nota: '«llueve»', notaFalta: true, total: '5 h', reparto: 'extra −3', resta: true,
        avisos: [ { t: 'Hay una falta y también horas: «llueve» y 5 h en Casa Pinar.', k: 'aviso' } ].concat(s.obraOk ? [] : [ { t: 'Casa Pinar no está en la lista de obras.', k: 'aviso' } ]),
        bloqueoTxt: s.obraOk ? '' : 'Se confirma cuando des de alta la obra o elijas otra.' },
      { id: 'anselmo', nombre: 'Iván', rol: 'peón (rol de ejemplo)', estado: 'falta', tramos: [], notas: [ tx('7:45') ], nota: '«asuntos propios», todo el día', esFalta: true, total: '0 h', reparto: 'falta con motivo', avisos: [] },
      { id: 'hilario', nombre: 'Gael', rol: 'peón (rol de ejemplo)', estado: 'nada', tramos: [], total: '—', reparto: 'no mandó horas ni falta', avisos: [] } ];
    const EST = {
      confirmado: { t: 'Confirmado', m: '✓', bg: '#E7F3EA', c: '#1B5E2F', b: '2px solid #1B5E2F' },
      pendiente: { t: 'Pendiente', m: '◷', bg: '#FFF4E0', c: '#6B3A00', b: '2px solid #B45309' },
      cambiado: { t: 'Cambió tras confirmar', m: '⇄', bg: '#E6EEF8', c: '#014397', b: '2px solid #014397' },
      falta: { t: 'Falta sin aceptar', m: '–', bg: '#EEF0F3', c: '#2F3640', b: '2px solid #5B6370' },
      nada: { t: 'Sin nada', m: '○', bg: '#FFFFFF', c: '#2F3640', b: '2px dashed #5B6370' } };
    const AV = { aviso: { bg: '#FDECEA', color: '#9B1C1C', marca: '⚠' }, cambio: { bg: '#E6EEF8', color: '#014397', marca: '⇄' } };
    const an = s.anotado && s.anotado.dia === 24 ? s.anotado : null;
    base.forEach((r) => { if (an && an.id === r.id && r.tramos.length === 0 && !r.esFalta) { r.tramos = [ { h: an.h, obra: an.obra || 'sin obra', con: 'sin acompañantes anotados', autor: 'Marta' } ]; r.total = an.total; r.reparto = an.reparto; r.estado = 'confirmado'; } });
    const filas = base.map((r) => {
      const estado = conf[r.id] ? 'confirmado' : r.estado;
      const vista = r.trasConf ? 'cambiado' : estado;
      const e = EST[vista];
      const sel = s.sel === r.id;
      const bloqueo = !!r.bloqueoTxt && estado === 'pendiente';
      const verCambio = !!r.trasConf;
      const t0 = r.tramos[0] || {};
      return { ...r, estado, sel, marca: e.m, eTxt: estado === 'confirmado' && r.esFalta ? 'Falta aceptada' : e.t, eBg: e.bg, eColor: e.c, eBorde: e.b,
        tOutline: sel ? '3px solid #014397' : 'none',
        tramos: r.tramos.map((t) => ({ ...t, tachado: t.tachado ? 'line-through' : 'none', nueva: !!t.nueva, dudosa: !!t.dudosa, rect: !!t.rect, rectTxt: t.rect || '', auto: !!t.auto, autoTxt: t.auto || '' })),
        notas: (r.notas || []).map((n, k) => { return { ...n, voz: !!n.voz, texto: !!n.texto, asis: !!n.asis, corrige: !!n.corrige, dur: n.dur || '', estilo: n.asis ? 'normal' : 'italic', color: n.asis ? '#014397' : '#3D4451' }; }),
        hayNotas: (r.notas || []).length > 0, nombreMay: r.nombre.toUpperCase(),
        notasTxt: (() => { const N = r.notas || []; const v = N.filter((n) => n.voz).length, a = N.filter((n) => n.asis).length, m = N.length - v - a; const p = [v ? v + (v === 1 ? ' nota de voz' : ' notas de voz') : '', m ? m + (m === 1 ? ' mensaje' : ' mensajes') : '', a ? a + (a === 1 ? ' pregunta del asistente' : ' preguntas del asistente') : ''].filter(Boolean); return (p.length > 1 ? p.slice(0, -1).join(', ') + ' y ' + p[p.length - 1] : p.join('')) + ', por orden de llegada'; })(),
        borrador: r.id === 'evaristo' ? '¿Me puedes confirmar en qué piso trabajaste el martes 24 de noviembre, de 8:30 a 12:00?' : '¿Me puedes confirmar las horas del martes 24 de noviembre?',
        avisos: estado === 'confirmado' && !r.trasConf ? [] : r.avisos.map((a) => ({ t: a.t, ...AV[a.k] })),
        rColor: r.resta ? '#9B1C1C' : '#1A1D21',
        dos: r.dos || [], tieneDos: !!r.dos && estado === 'pendiente',
        tieneNota: !!r.nota, notaEt: (r.esFalta || r.notaFalta) ? 'Falta · se acepta al confirmar ·' : 'Nota del día · se acepta al confirmar ·', tieneMat: !!r.material,
        provisional: estado !== 'confirmado' && estado !== 'nada',
        puede: (estado === 'pendiente' || estado === 'falta') && !verCambio && !bloqueo,
        confirmarTxt: r.esFalta ? 'Aceptar la falta de ' + r.nombre : 'Confirmar el día de ' + r.nombre,
        verCambio, bloqueo, hecho: estado === 'confirmado',
        editable: !verCambio && estado !== 'confirmado',
        corregirTxt: 'Corregir', puedeCorregir: r.tramos.length > 0,
        cEnt: t0.h ? t0.h.split('–')[0] : '', cSal: t0.h ? t0.h.split('–')[1] : '', cObra: t0.obra || '', cCon: t0.con ? t0.con.replace('con ', '') : '',
        cAviso: r.tramos.length > 0 ? 'No se borra nada: queda como corrección y el día sale como cambiado.' : 'Lo que anotas tú entra ya confirmado.',
        sinAviso: estado === 'pendiente' && r.avisos.length === 0 && !bloqueo,
        elegir: () => this.setState({ sel: r.id }),
        confirmar: () => this.setState({ conf: { ...s.conf, [r.id]: true } }) };
    });
    const sel = filas.find((f) => f.sel) || filas[0];
    const pend = filas.filter((f) => f.estado !== 'confirmado');
    const i = filas.indexOf(sel);
    const sig = filas.slice(i + 1).concat(filas.slice(0, i)).find((f) => f.estado !== 'confirmado');
    const sinAviso = filas.filter((f) => f.sinAviso);
    const opc = (lista, campo) => lista.map((o) => { const on = s[campo] === o.id; return { ...o, marca: on ? '●' : '○', bg: on ? '#E6EEF8' : '#FFFFFF', elegir: () => this.setState({ [campo]: o.id }) }; });

    const REC = { evaristo: [ ['Nave Beta', 'O-005', 'martes 24'], ['Almacén Alfa', 'O-004', 'viernes 20'], ['Taller (base)', '', 'viernes 20'] ],
      casimiro: [ ['Piso Azul', 'O-006', 'martes 24'], ['Nave Beta', 'O-005', 'martes 24'], ['Almacén Alfa', 'O-004', 'lunes 23'] ],
      baltasar: [ ['Almacén Alfa', 'O-004', 'martes 24'] ], teodoro: [ ['Almacén Alfa', 'O-004', 'martes 24'] ],
      rogelio: [ ['Taller (base)', '', 'martes 24'], ['Escuela Modelo', 'O-002', 'sábado 21'] ],
      trabL: [ ['Nave Beta', 'O-005', 'lunes 23'], ['Almacén Alfa', 'O-004', 'jueves 19'] ],
      nicasio: [], anselmo: [],
      hilario: [ ['Nave Beta', 'O-005', 'lunes 23'], ['Escuela Modelo', 'O-002', 'viernes 20'] ] };
    const WD = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const diaTxt = (d) => WD[(d - 1) % 7] + ' ' + d + ' de noviembre' + (d === 24 ? ' (ayer)' : d === 25 ? ' (hoy)' : '');
    const hora = (x) => { const m = String(x || '').trim().replace(/h$/i, '').match(/^(\d{1,2})(?:[:.,](\d{2}))?$/); if (!m) return NaN; const h = +m[1], mi = m[2] ? +m[2] : 0; return (h > 23 || mi > 59) ? NaN : h + mi / 60; };
    const fmt = (n) => (Math.round(n * 100) / 100).toString().replace('.', ',');
    const aId = sel.id, aNombre = sel.nombre;
    const tot = hora(s.aHasta) - hora(s.aDesde);
    // Extra propuesta con la regla del reparto del panel (client-rules l.21; 288): laborable, lo que pase de 8; sábado, domingo o festivo, todo. El boceto no marca festivos; la pantalla real lo mira con horas_es_festivo.
    const sugExtra = (d, de, ha) => { const t = hora(ha) - hora(de); if (!isFinite(t) || t <= 0) return null; const wd = (d - 1) % 7; return fmt(wd === 6 || wd === 0 ? t : Math.max(0, t - 8)); };
    const conSug = (d, de, ha) => { const x = s.aExtraMano ? null : sugExtra(d, de, ha); return x === null ? {} : { aExtra: x }; };
    const totOk = isFinite(tot) && tot > 0;
    const ext = Number(String(s.aExtra).trim().replace(',', '.'));
    const extOk = String(s.aExtra).trim() !== '' && isFinite(ext);
    const aMal = !totOk || !extOk || ext < 0 || ext > tot;
    const aMalTxt = !totOk ? 'Revisa desde y hasta: «hasta» tiene que ser más tarde que «desde».' : 'La extra no puede ser mayor que el total (' + fmt(tot) + ' h) ni negativa.';
    const aCalDias = [];
    for (let k = 0; k < 6; k++) aCalDias.push({ n: '', label: '', sel: false, bg: '#FFFFFF', color: '#1A1D21', borde: 'transparent', peso: '400', vis: 'hidden', elegir: () => {} });
    for (let d = 1; d <= 30; d++) { const on = s.aDia === d, hoy = d === 25;
      aCalDias.push({ n: String(d), label: diaTxt(d), sel: on, bg: on ? '#014397' : '#FFFFFF', color: on ? '#FFFFFF' : '#1A1D21', borde: hoy ? '#014397' : 'transparent', peso: on || hoy ? '700' : '400', vis: 'visible', elegir: () => this.setState({ aDia: d, aCal: false, ...conSug(d, s.aDesde, s.aHasta) }) }); }
    const aRec = (REC[aId] || []).map((o, k) => { const id = aId + k, on = s.aObra === id; return { n: o[0], refTxt: o[1] ? '· ' + o[1] : '', cuando: o[2], marca: on ? '●' : '○', bg: on ? '#E6EEF8' : '#FFFFFF', elegir: () => this.setState({ aObra: id }) }; });
    const obraElegida = aRec.find((o) => o.marca === '●');
    const anotar = { mAnotar: s.modal === 'anotar', aNombre, aDiaTxt: diaTxt(s.aDia), aCal: !!s.aCal, aCalDias,
      togCal: () => this.setState({ aCal: !s.aCal }),
      aDesde: s.aDesde, aHasta: s.aHasta, aExtra: s.aExtra,
      setDesde: (e) => this.setState({ aDesde: e.target.value, ...conSug(s.aDia, e.target.value, s.aHasta) }), setHasta: (e) => this.setState({ aHasta: e.target.value, ...conSug(s.aDia, s.aDesde, e.target.value) }), setExtra: (e) => this.setState({ aExtra: e.target.value, aExtraMano: true }),
      aRec, aHayRec: aRec.length > 0, aSinRec: aRec.length === 0,
      aTotalTxt: totOk ? fmt(tot) + ' h' : '—', aNormTxt: totOk && !aMal ? fmt(tot - ext) + ' h' : '—',
      aMal, aMalTxt, aOp: aMal ? '0.45' : '1', aExtraBorde: aMal && totOk ? '#9B1C1C' : '#014397',
      abrirAnotar: () => this.setState({ modal: 'anotar', aDia: 24, aDesde: '8:00', aHasta: '16:00', aExtra: '0', aExtraMano: false, aObra: '', aCal: false }),
      guardarAnotar: () => { if (aMal) return; this.setState({ modal: '', anotado: { id: aId, txt: '✓ Anotado: ' + aNombre + ', ' + diaTxt(s.aDia).replace(' (ayer)', '').replace(' (hoy)', '').toLowerCase() + ', ' + s.aDesde + '–' + s.aHasta + (obraElegida ? ', ' + obraElegida.n : '') + ': ' + fmt(tot) + ' h, ' + fmt(tot - ext) + ' normales y ' + fmt(ext) + ' de extra. Entra ya confirmado.', h: s.aDesde + '–' + s.aHasta, obra: obraElegida ? obraElegida.n : '', total: fmt(tot) + ' h', reparto: 'extra ' + fmt(ext) + (s.aExtraMano ? ' · lo escribiste tú' : ' · con la regla'), dia: s.aDia } }); },
      hayAnotado: !!s.anotado, anotadoTxt: s.anotado ? s.anotado.txt : '' };
    const tabSt = (on) => on ? 'background:#014397;color:#FFFFFF;border:2px solid #014397' : 'background:#FFFFFF;color:#014397;border:2px solid #014397';
    return { ...anotar,
      filas, sel, nPend: pend.length, todoHecho: pend.length === 0,
      haySiguiente: !!sig, siguiente: sig ? sig.nombre : '', irSiguiente: () => { if (sig) this.setState({ sel: sig.id }); },
      haySinAviso: sinAviso.length > 0,
      txtSinAviso: sinAviso.length === 1 ? 'Confirmar ya a ' + sinAviso[0].nombre + ' (sin avisos)' : 'Confirmar de una vez los ' + sinAviso.length + ' sin avisos (' + sinAviso.map((f) => f.nombre).join(' y ') + ')',
      confirmarSinAviso: () => { const c = { ...s.conf }; sinAviso.forEach((f) => { c[f.id] = true; }); this.setState({ conf: c }); },
      mObra: s.modal === 'obra', mDudosa: s.modal === 'dudosa', mCorregir: s.modal === 'corregir', mPreguntar: s.modal === 'preguntar',
      abrirObra: () => this.setState({ modal: 'obra' }), abrirDudosa: () => this.setState({ modal: 'dudosa' }),
      abrirCorregir: () => this.setState({ modal: 'corregir' }), abrirPreguntar: () => this.setState({ modal: 'preguntar' }),
      cerrar: () => this.setState({ modal: '', aCal: false }),
      oAlta: s.oModo === 'alta', oEs: s.oModo === 'es', stAlta: tabSt(s.oModo === 'alta'), stEs: tabSt(s.oModo === 'es'),
      verAlta: () => this.setState({ oModo: 'alta' }), verEs: () => this.setState({ oModo: 'es' }),
      opcNueva: opc([ { id: 'r1', n: 'Las Lomas', ref: 'O-007' }, { id: 'r2', n: 'Almacén Gamma', ref: 'O-001' }, { id: 'r3', n: 'Nave Beta', ref: 'O-005' } ], 'oElegida'),
      opcDudosa: opc([ { id: 'obra3', n: 'Piso Azul', ref: 'O-006', nota: ' · Dani dijo esta ese día' }, { id: 'obraV', n: 'Piso Verde', ref: 'O-003', nota: '' } ], 'dElegida'),
      guardarObra: () => this.setState({ modal: '', obraOk: true }),
      guardarDudosa: () => this.setState({ modal: '', dudosaOk: true }) };
  }
}
window.__DCComponente = Component;
