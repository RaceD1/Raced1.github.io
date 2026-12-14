class Component extends DCLogic {
  constructor(props) { super(props); this.state = { l: {}, form: null, preg: null, sin: null, preguntadas: {}, obraSug: '' }; }
  renderVals() {
    const s = this.state;
    const LIN = [
      { id: 'c1', quien: 'Dani', dia: 'lunes 23', sabe: 'Almacén Alfa, 8 h, con Mateo', falta: 'El horario: a qué hora empezó y terminó', orig: 'nota de voz del lunes, 17:40', entrada: '', salida: '', obra: 'Almacén Alfa', tipo: 'horario',
        borrador: '¿Me puedes decir a qué hora empezaste y a qué hora terminaste el lunes 23 de noviembre en Almacén Alfa?' },
      { id: 'n1', quien: 'Álvaro', dia: 'viernes 20', tarde: true, sabe: '8:00–16:30 (8,5 h), solo', falta: 'La obra: no dijo dónde estuvo', orig: 'texto del martes 24, 19:02', entrada: '8:00', salida: '16:30', obra: '', tipo: 'obra',
        borrador: '¿Me puedes confirmar en qué obra trabajaste el viernes 20 de noviembre?',
        sug: [ { id: 's1', n: 'Almacén Gamma', ref: 'O-001', cuando: 'el martes 17' }, { id: 's2', n: 'Nave Beta', ref: 'O-005', cuando: 'el jueves 19' }, { id: 's3', n: 'Almacén Alfa', ref: 'O-004', cuando: 'el miércoles 18' } ] },
      { id: 'r1', quien: 'Elías', dia: 'martes 24', sabe: 'Taller (base), 5 h', falta: 'El horario: a qué hora empezó y terminó', orig: 'texto del martes 24, 16:00', entrada: '', salida: '', obra: 'Taller (base)', tipo: 'horario', dudosa: true,
        yaAnotado: 'Taller (base), 11:00–17:00 (6 h), del texto de las 17:05. Este mensaje, de las 16:00, decía 5 h, sin horario.',
        borrador: '¿Las 5 horas en el taller del martes 24 son las mismas que mandaste luego, de 11 a 17, o son aparte?' } ];
    LIN.push(
      { id: 'z1', quien: 'Gael', dia: 'martes 24', sinParte: true, sabe: 'No mandó ningún mensaje ese día. No tiene vacaciones ni falta apuntadas.', falta: 'Saber si trabajó y, si fue así, dónde y cuántas horas', orig: '', entrada: '8:00', salida: '16:00', obra: '', tipo: 'sinparte',
        borrador: '¿Trabajaste el martes 24 de noviembre? Si fue así, dime en qué obra y de qué hora a qué hora. Si no trabajaste, dímelo.',
        sug: [ { id: 'z1a', n: 'Nave Beta', ref: 'O-005', cuando: 'lunes 23' }, { id: 'z1b', n: 'Escuela Modelo', ref: 'O-002', cuando: 'viernes 20' } ] },
      { id: 'z2', quien: 'Iván', dia: 'lunes 23', sinParte: true, sabe: 'No mandó ningún mensaje ese día. No tiene vacaciones ni falta apuntadas.', falta: 'Saber si trabajó y, si fue así, dónde y cuántas horas', orig: '', entrada: '8:00', salida: '16:00', obra: '', tipo: 'sinparte',
        borrador: '¿Trabajaste el lunes 23 de noviembre? Si fue así, dime en qué obra y de qué hora a qué hora. Si no trabajaste, dímelo.',
        sug: [] } );
    const ORDEN = ['z1', 'z2', 'c1', 'n1', 'r1'];
    const lineas = ORDEN.map((id) => LIN.find((y) => y.id === id)).map((x) => {
      const st = s.l[x.id];
      const formAbierto = s.form === x.id;
      const E = (st === 'descartada' || st === 'mismas')
        ? { t: '✓ Descartado', bg: '#EEF0F3', c: '#2F3640', borde: '#9AA3AF', fondo: '#F7F8FA' }
        : st === 'completada'
          ? { t: '✓ Completado', bg: '#E7F3EA', c: '#1B5E2F', borde: '#1B5E2F', fondo: '#F7FBF8' }
          : { t: 'Por completar', tri: true, bg: '#FDECEA', c: '#9B1C1C', borde: '#9B1C1C', fondo: '#FFFFFF' };
      const pregAbierta = s.preg === x.id;
      return { ...x, tarde: !!x.tarde, yaAnotado: x.yaAnotado || '', dudosa: !!x.dudosa && !st, abiertaDudosa: !!x.dudosa && !st && !formAbierto && !pregAbierta, abierta: !x.dudosa && !x.sinParte && !st && !formAbierto && !pregAbierta && s.sin !== x.id, abiertaSin: !!x.sinParte && !st && !formAbierto && !pregAbierta && s.sin !== x.id, hayOrig: !!x.orig, sinParteForm: x.tipo === 'sinparte', hayRec: (x.sug || []).length > 0, sinRec: (x.sug || []).length === 0, confSin: s.sin === x.id, cerrada: !!st, formAbierto, pregAbierta,
        preguntada: !!s.preguntadas[x.id] && !st, quienMay: x.quien.toUpperCase(),
        faltaHorario: x.tipo === 'horario', faltaObra: x.tipo === 'obra',
        tituloForm: x.tipo === 'obra' ? 'Elige la obra' : x.tipo === 'sinparte' ? 'Anota las horas' : 'Pon el horario',
        sugeridas: (x.sug || []).map((o) => { const on = s.obraSug === o.id; return { ...o, marca: on ? '●' : '○', bg: on ? '#E6EEF8' : '#FFFFFF', elegir: () => this.setState({ obraSug: o.id }) }; }),
        preguntar: () => this.setState({ preg: x.id }),
        enviar: () => this.setState({ preg: null, preguntadas: { ...s.preguntadas, [x.id]: true } }),
        eTxt: (x.sinParte && E.tri) ? 'No mandó nada' : E.t, eTri: !!E.tri, eBg: E.bg, eColor: E.c, borde: E.borde, fondo: E.fondo,
        cierre: st === 'mismas' ? '✓ Son las mismas horas: se queda lo anotado. No cambia ninguna hora.' : st === 'descartada' ? '✓ Cerrada sin horas por ti ahora. No cambia ninguna hora.' : '✓ Hecho: las horas entran confirmadas.',
        mismas: () => this.setState({ l: { ...s.l, [x.id]: 'mismas' } }),
        completar: () => this.setState({ form: x.id }),
        cancelar: () => this.setState({ form: null, preg: null, sin: null }),
        sinHoras: () => this.setState({ sin: x.id }),
        guardar: () => this.setState({ form: null, l: { ...s.l, [x.id]: 'completada' } }),
        descartar: () => this.setState({ sin: null, l: { ...s.l, [x.id]: 'descartada' } }) };
    });
    const abiertas = lineas.filter((x) => !x.cerrada).length;
    return { lineas, nAbiertas: abiertas, todoHecho: abiertas === 0 };
  }
}
window.__DCComponente = Component;
