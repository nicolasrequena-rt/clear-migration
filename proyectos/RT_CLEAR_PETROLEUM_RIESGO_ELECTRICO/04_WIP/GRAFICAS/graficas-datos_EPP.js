/* ============================================================
   RIESGO ELÉCTRICO · momentos clave.
   at = palabra de la voz que dispara la gráfica. Textos tomados del guion.
   ============================================================ */
/* Logo de Clear todo blanco, incluida la gota roja (pedido del 30/11). */
if (typeof document !== 'undefined') document.querySelectorAll('#logow path').forEach((p) => p.setAttribute('fill', '#ffffff'));

/* Pedido del 30/11: que entren antes y duren más (segundos). */
const AJUSTE = { adelanto: 0.8, entrada: 0.35, cola: 1.2, minimo: 0.15 };


const MODS = [['Elementos de protección personal', [1, 2, 3, 4, 5, 6, 7, 8]]];
const G = {
  1: { label: 'Placa EPP', items: [{ type: 'end', big: ['Elementos de', 'protección personal'], sub: 'Riesgo eléctrico', at: /Elementos/ }] },
  2: { label: 'Equipos y accesorios', items: [{ type: 'list', kicker: 'EPP', rows: [{ sm: 1, t: 'Equipos', at: /equipos/ }, { sm: 1, t: 'Accesorios', at: /accesorios/ }], pos: 'tr' }] },
  3: { label: 'Accidentes por contacto', items: [{ type: 'list', kicker: 'Accidentes', rows: [{ sm: 1, t: 'Descargas', at: /descargas/ }, { sm: 1, t: 'Quemaduras', at: /quemaduras/ }, { sm: 1, t: 'Arcos', at: /arcos/ }, { sm: 1, t: 'Explosiones', at: /explosiones/ }], pos: 'cl' }] },
  4: { label: 'EPP que revisa', items: [{ type: 'list', kicker: 'EPP', rows: [{ sm: 1, t: 'Casco', at: /casco/ }, { sm: 1, t: 'Anteojos', at: /anteojos/ }, { sm: 1, t: 'Calzado', at: /calzado/ }, { sm: 1, t: 'Guantes dieléctricos', at: /guantes/ }], pos: 'tl' }] },
  5: { label: 'Descartar', items: [{ type: 'key', kicker: 'x', title: 'x', at: /Completan/, pos: 'bl' }] },
  6: { label: 'Pertiga y banqueta', items: [{ type: 'list', kicker: 'Aislantes', rows: [{ sm: 1, t: 'Pértiga', at: /pértiga/ }, { sm: 1, t: 'Banqueta', at: /banqueta/ }], pos: 'tl' }] },
  7: { label: 'Tension y ensayo', items: [{ type: 'list', kicker: 'Dieléctricos', rows: [{ sm: 1, t: 'Tensión determinada', at: /tensión/ }, { sm: 1, t: 'Ensayo periódico', at: /ensaya/ }], pos: 'tl' }] },
  8: { label: 'Propiedades aislantes', items: [{ type: 'key', kicker: 'Pruebas eléctricas', title: 'Propiedades aislantes', at: /pruebas/, pos: 'bl' }] },
};
