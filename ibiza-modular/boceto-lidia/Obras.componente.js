class Component extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 'obraA', modal: '', paso: 'botones', vista: 'activas', archivadas: [], vueltas: [], corte: 'inicial', tramos: false }; }
  renderVals() {
    const s = this.state;
    const PEN = { marca: '◷', bg: '#FFF4E0', c: '#6B3A00', borde: '2px solid #B45309' };
    const OK = { marca: '✓', bg: '#E7F3EA', c: '#1B5E2F', borde: '2px solid #1B5E2F' };
    const O = [
      { id: 'obraB', nombre: 'Nave Beta', ref: 'O-005', ultima: 'martes 24', pend: true, pendTxt: '5,5 h aún sin confirmar, de 2 personas', desde: 'desde el lunes 2 de noviembre' },
      { id: 'obra3', nombre: 'Piso Azul', ref: 'O-006', ultima: 'martes 24', pend: true, pendTxt: '3,5 h aún sin confirmar', desde: 'desde el miércoles 4 de noviembre' },
      { id: 'obraA', nombre: 'Almacén Alfa', ref: 'O-004', ultima: 'martes 24', pend: true, pendTxt: '30 h aún sin confirmar, de 3 personas', desde: 'desde el jueves 29 de octubre' },
      { id: 'obraE', nombre: 'Escuela Modelo', ref: 'O-002', ultima: 'sábado 21', pend: false, desde: 'desde el lunes 12 de octubre' },
      { id: 'obra1', nombre: 'Almacén Gamma', ref: 'O-001', ultima: 'martes 17', pend: false, desde: 'desde el lunes 5 de octubre' },
      { id: 'obraV', nombre: 'Piso Verde', ref: 'O-003', ultima: 'viernes 13', pend: false, desde: 'desde el martes 20 de octubre' },
      { id: 'obra2', nombre: 'Las Lomas', ref: 'O-007', ultima: 'jueves 12', pend: false, desde: 'desde el lunes 9 de noviembre' } ];
    const ARCH = [
      { id: 'obraC', nombre: 'Centros Modelo', ref: '', ultima: 'viernes 30 de octubre', cuando: 'lunes 2 de noviembre' },
      { id: 'obraP', nombre: 'Parque Ejemplo', ref: '', ultima: 'jueves 22 de octubre', cuando: 'lunes 26 de octubre' },
      { id: 'obraG', nombre: 'Estación Ejemplo', ref: '', ultima: 'viernes 9 de octubre', cuando: 'lunes 12 de octubre' } ];
    const activasBase = O.filter((x) => !s.archivadas.includes(x.id)).concat(ARCH.filter((x) => s.vueltas.includes(x.id)).map((x) => ({ ...x, pend: false, desde: '' })));
    const activas = activasBase.map((x) => { const e = x.pend ? PEN : OK; const sel = s.sel === x.id;
      return { nombre: x.nombre, ref: x.ref, refTxt: x.ref ? '· ' + x.ref : '', ultima: x.ultima, sel, marca: e.marca, bg: e.bg, c: e.c, borde: e.borde,
        outline: sel ? '3px solid #014397' : 'none', elegir: () => this.setState({ sel: x.id, modal: '' }) }; });
    const archivadas = O.filter((x) => s.archivadas.includes(x.id)).map((x) => ({ ...x, cuando: 'lunes 30 de noviembre' })).concat(ARCH.filter((x) => !s.vueltas.includes(x.id))).map((x) => {
      const esActiva = O.some((y) => y.id === x.id);
      return { ...x, archivada: true, vuelta: false, desarchivar: () => this.setState(esActiva ? { archivadas: s.archivadas.filter((i) => i !== x.id) } : { vueltas: s.vueltas.concat(x.id) }) }; });
    const x = activasBase.find((y) => y.id === s.sel) || activasBase[0];
    const o = { ...x, refTxt: x.ref ? '· ' + x.ref : '', hayPend: !!x.pend, pendTxt: x.pendTxt || '', desde: x.desde || '' };
    const trab = ['Raúl', 'Dani', 'Mateo', 'Pablo', 'Hugo'];
    const D = [
      { dia: 'Jueves 29 oct', h: [0, 0, 8, 8, 0], trabajo: 'Replanteo y anclajes' },
      { dia: 'Viernes 30 oct', h: [0, 0, 8, 8, 5], tarde: [4], trabajo: 'Anclajes' },
      { dia: 'Lunes 9 nov', h: [0, 0, 8, 8, 0], trabajo: 'Estructura de la porchada' },
      { dia: 'Martes 10 nov', h: [0, 0, 9, 9, 0], trabajo: 'Estructura de la porchada' },
      { dia: 'Miércoles 11 nov', h: [0, 0, 8.5, 8.5, 0], trabajo: 'Estructura de la porchada' },
      { dia: 'Miércoles 18 nov', h: [9, 0, 9, 9, 0], trabajo: 'Cubierta' },
      { dia: 'Jueves 19 nov', h: [4.5, 0, 0, 0, 4.5], p: [0], trabajo: 'Cubierta y canalón' },
      { dia: 'Viernes 20 nov', h: [7, 7, 0, 0, 0], trabajo: 'Remates' },
      { dia: 'Lunes 23 nov', h: [0, 8, 8, 0, 0], p: [1, 2], trabajo: 'Remates y limpieza' },
      { dia: 'Martes 24 nov', h: [0, 0, 9.5, 9.5, 0], p: [2], trabajo: 'Remates' } ];
    const DIAS_LARGO = ['jueves 29 de octubre', 'viernes 30 de octubre', 'lunes 9 de noviembre', 'martes 10 de noviembre', 'miércoles 11 de noviembre', 'miércoles 18 de noviembre', 'jueves 19 de noviembre', 'viernes 20 de noviembre', 'lunes 23 de noviembre', 'martes 24 de noviembre'];
    const CUTS = { ninguno: [], inicial: [4], unico: [9], nuevo: [4, 9] };
    const META = {
      4: { hasta: 'miércoles 11 de noviembre', desde: 'jueves 12 de noviembre', quien: 'Cerrado por Clara al hacer su factura, el jueves 12 de noviembre, 10:20.' },
      9: { hasta: 'martes 24 de noviembre', desde: 'miércoles 25 de noviembre', quien: 'Cerrado por ti con «Cerrar tramo», ahora.' } };
    const cuts = CUTS[s.corte];
    const last = cuts.length ? cuts[cuts.length - 1] : -1;
    const meta = cuts.length ? META[last] : null;
    const f = (n) => (n ? String(n).replace('.', ',') : '');
    const esTarde = (d, j) => cuts.length > 0 && (d.tarde || []).includes(j) && d.h[j] > 0;
    const celdasDe = (d) => d.h.map((v, j) => { const pe = (d.p || []).includes(j) && v; const ta = esTarde(d, j);
      return { txt: ta ? '' : (v ? (pe ? '◷ ' : '') + f(v) : ''), bg: pe ? '#FFF4E0' : 'transparent', color: pe ? '#6B3A00' : '#1A1D21', peso: pe ? '700' : '400' }; });
    const cuentaTramo = (desde, hasta) => { const conf = [0, 0, 0, 0, 0], pend = [0, 0, 0, 0, 0];
      D.forEach((d, i) => { if (i < desde || i > hasta) return; d.h.forEach((v, j) => { if ((d.p || []).includes(j)) pend[j] += v; else if (!esTarde(d, j)) conf[j] += v; }); });
      return { conf, pend }; };
    const filasTramo = (desde, hasta) => D.map((d, i) => ({ d, i })).filter((x) => x.i >= desde && x.i <= hasta).map(({ d }) => ({ dia: d.dia, trabajo: d.trabajo,
      total: f(d.h.reduce((p, v, j) => p + (esTarde(d, j) ? 0 : v), 0)), celdas: celdasDe(d) }));
    const act = cuentaTramo(last + 1, D.length - 1);
    const conf = act.conf, pend = act.pend;
    const dias = filasTramo(last + 1, D.length - 1);
    const rDias = D.map((d, i) => ({ d, i })).filter((x) => x.i > last).map(({ d }) => { const h = d.h.map((v, j) => (((d.p || []).includes(j) || esTarde(d, j)) ? 0 : v));
      return { dia: d.dia, celdas: h.map(f), total: f(h.reduce((p, q) => p + q, 0)), vacio: !h.some(Boolean) }; }).filter((d) => !d.vacio);
    const anteriores = cuts.map((c, k) => { const desde = k === 0 ? 0 : cuts[k - 1] + 1; const t = cuentaTramo(desde, c);
      return { titulo: 'Tramo ' + (k + 1) + ' · del ' + (k === 0 ? 'jueves 29 de octubre' : META[cuts[k - 1]].desde) + ' al ' + META[c].hasta, quien: META[c].quien,
        dias: filasTramo(desde, c), tot: t.conf.map((v) => f(v) || '0'), gran: f(t.conf.reduce((p, q) => p + q, 0)) + ' h' }; });
    const aparte = [];
    D.forEach((d, i) => d.h.forEach((v, j) => {
      if (esTarde(d, j)) aparte.push({ txt: trab[j] + ' · ' + f(v) + ' h · ' + DIAS_LARGO[i] + ' · llegaron tarde (el lunes 23 de noviembre) y las confirmaste tú el martes 24. Ese día ya estaba facturado.' });
      else if ((d.p || []).includes(j) && v && i <= last) aparte.push({ txt: trab[j] + ' · ' + f(v) + ' h · ' + DIAS_LARGO[i] + ' · aún sin confirmar. Si las confirmas, saldrán aparte: ese día ya estaba facturado.' }); }));
    const pendTxt = (() => { const r = []; D.forEach((d, i) => { if (i <= last) return; (d.p || []).forEach((j) => { r.push(trab[j] + ', ' + f(d.h[j]) + ' h el ' + DIAS_LARGO[i].split(' de ')[0]); }); }); return r.length ? r.join(' · ') : 'Nada: no hay horas por confirmar desde el corte.'; })();
    const sum = (a) => a.reduce((p, q) => p + q, 0);
    const OFI = [0, 2, 3], PEO = [1, 4];
    const nArch = archivadas.filter((a) => a.archivada).length;
    return {
      titulo: s.vista === 'activas' ? 'Horas por obra' : 'Horas por obra · archivadas',
      enActivas: s.vista === 'activas', enArchivadas: s.vista === 'archivadas',
      txtArchivadas: s.vista === 'activas' ? 'Archivadas (' + nArch + ')' : '‹ Volver a las activas',
      verArchivadas: () => this.setState({ vista: s.vista === 'activas' ? 'archivadas' : 'activas', modal: '' }),
      activas, archivadas, o, trab, dias, rDias,
      esObraA: x.id === 'obraA', otra: x.id !== 'obraA',
      totConf: conf.map((v) => f(v) || '0'), totPend: pend.map((v) => f(v)),
      granConf: (f(sum(conf)) || '0') + ' h', granPend: (f(sum(pend)) || '0') + ' h',
      totOfi: (f(sum(OFI.map((i) => conf[i]))) || '0') + ' h', totPeo: (f(sum(PEO.map((i) => conf[i]))) || '0') + ' h',
      mResumen: s.modal === 'resumen', mArchivar: s.modal === 'archivar',
      pasoBotones: s.paso === 'botones', pasoCorreo: s.paso === 'correo', enviado: s.paso === 'enviado',
      abrirResumen: () => this.setState({ modal: 'resumen', paso: 'botones' }),
      abrirArchivar: () => this.setState({ modal: 'archivar' }),
      archivar: () => { const rest = activasBase.filter((y) => y.id !== x.id); this.setState({ modal: '', archivadas: s.archivadas.concat(x.id), sel: rest.length ? rest[0].id : '' }); },
      abrirCorreo: () => this.setState({ paso: 'correo' }), volverBotones: () => this.setState({ paso: 'botones' }),
      enviar: () => this.setState({ paso: 'enviado' }),
      corteRotulo: meta ? 'Facturado hasta el ' + meta.hasta : 'Todavía no hay ningún corte',
      corteQuien: meta ? meta.quien : 'Cuentan todas las horas desde que empezó la obra.',
      leyendaCuenta: (s.vista === 'activas' && meta && x.id === 'obraA') ? 'Desde el ' + meta.desde + ', el día siguiente al corte.' : 'La obra entera, desde que empezó.',
      cuentaDesde: meta ? 'Las horas de abajo cuentan desde el ' + meta.desde + ', de cero. Lo anterior está en «Tramos anteriores».' : 'Las horas de abajo cuentan desde que empezó la obra. «Cerrar tramo» pone el corte; también lo pone la factura que hace Clara.',
      puedeCerrar: s.corte !== 'nuevo' && s.corte !== 'unico', puedeDeshacer: s.corte !== 'ninguno',
      abrirCerrar: () => this.setState({ modal: 'cerrar' }),
      cerrarTramo: () => this.setState({ modal: '', corte: s.corte === 'ninguno' ? 'unico' : 'nuevo' }),
      deshacerCorte: () => this.setState({ corte: s.corte === 'nuevo' ? 'inicial' : 'ninguno' }),
      mCerrar: s.modal === 'cerrar', sinHorasTramo: dias.length === 0,
      hayAparte: aparte.length > 0, aparte, anteriores, tramosAbiertos: s.tramos && anteriores.length > 0,
      verTramos: () => this.setState({ tramos: !s.tramos }),
      txtTramos: anteriores.length === 0 ? 'Tramos anteriores (ninguno)' : (s.tramos ? 'Ocultar los tramos anteriores' : 'Ver los tramos anteriores (' + anteriores.length + ')'),
      rTitulo: meta ? 'Desde el corte (facturado hasta el ' + meta.hasta + ') hasta el martes 24 de noviembre.' : 'Toda la obra: del jueves 29 de octubre al martes 24 de noviembre.',
      rPend: pendTxt,
      cerrar: () => this.setState({ modal: '' }) };
  }
}
window.__DCComponente = Component;
