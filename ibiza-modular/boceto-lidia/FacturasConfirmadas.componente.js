class Component extends DCLogic {
  constructor(props) { super(props); this.state = { vista: 'prov', graf: 'prov', emp: '', pf: '', q: '', pago: {}, tocado: {}, sel: '', huecos: false }; }
  renderVals() {
    const s = this.state;
    const EMP = { im: { n: 'Ibiza Modular', bg: '#E6EEF8', c: '#014397', anual: 'IBIZA MODULAR 2026' }, pi: { n: 'Empresa del grupo', bg: '#F1E9F8', c: '#5B2A86', anual: 'EMPRESA DEL GRUPO 2026' }, fa: { n: 'Gonzalo (autónomo)', bg: '#E3F4F4', c: '#0B5F5F', anual: 'GONZALO 2026' } };
    const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const C = [
      { id: 'c1', prov: 'Suministros Alfa, S.L.', num: 'SA-2026-221', f: '2026-11-03', v: '2026-12-03', t: 605, emp: 'im', tipo: 'Nacional', p: 'por', base: 500, iva: 105, orig: 'Correo · buzón de Ibiza Modular · 4 de noviembre, 9:10', conf: '4 de noviembre, 9:40' },
      { id: 'c2', prov: 'Suministros Alfa, S.L.', num: 'SA-2026-244', f: '2026-11-17', v: '2026-12-17', t: 363, emp: 'im', tipo: 'Nacional', p: 'pagada', base: 300, iva: 63, orig: 'Correo · buzón de Ibiza Modular · 18 de noviembre, 8:02', conf: '18 de noviembre, 8:50' },
      { id: 'c3', prov: 'Tornillería Ejemplo, S.L.', num: 'A-2026-0388', f: '2026-11-06', v: '2026-12-06', t: 108.9, emp: 'im', tipo: 'Nacional', p: 'pagada', base: 90, iva: 18.9, orig: 'Correo · buzón de Ibiza Modular · 9 de noviembre, 10:30', conf: '9 de noviembre, 11:00' },
      { id: 'c4', prov: 'Maderas Demo, S.L.', num: '3342', f: '2026-11-05', v: '2026-12-05', t: 484, emp: 'pi', tipo: 'Nacional', p: 'por', base: 400, iva: 84, orig: 'Carpeta de entrada · 9 de noviembre, 12:15', conf: '9 de noviembre, 12:40' },
      { id: 'c5', prov: 'Luz Demo, S.A.', num: 'LD-1047', f: '2026-10-28', v: '2026-11-27', t: 181.5, emp: 'pi', tipo: 'Nacional', p: 'por', base: 150, iva: 31.5, orig: 'Correo · buzón de Empresa del grupo · 29 de octubre, 7:45', conf: '29 de octubre, 9:00' },
      { id: 'c6', prov: 'Ferretería Ejemplo', num: '5521', f: '2026-10-12', v: '', t: 72.6, emp: 'fa', tipo: 'Nacional', p: 'pagada', base: 60, iva: 12.6, orig: 'Carpeta de entrada · 14 de octubre, 16:20 (tique en papel, escaneado)', conf: '15 de octubre, 8:45' },
      { id: 'c7', prov: 'Gestoría Muestra', num: 'G-0099', f: '2026-11-02', v: '2026-11-12', t: 145.2, emp: 'fa', tipo: 'Nacional', p: 'pagada', base: 120, iva: 25.2, orig: 'Correo · buzón de Gonzalo · 3 de noviembre, 11:05', conf: '4 de noviembre, 9:00' },
      { id: 'c8', prov: 'Amazon (ejemplo)', num: 'ES-1001', f: '2026-11-09', v: '', t: 30.25, emp: 'im', tipo: 'Nacional', p: 'pagada', base: 25, iva: 5.25, grupo: 'Amazon · sueltas (España)', orig: 'Carpeta de entrada · lote de Amazon · 16 de noviembre, 8:40', conf: '16 de noviembre, 9:15' },
      { id: 'c9', prov: 'Amazon (ejemplo)', num: 'IC-2002', f: '2026-11-11', v: '', t: 70, emp: 'im', tipo: 'Intracomunitaria', p: 'pagada', base: 70, iva: 0, grupo: 'Amazon · INTRA COM', orig: 'Carpeta de entrada · lote de Amazon · 16 de noviembre, 8:40', conf: '16 de noviembre, 9:15' },
      { id: 'c10', prov: 'Amazon (ejemplo)', num: 'EC-3003', f: '2026-11-14', v: '', t: 45, emp: 'im', tipo: 'Extracomunitaria', p: 'por', base: 45, iva: 0, grupo: 'Amazon · EXTRA COM', orig: 'Carpeta de entrada · lote de Amazon · 16 de noviembre, 8:40', conf: '16 de noviembre, 9:15' },
      { id: 'c11', prov: 'Cementos Muestra, S.L.', num: 'CM-77', f: '2026-10-30', v: '2026-11-29', t: 847, emp: 'im', tipo: 'Nacional', p: 'por', base: 700, iva: 147, orig: 'Correo · buzón de Ibiza Modular · 2 de noviembre, 9:20', conf: '2 de noviembre, 9:50' },
      { id: 'c12', prov: 'Pinturas Muestra, S.L.', num: 'PM-101', f: '2026-10-08', v: '', t: 242, emp: 'pi', tipo: 'Nacional', p: 'pagada', base: 200, iva: 42, orig: 'Carpeta de entrada · 12 de octubre, 12:00', conf: '12 de octubre, 12:30' }
    ];
    const eu = (n) => n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
    const fe = (d) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '—');
    const pg = (c) => s.pago[c.id] || c.p;
    const chip = (on) => (on ? 'background:#014397;color:#FFFFFF;border:2px solid #014397' : 'background:#FFFFFF;color:#014397;border:2px solid #014397');
    const q = (s.q || '').toLowerCase().trim();
    const vis = C.filter((c) => (!s.emp || c.emp === s.emp) && (!s.pf || pg(c) === s.pf) && (!q || (c.prov + ' ' + c.num + ' ' + EMP[c.emp].n + ' ' + eu(c.t) + ' ' + (c.grupo || '')).toLowerCase().includes(q)));
    const alternar = (c) => () => { const nuevo = pg(c) === 'pagada' ? 'por' : 'pagada'; this.setState({ pago: { ...s.pago, [c.id]: nuevo }, tocado: { ...s.tocado, [c.id]: true } }); };
    const fila = (c) => { const p = pg(c) === 'pagada'; return { prov: c.prov, num: c.num, fecha: fe(c.f), vence: fe(c.v), total: eu(c.t), empTxt: EMP[c.emp].n, empBg: EMP[c.emp].bg, empC: EMP[c.emp].c, tipo: c.grupo || c.tipo,
      pagoTxt: p ? '● Pagada' : '◷ Por pagar', pBg: p ? '#E7F3EA' : '#FFF4E0', pC: p ? '#1B5E2F' : '#6B3A00', pagoAct: alternar(c), pagoAria: 'Cambiar el estado de pago de ' + c.prov + ' ' + c.num, ver: () => this.setState({ sel: c.id }) }; };
    const suma = (l) => l.reduce((a, c) => a + c.t, 0);
    let grupos = [];
    if (s.vista === 'prov') {
      ['im', 'pi', 'fa'].forEach((ek) => {
        const claves = [];
        vis.filter((c) => c.emp === ek).forEach((c) => { const k = c.grupo || c.prov; if (!claves.includes(k)) claves.push(k); });
        claves.forEach((k) => { const l = vis.filter((c) => c.emp === ek && (c.grupo || c.prov) === k); grupos.push({ titulo: EMP[ek].n + ' › ' + k, sub: l.length + (l.length === 1 ? ' factura' : ' facturas'), total: eu(suma(l)), filas: l.map(fila) }); });
      });
    } else {
      const meses = []; vis.forEach((c) => { const k = c.f.slice(0, 7); if (!meses.includes(k)) meses.push(k); });
      meses.sort().reverse().forEach((k) => { const l = vis.filter((c) => c.f.slice(0, 7) === k).sort((a, b) => (a.f < b.f ? 1 : -1)); const nm = MES[parseInt(k.slice(5), 10) - 1]; grupos.push({ titulo: nm.charAt(0).toUpperCase() + nm.slice(1) + ' ' + k.slice(0, 4), sub: l.length + ' facturas, por la fecha de la factura', total: eu(suma(l)), filas: l.map(fila) }); });
    }
    let barras = [];
    if (s.vista === 'graf') {
      const claves = []; const kf = (c) => (s.graf === 'prov' ? c.prov : MES[parseInt(c.f.slice(5, 7), 10) - 1] + ' ' + c.f.slice(0, 4));
      vis.forEach((c) => { const k = kf(c); if (!claves.includes(k)) claves.push(k); });
      const datos = claves.map((k) => { const l = vis.filter((c) => kf(c) === k); return { n: k.charAt(0).toUpperCase() + k.slice(1), pag: suma(l.filter((c) => pg(c) === 'pagada')), por: suma(l.filter((c) => pg(c) !== 'pagada')) }; }).sort((a, b) => (b.pag + b.por) - (a.pag + a.por));
      const mx = Math.max(1, ...datos.map((d) => d.pag + d.por));
      barras = datos.map((d) => ({ n: d.n, total: eu(d.pag + d.por), wPag: Math.round(d.pag / mx * 100), wPor: Math.round(d.por / mx * 100) }));
    }
    const sel = C.find((c) => c.id === s.sel) || C[0]; const fs = fila(sel); const ps = pg(sel) === 'pagada';
    const por = vis.filter((c) => pg(c) !== 'pagada'); const pag = vis.filter((c) => pg(c) === 'pagada');
    const hayFiltro = !!(s.emp || s.pf || q);
    const mk = (lista, campo, k0) => lista.map(([k, n]) => ({ n, on: s[campo] === k, st: chip(s[campo] === k), elegir: () => this.setState({ [campo]: k }) }));
    return {
      huecos: s.huecos, verHuecos: () => this.setState({ huecos: !s.huecos }), txtHuecos: s.huecos ? 'Ocultar los huecos por decidir' : 'Ver los huecos por decidir',
      totPor: eu(suma(por)), nPor: por.length, totPag: eu(suma(pag)), nPag: pag.length, nVence: String(por.filter((c) => c.v && c.v <= '2026-11-30').length),
      q: s.q, setQ: (e) => this.setState({ q: e.target.value }), hayFiltro, nVis: vis.length, quitar: () => this.setState({ emp: '', pf: '', q: '' }),
      fVista: mk([['prov', 'Por proveedor'], ['mes', 'Por mes'], ['graf', 'Con gráfico']], 'vista'),
      fEmp: mk([['', 'Todas'], ['im', 'Ibiza Modular'], ['pi', 'Empresa del grupo'], ['fa', 'Gonzalo (autónomo)']], 'emp'),
      fPago: mk([['', 'Todas'], ['por', '◷ Por pagar'], ['pagada', '● Pagadas']], 'pf'),
      fGraf: mk([['prov', 'Proveedor'], ['mes', 'Mes']], 'graf'),
      enLista: s.vista !== 'graf' && vis.length > 0, enGraf: s.vista === 'graf' && vis.length > 0, vacio: vis.length === 0, grupos, barras,
      mDet: s.sel !== '', cerrar: () => this.setState({ sel: '' }),
      d: { prov: sel.prov, num: sel.num, empTxt: EMP[sel.emp].n, empBg: EMP[sel.emp].bg, empC: EMP[sel.emp].c, fecha: fe(sel.f), vence: fe(sel.v), base: eu(sel.base), iva: eu(sel.iva), total: eu(sel.t), tipo: sel.grupo || sel.tipo, orig: sel.orig, conf: sel.conf, carpeta: EMP[sel.emp].anual + ' › ' + (sel.grupo ? 'AMAZON' : sel.prov),
        pagoTxt: ps ? '● Pagada · pasar a por pagar' : '◷ Por pagar · marcar como pagada', pBg: ps ? '#E7F3EA' : '#FFF4E0', pC: ps ? '#1B5E2F' : '#6B3A00', pagoAct: alternar(sel), pagoNota: s.tocado[sel.id] ? 'Cambiado por ti ahora; queda con tu nombre y la hora.' : '' }
    };
  }
}
window.__DCComponente = Component;
