class Component extends DCLogic {
  constructor(props) { super(props); this.state = { tipo: '', pedidas: {}, recup: {}, huecos: false }; }
  renderVals() {
    const s = this.state;
    const N = [
      { id: 'n1', tipo: 'Pedido', que: 'Pedido de una tienda (no trae la factura)', origen: 'Correo · buzón de Ibiza Modular · pedidos@tienda-ejemplo.example', cuando: 'lunes 23, 9:41', nota: 'Dice «pedido» y «gracias por tu compra»; no trae factura.' },
      { id: 'n2', tipo: 'Albarán', que: 'Albarán de entrega', origen: 'Carpeta de entrada · albaran-0457.pdf', cuando: 'lunes 23, 17:10', nota: 'Lleva artículos y cantidades, sin importes de factura.' },
      { id: 'n3', tipo: 'Presupuesto', que: 'Presupuesto de un proveedor', origen: 'Correo · buzón de Empresa del grupo · presupuestos@proveedor-ejemplo.example', cuando: 'jueves 19, 12:20', nota: 'Pone «presupuesto» y una validez de 30 días.' },
      { id: 'n4', tipo: 'Publicidad', que: 'Boletín de ofertas', origen: 'Correo · buzón de Ibiza Modular · novedades@boletin-ejemplo.example', cuando: 'martes 24, 6:30', nota: 'Ofertas y enlaces, sin datos de factura.' },
      { id: 'n5', tipo: 'Proforma', que: 'Factura proforma', origen: 'Carpeta de entrada · proforma-12.pdf', cuando: 'martes 24, 10:05', nota: 'Pone «proforma»: no vale como factura.' },
      { id: 'n6', tipo: 'Otro', que: 'Una reserva de viaje', origen: 'Correo · buzón de Gonzalo · reservas@viaje-ejemplo.example', cuando: 'lunes 23, 21:15', nota: 'Una reserva con importe, pero no es una factura.' }
    ];
    const D = [ { id: 'd1', prov: 'Papelería Muestra', num: 'PA-45', total: '38,50 €', empTxt: 'Ibiza Modular', empBg: '#E6EEF8', empC: '#014397', quien: 'ti', cuando: 'lunes 23, 9:35', motivo: 'Es un presupuesto', origen: 'Correo · buzón de Ibiza Modular · 15 de noviembre' } ];
    const chip = (on) => (on ? 'background:#014397;color:#FFFFFF;border:2px solid #014397' : 'background:#FFFFFF;color:#014397;border:2px solid #014397');
    const TIPOS = ['Pedido', 'Albarán', 'Presupuesto', 'Proforma', 'Publicidad', 'Otro'];
    const lista = N.filter((n) => !s.tipo || n.tipo === s.tipo).map((n) => { const p = !!s.pedidas[n.id]; return { ...n, pedida: p, boton: !p, btnTxt: 'Es una factura: recuperar', borde: p ? '#014397' : '#C9CED6', fondo: p ? '#F5F8FC' : '#FFFFFF', recuperar: () => this.setState({ pedidas: { ...s.pedidas, [n.id]: true } }) }; });
    const nPed = Object.keys(s.pedidas).length;
    return {
      huecos: s.huecos, verHuecos: () => this.setState({ huecos: !s.huecos }), txtHuecos: s.huecos ? 'Ocultar los huecos por decidir' : 'Ver los huecos por decidir',
      nTotal: 6, lista, vacio: lista.length === 0,
      fTipo: [''].concat(TIPOS).map((k) => ({ n: k || 'Todos', on: s.tipo === k, st: chip(s.tipo === k), elegir: () => this.setState({ tipo: k }) })),
      hayMsg: nPed > 0, msg: nPed + (nPed === 1 ? ' documento pedido de nuevo.' : ' documentos pedidos de nuevo.'),
      descartadas: D.map((d) => ({ ...d, recuperada: !!s.recup[d.id], hayBtn: !s.recup[d.id], recuperar: () => this.setState({ recup: { ...s.recup, [d.id]: true } }) }))
    };
  }
}
window.__DCComponente = Component;
