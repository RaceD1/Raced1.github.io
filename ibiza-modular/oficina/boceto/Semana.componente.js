class Component extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 'evaristo', jueves: false, alta: '', generadas: {}, modal: '', aDia: 24, aDesde: '8:00', aHasta: '16:00', aExtra: '0', aObra: '', aCal: false, anotado: null, fMot: 'medico', fJust: 'si', fOtroTxt: '' }; }
  renderVals() {
    const s = this.state;
    const ok = s.jueves;
    const SAL = { marca: '✓', bg: '#E7F3EA', c: '#1B5E2F', borde: '2px solid #1B5E2F' };
    const NO = { marca: '◷', bg: '#FFF4E0', c: '#6B3A00', borde: '2px solid #B45309' };
    const P = [
      { id: 'evaristo', nombre: 'Raúl', rol: 'encargado (rol de ejemplo)', salio: ok, titulo: 'salió ahora', detalle: 'falta confirmar el jueves 19, que lleva aviso', puedeJueves: !ok },
      { id: 'casimiro', nombre: 'Dani', rol: 'peón (rol de ejemplo)', salio: true, titulo: 'salió el lunes 23' },
      { id: 'baltasar', nombre: 'Mateo', rol: 'oficial (rol de ejemplo)', salio: true, titulo: 'salió el lunes 23' },
      { id: 'teodoro', nombre: 'Pablo', rol: 'oficial (rol de ejemplo)', salio: true, titulo: 'salió el lunes 23', cambios: 'el martes 24 confirmaste una corrección de esta semana' },
      { id: 'rogelio', nombre: 'Elías', rol: 'herrero (rol de ejemplo)', salio: false, detalle: 'falta aceptar la nota del miércoles 18', irTxt: 'Ir al miércoles 18', irHref: 'Dia.html' },
      { id: 'trabL', nombre: 'Hugo', rol: 'peón (rol de ejemplo)', salio: true, titulo: 'salió el lunes 23' },
      { id: 'nicasio', nombre: 'Álvaro', rol: 'peón (rol de ejemplo)', salio: false, detalle: 'le falta la obra al viernes 20', irTxt: 'Ir a Por completar', irHref: 'PorCompletar.html' },
      { id: 'anselmo', nombre: 'Iván', rol: 'peón (rol de ejemplo)', salio: true, titulo: 'salió el lunes 23' },
      { id: 'hilario', nombre: 'Gael', rol: 'peón (rol de ejemplo)', salio: true, titulo: 'salió el lunes 23' } ];
    const tabs = P.map((x) => {
      const e = x.salio ? SAL : NO;
      const sel = s.sel === x.id;
      return { nombre: x.nombre, sel, marca: e.marca, bg: e.bg, c: e.c, borde: e.borde,
        outline: sel ? '3px solid #014397' : 'none', elegir: () => this.setState({ sel: x.id }) };
    });
    const x = P.find((y) => y.id === s.sel) || P[0];
    const gen = !!s.generadas[x.id];
    const hayCambios = !!x.cambios && !gen;
    const p = { ...x, titulo: gen ? 'generada por ti ahora' : (x.titulo || ''), hayCambios,
      genClase: hayCambios ? 'btn-pri' : 'btn-sec',
      genTxt: hayCambios ? 'Desde la última hoja, ' + x.cambios + '. Cuando termines tus cambios, pulsa «Generar la hoja» para sacarla corregida; no sale sola.' : 'La primera hoja sale sola cuando la semana está confirmada. Después, si corriges algo, pulsa «Generar la hoja» cuando termines; no sale sola.', detalle: x.detalle || '', noSalio: !x.salio, puedeJueves: !!x.puedeJueves, hayIr: !!x.irTxt, irTxt: x.irTxt || '', irHref: x.irHref || '#' };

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
    const aId = x.id, aNombre = x.nombre;
    const tot = hora(s.aHasta) - hora(s.aDesde);
    const totOk = isFinite(tot) && tot > 0;
    const ext = Number(String(s.aExtra).trim().replace(',', '.'));
    const extOk = String(s.aExtra).trim() !== '' && isFinite(ext);
    const aMal = !totOk || !extOk || ext < 0 || ext > tot;
    const aMalTxt = !totOk ? 'Revisa desde y hasta: «hasta» tiene que ser más tarde que «desde».' : 'La extra no puede ser mayor que el total (' + fmt(tot) + ' h) ni negativa.';
    const aCalDias = [];
    for (let k = 0; k < 6; k++) aCalDias.push({ n: '', label: '', sel: false, bg: '#FFFFFF', color: '#1A1D21', borde: 'transparent', peso: '400', vis: 'hidden', elegir: () => {} });
    for (let d = 1; d <= 30; d++) { const on = s.aDia === d, hoy = d === 25;
      aCalDias.push({ n: String(d), label: diaTxt(d), sel: on, bg: on ? '#014397' : '#FFFFFF', color: on ? '#FFFFFF' : '#1A1D21', borde: hoy ? '#014397' : 'transparent', peso: on || hoy ? '700' : '400', vis: 'visible', elegir: () => this.setState({ aDia: d, aCal: false }) }); }
    const aRec = (REC[aId] || []).map((o, k) => { const id = aId + k, on = s.aObra === id; return { n: o[0], refTxt: o[1] ? '· ' + o[1] : '', cuando: o[2], marca: on ? '●' : '○', bg: on ? '#E6EEF8' : '#FFFFFF', elegir: () => this.setState({ aObra: id }) }; });
    const obraElegida = aRec.find((o) => o.marca === '●');
    const anotar = { mAnotar: s.modal === 'anotar', aNombre, aDiaTxt: diaTxt(s.aDia), aCal: !!s.aCal, aCalDias,
      togCal: () => this.setState({ aCal: !s.aCal }),
      aDesde: s.aDesde, aHasta: s.aHasta, aExtra: s.aExtra,
      setDesde: (e) => this.setState({ aDesde: e.target.value }), setHasta: (e) => this.setState({ aHasta: e.target.value }), setExtra: (e) => this.setState({ aExtra: e.target.value }),
      aRec, aHayRec: aRec.length > 0, aSinRec: aRec.length === 0,
      aTotalTxt: totOk ? fmt(tot) + ' h' : '—', aNormTxt: totOk && !aMal ? fmt(tot - ext) + ' h' : '—',
      aMal, aMalTxt, aOp: aMal ? '0.45' : '1', aExtraBorde: aMal && totOk ? '#9B1C1C' : '#014397',
      abrirAnotar: () => this.setState({ modal: 'anotar', aDia: 24, aDesde: '8:00', aHasta: '16:00', aExtra: '0', aObra: '', aCal: false }),
      guardarAnotar: () => { if (aMal) return; this.setState({ modal: '', anotado: { id: aId, txt: '✓ Anotado: ' + aNombre + ', ' + diaTxt(s.aDia).replace(' (ayer)', '').replace(' (hoy)', '').toLowerCase() + ', ' + s.aDesde + '–' + s.aHasta + (obraElegida ? ', ' + obraElegida.n : '') + ': ' + fmt(tot) + ' h, ' + fmt(tot - ext) + ' normales y ' + fmt(ext) + ' de extra. Entra ya confirmado.', h: s.aDesde + '–' + s.aHasta, obra: obraElegida ? obraElegida.n : '', total: fmt(tot) + ' h', reparto: 'extra ' + fmt(ext) + ' · lo escribiste tú', dia: s.aDia } }); },
      hayAnotado: !!s.anotado, anotadoTxt: s.anotado ? s.anotado.txt : '' };
    const C = { t: '✓ Confirmado', bg: '#E7F3EA', c: '#1B5E2F', b: '#1B5E2F' };
    const PE = { t: '◷ Pendiente', bg: '#FFF4E0', c: '#6B3A00', b: '#B45309' };
    const D = [
      { dia: 'Lunes 16', e: C, tramos: '8:00–17:30 · Taller (base) · con Gael', total: '9,5', extra: '1,5' },
      { dia: 'Martes 17', e: C, tramos: '8:30–12:00 · Piso Azul · con Dani\n13:30–16:00 · Nave Beta · con Dani', total: '6', extra: '−2', resta: true },
      { dia: 'Miércoles 18', e: C, tramos: '8:00–17:00 · Almacén Alfa · con Mateo y Pablo', total: '9', extra: '1' },
      { dia: 'Jueves 19', e: ok ? C : PE, aviso: !ok, avisoTxt: 'dos datos distintos', tramos: '8:00–9:00 · Taller (base)\n9:00–13:30 · Nave Beta · con Dani\n13:30–18:00 · Almacén Alfa · con Hugo', total: '10', extra: '2' },
      { dia: 'Viernes 20', e: C, tramos: '8:30–15:30 · Almacén Alfa · con Dani\n15:30–17:00 · Taller (base) · con Dani', total: '8,5', extra: '0,5' },
      { dia: 'Sábado 21', e: C, tramos: '8:00–13:00 · Escuela Modelo · con Elías', total: '5', extra: '5' },
      { dia: 'Domingo 22', e: null, tramos: '', total: '', extra: '' } ];
    const dias = D.map((d) => ({ ...d, aviso: !!d.aviso, avisoTxt: d.avisoTxt || '',
      eTxt: d.e ? d.e.t : '', eBg: d.e ? d.e.bg : 'transparent', eColor: d.e ? d.e.c : '#2F3640', eBorde: d.e ? d.e.b : 'transparent',
      fondo: d.aviso ? '#FFF9EE' : '#FFFFFF', rColor: d.resta ? '#9B1C1C' : '#1A1D21', rPeso: d.resta ? '700' : '400' }));
    return { ...anotar, cerrar: () => this.setState({ modal: '', aCal: false }),
      tabs, p, dias,
      esEvaristo: x.id === 'evaristo', otro: x.id !== 'evaristo',
      esTrabR: x.id === 'anselmo', esTrabL: x.id === 'hilario',
      fMotivos: [ ['medico', 'Médico'], ['otro', 'Otro motivo'] ].map((m) => { const on = s.fMot === m[0]; return { t: m[1], sel: on, marca: on ? '●' : '○', bg: on ? '#014397' : '#FFFFFF', c: on ? '#FFFFFF' : '#014397', elegir: () => this.setState({ fMot: m[0] }) }; }),
      fMedico: s.fMot === 'medico', fOtro: s.fMot === 'otro', fOtroTxt: s.fOtroTxt,
      setFOtro: (e) => this.setState({ fOtroTxt: e.target.value }),
      fJust: [ ['si', 'Sí', '#1B5E2F'], ['no', 'No', '#9B1C1C'], ['nada', 'Sin saber', '#5B6370'] ].map((j) => { const on = s.fJust === j[0]; return { t: j[1], sel: on, marca: on ? '●' : '○', b: j[2], bg: on ? j[2] : '#FFFFFF', c: on ? '#FFFFFF' : j[2], elegir: () => this.setState({ fJust: j[0] }) }; }),
      falta: !ok,
      totConf: ok ? '48 h' : '38 h', jorConf: ok ? '38 h' : '30 h',
      extSemana: ok ? '8 h' : '6 h',
      extDetalle: ok ? '10 h de extra menos 2 que resta el martes 17' : '8 h de extra menos 2 que resta el martes 17',
      confirmarJueves: () => this.setState({ jueves: true }),
      generar: () => this.setState({ generadas: { ...s.generadas, [x.id]: true } }),
      altaPend: !s.alta, altaHecha: !!s.alta,
      altaTxt: s.alta === 'si' ? '✓ Jorge, dado de alta. Faltan sus datos laborales y anotar sus horas del lunes 23.' : '✓ Rechazado: «Jorge» no es un trabajador nuestro. No se anota nada.',
      darAlta: () => this.setState({ alta: 'si' }), rechazarAlta: () => this.setState({ alta: 'no' }) };
  }
}
window.__DCComponente = Component;
