/* Datos exclusivamente inventados. No son CURP ni personas verificadas. */
window.SC_DEMO_INITIAL = {
  version: 1,
  persons: [
    {codigo:"DEMO001",fecha:"2026-01-10",nombre:"PERSONA",paterno:"DE",materno:"PRUEBA",curp:"DEMO010101HDFABC01"},
    {codigo:"DEMO002",fecha:"2026-02-18",nombre:"EJEMPLO",paterno:"LOCAL",materno:"FICTICIO",curp:"PRUE020202MDFBCD02"}
  ],
  certificates: [
    {folio:"DEMO-2026-0001",curp:"DEMO010101HDFABC01",nombre:"PERSONA DE PRUEBA",codigo:"DEMO001",fecha:"2026-11-30",token:"TOKEN-SOLO-DEMO-0001",estado:"VIGENTE"}
  ],
  sequence: 1,
  audit: [{when:"2026-11-30T12:00:00.000Z",action:"INICIALIZACION_DEMO",result:"DATOS_FICTICIOS"}]
};
