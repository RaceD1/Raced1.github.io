class Component extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 'obraA', modal: '', paso: 'botones', vista: 'activas', archivadas: [], vueltas: [] }; }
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
      { dia: 'Viernes 30 oct', h: [0, 0, 8, 8, 0], trabajo: 'Anclajes' },
      { dia: 'Lunes 9 nov', h: [0, 0, 8, 8, 0], trabajo: 'Estructura de la porchada' },
      { dia: 'Martes 10 nov', h: [0, 0, 9, 9, 0], trabajo: 'Estructura de la porchada' },
      { dia: 'Miércoles 11 nov', h: [0, 0, 8.5, 8.5, 0], trabajo: 'Estructura de la porchada' },
      { dia: 'Miércoles 18 nov', h: [9, 0, 9, 9, 0], trabajo: 'Cubierta' },
      { dia: 'Jueves 19 nov', h: [4.5, 0, 0, 0, 4.5], p: [0], trabajo: 'Cubierta y canalón' },
      { dia: 'Viernes 20 nov', h: [7, 7, 0, 0, 0], trabajo: 'Remates' },
      { dia: 'Lunes 23 nov', h: [0, 8, 8, 0, 0], p: [1, 2], trabajo: 'Remates y limpieza' },
      { dia: 'Martes 24 nov', h: [0, 0, 9.5, 9.5, 0], p: [2], trabajo: 'Remates' } ];
    const f = (n) => (n ? String(n).replace('.', ',') : '');
    const conf = [0, 0, 0, 0, 0], pend = [0, 0, 0, 0, 0];
    const dias = D.map((d) => {
      const p = d.p || [];
      d.h.forEach((v, i) => { if (p.includes(i)) pend[i] += v; else conf[i] += v; });
      return { dia: d.dia, trabajo: d.trabajo,
        total: f(d.h.reduce((a, b) => a + b, 0)),
        celdas: d.h.map((v, i) => { const pe = p.includes(i) && v;
          return { txt: v ? (pe ? '◷ ' : '') + f(v) : '', bg: pe ? '#FFF4E0' : 'transparent', color: pe ? '#6B3A00' : '#1A1D21', peso: pe ? '700' : '400' }; }) };
    });
    const rDias = D.map((d) => { const p = d.p || []; const h = d.h.map((v, i) => (p.includes(i) ? 0 : v));
      return { dia: d.dia, celdas: h.map(f), total: f(h.reduce((a, b) => a + b, 0)), vacio: !h.some(Boolean) }; }).filter((d) => !d.vacio);
    const sum = (a) => a.reduce((p, q) => p + q, 0);
    const nArch = archivadas.filter((a) => a.archivada).length;
    const OFI = [0, 2, 3], PEO = [1, 4];
    return {
      titulo: s.vista === 'activas' ? 'Horas por obra' : 'Horas por obra · archivadas',
      enActivas: s.vista === 'activas', enArchivadas: s.vista === 'archivadas',
      txtArchivadas: s.vista === 'activas' ? 'Archivadas (' + nArch + ')' : '‹ Volver a las activas',
      verArchivadas: () => this.setState({ vista: s.vista === 'activas' ? 'archivadas' : 'activas', modal: '' }),
      activas, archivadas, o, trab, dias, rDias,
      esObraA: x.id === 'obraA', otra: x.id !== 'obraA',
      totConf: conf.map((v) => f(v) || '0'), totPend: pend.map((v) => f(v)),
      granConf: f(sum(conf)) + ' h', granPend: f(sum(pend)) + ' h',
      totOfi: f(sum(OFI.map((i) => conf[i]))) + ' h', totPeo: f(sum(PEO.map((i) => conf[i]))) + ' h',
      mResumen: s.modal === 'resumen', mArchivar: s.modal === 'archivar',
      pasoBotones: s.paso === 'botones', pasoCorreo: s.paso === 'correo', enviado: s.paso === 'enviado',
      abrirResumen: () => this.setState({ modal: 'resumen', paso: 'botones' }),
      abrirArchivar: () => this.setState({ modal: 'archivar' }),
      archivar: () => { const rest = activasBase.filter((y) => y.id !== x.id); this.setState({ modal: '', archivadas: s.archivadas.concat(x.id), sel: rest.length ? rest[0].id : '' }); },
      abrirCorreo: () => this.setState({ paso: 'correo' }), volverBotones: () => this.setState({ paso: 'botones' }),
      enviar: () => this.setState({ paso: 'enviado' }),
      cerrar: () => this.setState({ modal: '' }) };
  }
}
window.__DCComponente = Component;
