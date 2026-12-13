class Component extends DCLogic {
  constructor(props) { super(props); this.state = { vistos: {}, facturas: {}, quien: '', dia: '', volver: false }; }
  renderVals() {
    const s = this.state;
    const MAT = [
      { id: 'm1', quien: 'Raúl', dia: 'martes 24', cuando: 'martes 24, 12:10', tipo: 'foto con texto', esFoto: true, texto: '[el texto de la foto, tal cual]' },
      { id: 'm2', quien: 'Elías', dia: 'martes 24', cuando: 'martes 24, 17:12', tipo: 'nota de voz', esVoz: true, texto: '[lo que dice la nota, escrito tal cual]' },
      { id: 'm3', quien: 'Álvaro', dia: 'martes 24', cuando: 'martes 24, 13:20', tipo: 'texto', texto: '[el mensaje, tal cual]' },
      { id: 'm0', quien: 'Pablo', dia: 'lunes 23', cuando: 'lunes 23, 16:45', tipo: 'foto', esFoto: true, texto: '[sin texto]', yaVisto: 'Visto por ti el martes a las 9:05', yaFactura: 'Pasada a Facturas por ti el martes 24, 9:10, con origen «Telegram · Pablo». Está en «Por confirmar».' } ];
    const material = MAT.filter((m) => (!s.quien || m.quien === s.quien) && (!s.dia || m.dia === s.dia)).map((m) => {
      const visto = !!m.yaVisto || !!s.vistos[m.id];
      const pasada = !!m.yaFactura || !!s.facturas[m.id];
      return { ...m, esFoto: !!m.esFoto, esVoz: !!m.esVoz, nuevo: !visto, visto,
        puedeFactura: !!m.esFoto && !pasada, pasada, pasadaTxt: m.yaFactura || ('Pasada a Facturas por ti ahora, con origen «Telegram · ' + m.quien + '». Pasa por la misma comprobación de repetidas que las del correo y la carpeta, y queda en «Por confirmar».'),
        pasar: () => this.setState({ facturas: { ...s.facturas, [m.id]: true } }),
        vistoTxt: m.yaVisto || 'Visto por ti ahora',
        eTxt: visto ? '✓ Visto' : '● Nuevo', eBg: visto ? '#E7F3EA' : '#E6EEF8', eColor: visto ? '#1B5E2F' : '#014397',
        borde: visto ? '#C9CED6' : '#014397',
        ver: () => this.setState({ vistos: { ...s.vistos, [m.id]: true } }) };
    });
    const nNuevos = MAT.filter((m) => !m.yaVisto && !s.vistos[m.id]).length;
    const st = (on) => on ? 'background:#014397;color:#FFFFFF;border:2px solid #014397' : 'background:#FFFFFF;color:#014397;border:2px solid #014397';
    const opc = (vals, campo) => [''].concat(vals).map((v) => ({ n: v || 'Todos', on: s[campo] === v, st: st(s[campo] === v), elegir: () => this.setState({ [campo]: v }) }));
    return { material, nNuevos, todoVisto: nNuevos === 0, verVolver: s.volver, ocultarVolver: () => this.setState({ volver: false }),
      fQuien: opc(['Raúl', 'Elías', 'Álvaro', 'Pablo'], 'quien'), fDia: opc(['martes 24', 'lunes 23'], 'dia'),
      hayFiltro: !!(s.quien || s.dia), nVisibles: material.length, nTotal: MAT.length, quitar: () => this.setState({ quien: '', dia: '' }) };
  }
}
window.__DCComponente = Component;
