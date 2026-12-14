class Component extends DCLogic {
  constructor(props) { super(props); this.state = { emp: '', est: {}, corr: {}, car: {}, jcon: {}, motiv: {}, modal: '', mid: '', moto: '', cCampo: 'prov', cVal: '', jt: '', copiado: '', huecos: false }; }
  renderVals() {
    const s = this.state;
    const EMP = { im: { n: 'Ibiza Modular', bg: '#E6EEF8', c: '#014397', anual: 'IBIZA MODULAR 2026' }, pi: { n: 'Empresa del grupo', bg: '#F1E9F8', c: '#5B2A86', anual: 'EMPRESA DEL GRUPO 2026' }, fa: { n: 'Gonzalo (autónomo)', bg: '#E3F4F4', c: '#0B5F5F', anual: 'GONZALO 2026' }, ns: { n: 'Empresa por confirmar', bg: '#FDECEC', c: '#9B1C1C', anual: '' } };
    const CAMP = [ ['prov', 'Proveedor'], ['nif', 'NIF'], ['num', 'Número'], ['fecha', 'Fecha'], ['venc', 'Vencimiento'], ['base', 'Base'], ['iva', 'IVA'], ['total', 'Total'], ['emp', 'Empresa'], ['tipo', 'Tipo'] ];
    const F = [
      { id: 'p1', prov: 'Tornillería Ejemplo, S.L.', nif: 'B00000001', num: 'A-2026-0412', fecha: '20/11/2026', venc: '20/12/2026', base: '100,00 €', iva: '21,00 €', total: '121,00 €', emp: 'im', tipo: 'Nacional', doc: 'PDF · 1 página', orig: ['Correo · buzón de Ibiza Modular · lunes 23, 10:12', 'Carpeta de entrada · martes 24, 8:40 (la misma factura; juntadas por el sistema)'], dosOrig: true, dudas: [], carp: { prov: 'Tornillería Ejemplo', existe: true, otras: ['Tornillos y Más'] } },
      { id: 'p2', prov: 'Maderas Demo, S.L.', nif: 'B00000002', num: '3381', fecha: '18/11/2026', venc: '18/12/2026', base: '250,00 €', iva: '52,50 €', total: '302,50 €', emp: 'pi', tipo: 'Nacional', doc: 'PDF · 1 página', orig: ['Carpeta de entrada · lunes 23, 17:05 (dejada a mano)'], dudas: [], carp: { prov: 'Maderas Demo', existe: false, otras: ['Maderas del Norte'] } },
      { id: 'p3', prov: 'Pinturas Muestra, S.L.', nif: 'B00000003', num: 'PM-118', fecha: '19/11/2026', venc: '19/12/2026', base: '80,00 €', iva: '16,80 €', total: '96,80 €', emp: 'ns', tipo: 'Nacional', doc: 'PDF · 1 página', orig: ['Correo · buzón de Empresa del grupo · martes 24, 7:55'], dudas: [ { k: 'emp', t: 'Empresa por confirmar', bloquea: true, why: 'El documento no nombra a quién va dirigido. El buzón no decide: tienes que elegir tú la empresa.', campos: ['emp'] } ], carp: { prov: 'Pinturas Muestra', existe: false, otras: [] } },
      { id: 'p4', prov: 'Tornillería Ejemplo, S.L.', nif: 'B00000001', num: 'A-2026-0412', fecha: '20/11/2026', venc: '20/12/2026', base: '110,00 €', iva: '23,10 €', total: '133,10 €', emp: 'im', tipo: 'Nacional', doc: 'PDF · 1 página', orig: ['Correo · buzón de Ibiza Modular · martes 24, 12:30'], dudas: [ { k: 'rep', t: 'Mismo número, distinto importe', why: 'Ya hay una factura de este proveedor con el número A-2026-0412 por 121,00 €. Esta dice 133,10 €. Mira cuál es la buena: júntalas si son la misma, o descarta una.', campos: ['num', 'total'] } ], carp: { prov: 'Tornillería Ejemplo', existe: true, otras: ['Tornillos y Más'] } },
      { id: 'p6', prov: 'Amazon (ejemplo)', nif: 'LU00000000', num: 'INV-EX-0001', fecha: '22/11/2026', venc: '—', base: '40,00 €', iva: '8,40 €', total: '48,40 €', emp: 'im', tipo: 'Dudoso', doc: 'PDF · 1 página', orig: ['Carpeta de entrada · martes 24, 17:30 (lote de Amazon que dejaste en bloque)'], amazon: true, dudas: [ { k: 'amz', t: 'Sin grupo de Amazon', bloquea: true, why: 'El emisor es de la Unión Europea y la factura lleva IVA: no se puede decir si va con las INTRA COM o con las sueltas. Elige el grupo.', campos: ['tipo'] } ], carp: null },
      { id: 'p5', prov: 'Ferretería Muestr?', nif: '?', num: '?', fecha: '21/11/2026', venc: '?', base: '?', iva: '?', total: '4?,50 €', emp: 'fa', tipo: 'Nacional', doc: 'Foto · 1 página', orig: ['Telegram · Pablo · foto del lunes 23, 16:45 (la pasaste tú a Facturas el martes 24, 9:10)'], dudas: [ { k: 'ileg', t: 'Ilegible', why: 'La foto está torcida: el proveedor, el número y el total no se leen con seguridad. Puedes volver a leerla o corregir los campos a mano.', campos: ['prov', 'nif', 'num', 'base', 'iva', 'total'] } ], carp: null }
    ];
    const AMZ = [ { id: 'a1', t: 'AMAZON · sueltas (España)', ruta: 'AMAZON' }, { id: 'a2', t: 'AMAZON · INTRA COM (Unión Europea)', ruta: 'AMAZON › INTRA COM' }, { id: 'a3', t: 'AMAZON · EXTRA COM (fuera de la Unión Europea)', ruta: 'AMAZON › EXTRA COM' } ];
    const OPEMP = ['Ibiza Modular', 'Empresa del grupo', 'Gonzalo (autónomo)'];
    const empDe = (n) => Object.keys(EMP).find((k) => EMP[k].n === n) || 'ns';
    const esta = (id) => s.est[id] || '';
    const build = (f) => {
      const co = (k) => s.corr[f.id + ':' + k];
      const val = (k) => (co(k) ? co(k).nuevo : (k === 'emp' ? EMP[f.emp].n : f[k]));
      const ek = co('emp') ? empDe(co('emp').nuevo) : f.emp;
      const grp = AMZ.find((g) => g.id === s.car[f.id]);
      const resuelta = (d) => (d.k === 'emp' && !!co('emp')) || (d.k === 'amz' && !!grp);
      const avisos = f.dudas.filter((d) => !resuelta(d));
      const bloq = avisos.find((d) => d.bloquea);
      let carpTxt, carpBtn = true, carpBtnTxt = 'Elegir otra carpeta', carpOpc = [], carpTitulo = 'Elegir la carpeta del proveedor', carpAyuda = 'Puedes usar una carpeta que ya existe. La que elijas se recuerda para las siguientes facturas de este proveedor.';
      if (f.amazon) {
        carpTitulo = 'Elegir el grupo de Amazon'; carpAyuda = 'Las de Amazon van en tres grupos, como los tienes tú.';
        carpTxt = grp ? EMP[ek].anual + ' › ' + grp.ruta : 'sin grupo: elige uno antes de confirmar'; carpBtnTxt = grp ? 'Cambiar de grupo' : 'Elegir el grupo';
        carpOpc = AMZ.map((g) => ({ id: g.id, t: g.t }));
      } else if (ek === 'ns') { carpTxt = 'primero hace falta saber la empresa'; carpBtn = false;
      } else if (!f.carp) { carpTxt = 'sin proveedor leído con seguridad: corrige el nombre y se propondrá la carpeta'; carpBtn = false;
      } else {
        const ch = s.car[f.id];
        const nom = ch && ch !== 'prop' ? ch : f.carp.prov;
        const existe = ch && ch !== 'prop' ? true : f.carp.existe;
        carpTxt = EMP[ek].anual + ' › ' + nom + (existe ? ' (ya existe)' : ' (se creará)');
        carpOpc = [ { id: 'prop', t: f.carp.prov + (f.carp.existe ? ' (ya existe)' : ' (se creará con este nombre)') } ].concat(f.carp.otras.map((o) => ({ id: o, t: o + ' (ya existe)' })));
      }
      const e = esta(f.id);
      const campos = CAMP.map(([k, et]) => {
        const c = co(k); const du = f.dudas.find((d) => d.campos.includes(k) && !resuelta(d));
        const clave = 'c:' + f.id + ':' + k;
        return { et, v: val(k), marca: c ? '✎' : (du ? '⚠' : '✓'), borde: du ? '#9B1C1C' : '#C9CED6', bg: du ? '#FFF5F5' : '#FFFFFF', nota: c ? 'corregido por ti hoy, miércoles 25; antes: ' + c.antes : (du ? 'dudoso' : ''), btn: s.copiado === clave ? '✓ Copiado' : 'Copiar', copiar: () => this.setState({ copiado: clave }) };
      });
      const resTxt = { conf: '✓ Confirmada por ti ahora. Ya está en «Confirmadas». El documento va a: ' + carpTxt + '.', desc: 'Descartada por ti: ' + (s.motiv[f.id] || '') + '. Está en «No son facturas», entre las que descartaste.', jun: 'Juntada con «' + (s.jcon[f.id] || '') + '». Queda una sola factura con los dos orígenes.', sep: 'Separadas: ahora son dos facturas, cada una con su origen y sus campos.', rel: 'Pedido de nuevo: el sistema vuelve a traer el original y lo lee otra vez. El resultado sale aquí.' }[e] || '';
      const quita = () => { const x = { ...s.est }; delete x[f.id]; this.setState({ est: x }); };
      const abre = (m) => () => this.setState({ modal: m, mid: f.id, moto: '', cVal: '', jt: '', cCampo: 'prov' });
      return { id: f.id, prov: f.prov, num: f.num, doc: f.doc, empTxt: EMP[ek].n, empBg: EMP[ek].bg, empC: EMP[ek].c,
        avisos, hayAvisos: avisos.length > 0, sinAvisos: avisos.length === 0 && e === '',
        borde: e === 'conf' ? '#1B5E2F' : (avisos.length ? '#9B1C1C' : '#B45309'), fondo: e === 'conf' ? '#F7FBF8' : (avisos.length ? '#FFFFFF' : '#FFF9EE'),
        resuelta: e !== '', abierta: e === '' || e === 'sep' || e === 'rel', resTxt, resBorde: e === 'conf' ? '#1B5E2F' : '#014397', resBtnOn: e !== '' && e !== 'conf' && e !== 'rel', resBtn: e === 'desc' ? 'Recuperar' : 'Deshacer', resAct: quita,
        campos, origenes: f.orig.map((t) => ({ t })), dosOrig: !!f.dosOrig && e !== 'sep', esAmazon: !!f.amazon,
        carpTxt, carpBtn, carpBtnTxt, carpOpc, carpTitulo, carpAyuda, abrirCarp: abre('carpeta'), hayCorr: campos.some((c) => c.marca === '✎'),
        hayFalta: !!bloq, falta: bloq ? (bloq.k === 'emp' ? 'Antes de confirmar: elige la empresa (Corregir un campo › Empresa).' : 'Antes de confirmar: elige el grupo de Amazon.') : '',
        stConf: bloq ? 'opacity:.45;cursor:not-allowed' : '', confirmar: bloq ? () => {} : abre('confirmar'),
        corregir: abre('corregir'), juntar: abre('juntar'), separar: abre('separar'), releer: abre('releer'), descartar: abre('descartar'), abrirOrig: abre('original'),
        copiarTodo: () => this.setState({ copiado: 't:' + f.id }), btnTodo: s.copiado === 't:' + f.id ? '✓ Copiado todo' : 'Copiar todos los datos',
        emp: ek, _f: f, val };
    };
    const todas = F.map(build);
    const cards = todas.filter((c) => !s.emp || c.emp === s.emp);
    const mm = todas.find((c) => c.id === s.mid) || todas[0];
    const nPor = todas.filter((c) => !['conf', 'desc', 'jun'].includes(esta(c.id))).length;
    const nConf = todas.filter((c) => esta(c.id) === 'conf').length;
    const cuenta = (k) => todas.filter((c) => c.emp === k).length;
    const chip = (on) => (on ? 'background:#014397;color:#FFFFFF;border:2px solid #014397' : 'background:#FFFFFF;color:#014397;border:2px solid #014397');
    const fEmp = [ ['', 'Todas', todas.length], ['im', 'Ibiza Modular', cuenta('im')], ['pi', 'Empresa del grupo', cuenta('pi')], ['fa', 'Gonzalo (autónomo)', cuenta('fa')], ['ns', 'Empresa por confirmar', cuenta('ns')] ].map(([k, n, c]) => ({ n, cuenta: '(' + c + ')', on: s.emp === k, st: chip(s.emp === k), elegir: () => this.setState({ emp: k }) }));
    const setEst = (v, extra) => { const x = { ...s.est, [s.mid]: v }; this.setState({ est: x, modal: '', ...(extra || {}) }); };
    const opc = (lista, sel, fn) => lista.map((o) => { const on = sel === o.id; return { ...o, marca: on ? '●' : '○', bg: on ? '#E6EEF8' : '#FFFFFF', st: chip(on), elegir: () => fn(o.id) }; });
    const MOT_D = [ { id: 'Es un pedido', t: 'Es un pedido' }, { id: 'Es un albarán', t: 'Es un albarán' }, { id: 'Es un presupuesto o una proforma', t: 'Es un presupuesto o una proforma' }, { id: 'Es publicidad', t: 'Es publicidad' }, { id: 'Otro motivo', t: 'Otro motivo' } ];
    const esOpc = s.cCampo === 'emp' || s.cCampo === 'tipo';
    const opcVals = s.cCampo === 'emp' ? OPEMP : ['Nacional', 'Intracomunitaria', 'Extracomunitaria'];
    const otras = todas.filter((c) => c.id !== s.mid);
    const jOpc = opc(otras.map((c) => ({ id: c.id, t: c.prov + ' · nº ' + c.num + ' · ' + c._f.total })), s.jt, (v) => this.setState({ jt: v }));
    const nombreDe = (id) => { const c = todas.find((x) => x.id === id); return c ? c.prov + ' · nº ' + c.num : ''; };
    return {
      cards, mm, nPor, nConfTab: 12 + nConf, fEmp, vacio: cards.length === 0, huecos: s.huecos,
      verHuecos: () => this.setState({ huecos: !s.huecos }), txtHuecos: s.huecos ? 'Ocultar los huecos por decidir' : 'Ver los huecos por decidir',
      mConfirmar: s.modal === 'confirmar', mCorregir: s.modal === 'corregir', mJuntar: s.modal === 'juntar', mSeparar: s.modal === 'separar', mDescartar: s.modal === 'descartar', mReleer: s.modal === 'releer', mCarpeta: s.modal === 'carpeta', mOriginal: s.modal === 'original',
      cerrar: () => this.setState({ modal: '' }),
      hacerConfirmar: () => setEst('conf'),
      hacerSeparar: () => setEst('sep'), hacerReleer: () => setEst('rel'),
      motDesc: opc(MOT_D, s.moto, (v) => this.setState({ moto: v })), stDesc: s.moto ? '' : 'opacity:.45;cursor:not-allowed',
      hacerDescartar: () => { if (s.moto) setEst('desc', { motiv: { ...s.motiv, [s.mid]: s.moto } }); },
      juntarOpc: jOpc, stJuntar: s.jt ? '' : 'opacity:.45;cursor:not-allowed',
      hacerJuntar: () => { if (s.jt) setEst('jun', { jcon: { ...s.jcon, [s.mid]: nombreDe(s.jt) } }); },
      carpOpc: opc(mm.carpOpc, s.car[s.mid] || (mm._f.amazon ? '' : 'prop'), (v) => this.setState({ car: { ...s.car, [s.mid]: v }, modal: '' })),
      campTabs: CAMP.map(([k, et]) => ({ et, st: chip(s.cCampo === k), elegir: () => this.setState({ cCampo: k, cVal: '' }) })),
      valAntes: mm.val(s.cCampo), cTexto: !esOpc, cOpciones: esOpc, cVal: s.cVal, setCVal: (e) => this.setState({ cVal: e.target.value }),
      cOpc: opc(opcVals.map((v) => ({ id: v, t: v })), s.cVal, (v) => this.setState({ cVal: v })),
      stGuardar: s.cVal ? '' : 'opacity:.45;cursor:not-allowed',
      guardarCorr: () => { if (s.cVal) this.setState({ corr: { ...s.corr, [s.mid + ':' + s.cCampo]: { nuevo: s.cVal, antes: mm.val(s.cCampo) } }, modal: '' }); }
    };
  }
}
window.__DCComponente = Component;
