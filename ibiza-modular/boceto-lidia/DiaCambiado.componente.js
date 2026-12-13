class Component extends DCLogic {
  constructor(props) { super(props); this.state = { quien: 'teodoro', rprop: null, modo: null, lprop: null, prop: null, volver: false }; }
  renderVals() {
    const s = this.state;
    const set = (o) => () => this.setState(o);
    const PROP = (que, hechoSi, hechoNo) => ({ null: { et: '? Propone ' + que + ' algo que ya confirmaste', bg: '#E6EEF8', c: '#014397', antes: 'Confirmado · sigue valiendo mientras no decidas', ahora: 'Lo que propone · aún no cuenta', at: 'none', ht: 'none' },
      aceptada: { et: '✓ Propuesta aceptada', bg: '#E7F3EA', c: '#1B5E2F', antes: 'Antes · ya no cuenta', ahora: 'Ahora · aceptado y confirmado por ti', at: 'line-through', ht: 'none', hecho: hechoSi },
      rechazada: { et: '✕ Propuesta rechazada', bg: '#FDECEA', c: '#9B1C1C', antes: 'Confirmado · sigue valiendo', ahora: 'Lo que propuso · rechazado', at: 'none', ht: 'line-through', hecho: hechoNo } });
    const R = PROP('cambiar', '✓ Aceptada: el martes 24 de Pablo pasa a 8 h.', '✕ Rechazada: se queda en 9,5 h.')[s.rprop];
    const L = PROP('anular', '✓ Aceptada: el lunes 23 de Hugo queda anulado (0 h).', '✕ Rechazada: siguen valiendo las 8 h.')[s.lprop];
    const trabLHecho = !!s.lprop;
    const V = { bg: '#E6EEF8', c: '#014397', borde: '2px solid #014397', marca: '⇄' };
    const H = { bg: '#E7F3EA', c: '#1B5E2F', borde: '2px solid #1B5E2F', marca: '✓' };
    const P = { null: { et: '? Propone cambiar algo que ya confirmaste', bg: '#E6EEF8', c: '#014397', antes: 'Confirmado · sigue valiendo mientras no decidas', ahora: 'Lo que propone · aún no cuenta', at: 'none', ht: 'none' },
      aceptada: { et: '✓ Propuesta aceptada', bg: '#E7F3EA', c: '#1B5E2F', antes: 'Antes · ya no cuenta', ahora: 'Ahora · aceptado y confirmado por ti', at: 'line-through', ht: 'none', hecho: '✓ Aceptada: el viernes 20 de Dani pasa a 8 h.' },
      rechazada: { et: '✕ Propuesta rechazada', bg: '#FDECEA', c: '#9B1C1C', antes: 'Confirmado · sigue valiendo', ahora: 'Lo que propuso · rechazado', at: 'none', ht: 'line-through', hecho: '✕ Rechazada: se queda en 7 h.' } }[s.prop];
    const tabs = [ ['teodoro', 'Pablo · martes 24 · propone', !!s.rprop], ['trabL', 'Hugo · lunes 23 · propone', trabLHecho], ['casimiro', 'Dani · viernes 20 · propone', !!s.prop] ].map(([id, nombre, hecho]) => {
      const sel = s.quien === id;
      return { nombre, sel, ...(hecho ? H : V), bajo: sel ? '-4px' : '0', outline: sel ? '4px solid #014397' : 'none',
        elegir: () => this.setState({ quien: id, modo: null }) };
    });
    return {
      tabs, verVolver: s.volver, ocultarVolver: () => this.setState({ volver: false }),
      verTeodoro: s.quien === 'teodoro', verTrabL: s.quien === 'trabL', verCasimiro: s.quien === 'casimiro',
      pEtiqueta: P.et, pBg: P.bg, pColor: P.c, pAntesEt: P.antes, pAhoraEt: P.ahora, pAntesTachado: P.at, pAhoraTachado: P.ht, pHecho: P.hecho || '',
      pSinDecidir: !s.prop && s.modo !== 'preguntar', pDecidida: !!s.prop,
      aceptar: set({ prop: 'aceptada', modo: null }), rechazar: set({ prop: 'rechazada', modo: null }),
      modoPreguntar: s.modo === 'preguntar', abrirPreguntar: set({ modo: 'preguntar' }),
      rEtiqueta: R.et, rBg: R.bg, rColor: R.c, rAntesEt: R.antes, rAhoraEt: R.ahora, rAntesTachado: R.at, rAhoraTachado: R.ht, rHecho: R.hecho || '',
      rSinDecidir: !s.rprop, rDecidida: !!s.rprop, rAceptar: set({ rprop: 'aceptada', modo: null }), rRechazar: set({ rprop: 'rechazada', modo: null }),
      modoCorregir: s.modo === 'corregir', modoRetirar: s.modo === 'retirar', modoRehacer: s.modo === 'rehacer',
      abrirCorregir: set({ modo: 'corregir' }), abrirRetirar: set({ modo: 'retirar' }), abrirRehacer: set({ modo: 'rehacer' }),
      cerrar: (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ modo: null }); },
      trabLAnulado: !s.lprop,
      trabLHecho,
      trabLEtiqueta: L.et, trabLAhora: 'Anulado: 0 h', trabLQuien: 'Lo propuso Hugo el martes 24 a las 10:05 · ver el mensaje',
      lBg: L.bg, lColor: L.c, lAntesEt: L.antes, lAhoraEt: L.ahora, lAntesTachado: L.at, lAhoraTachado: L.ht, lHecho: L.hecho || '',
      lAceptar: set({ lprop: 'aceptada', modo: null }), lRechazar: set({ lprop: 'rechazada', modo: null }), rehacer: set({ modo: null }) };
  }
}
window.__DCComponente = Component;
