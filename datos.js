// ===== ASAMBLEA GENERAL ICU: TODO LO QUE CAMBIA CADA AÑO =====
// La web y la cuenta regresiva de OBS leen este archivo.
// Horas: año-mes-díaThora:minutos y diferencia de Chile (-03:00 en verano, -04:00 en invierno).
const ASAMBLEA = {
  nombre: ['Asamblea General', 'Internacional 2027'], // nombre oficial de esta edición, para la pantalla de OBS
  subtitulo: 'De pastores y hermanos',
  lugar: 'ICU Michaihue', // va junto a la fecha en el logo
  direccion: 'Manuel Rodríguez #400, San Pedro de la Paz',
  lema: 'Un Señor, una fe, un bautismo',
  cita: 'Efesios 4:5',
  minutosEnVivo: 120, // tiempo que dice «¡Estamos en vivo!» desde que empieza cada culto
  programa: [ // envivo: true = es culto con transmisión y entra en la cuenta regresiva
    { inicio: '2027-01-14T19:30:00-03:00', titulo: 'Culto de apertura y Santa Cena', envivo: true },
    { inicio: '2027-01-15T09:30:00-03:00', titulo: 'Sesión de la Asamblea General', detalle: 'Informes, acuerdos e Instrucción Bíblica' },
    { inicio: '2027-01-15T19:30:00-03:00', titulo: 'Culto de Mujeres de Fe', envivo: true },
    { inicio: '2027-01-16T18:30:00-03:00', titulo: 'Culto de Clausura y Ordenación ministerial', envivo: true },
  ],
  aportes: {
    efectivo: 'Hno. Roberto del Pino', efectivoCargo: 'Tesorero de la iglesia anfitriona',
    banco: 'BancoEstado · Cuenta corriente', cuenta: '39000013432',
    titular: 'Pr. Andrés Isaí Plagges Azócar', rut: 'RUT 12.831.660-4', titularCargo: 'Pastor de la iglesia anfitriona',
  },
  whatsapp: '+56 9 5647 0732',
  graficas: [ // archivos de img/graficas (1080 x 1350) y su descripción; con la lista vacía la sección no aparece
    ['apertura-santa-cena.jpg', 'Culto de Apertura y Santa Cena, jueves 14 de enero, 19:30 h'],
    ['mujeres-de-fe.jpg', 'Culto de Mujeres de Fe, viernes 15 de enero, 19:30 h'],
    ['clausura-ordenacion.jpg', 'Culto de Clausura y Ordenación Ministerial, sábado 16 de enero, 18:30 h'],
    ['bienvenidos-delegaciones.jpg', 'Bienvenidos, delegaciones de Argentina, Brasil y Chile'],
    ['san-pedro-de-la-paz.jpg', 'Nos vemos en San Pedro de la Paz, Manuel Rodríguez #400'],
    ['gracias-hermanos.jpg', 'Gracias, hermanos, por su servicio'],
  ],
};
// ===== De aquí hacia abajo no hace falta tocar nada =====
{
  const z = 'America/Santiago', f = (d, o) => new Intl.DateTimeFormat('es-CL', { timeZone: z, ...o }).format(d);
  for (const p of ASAMBLEA.programa) {
    const d = new Date(p.inicio), s = f(d, { weekday: 'long' });
    p.t = +d; p.dia = s[0].toUpperCase() + s.slice(1) + ' ' + f(d, { day: 'numeric' }); p.mes = 'de ' + f(d, { month: 'long' });
    p.hora = f(d, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); p.num = f(d, { day: 'numeric' }); p.anio = f(d, { year: 'numeric' });
  }
  ASAMBLEA.cultos = ASAMBLEA.programa.filter(p => p.envivo);
  ASAMBLEA.dias = [...new Set(ASAMBLEA.programa.map(p => p.num))];
  ASAMBLEA.mes = ASAMBLEA.programa[0].mes; ASAMBLEA.anio = ASAMBLEA.programa[0].anio;
  // rellena los textos marcados con data-d="dato" en la página
  ASAMBLEA.rellena = () => document.querySelectorAll('[data-d]').forEach(e => e.textContent = e.dataset.d.split('.').reduce((o, k) => o[k], ASAMBLEA));
  ASAMBLEA.fechas = (e, fin) => { e.textContent = ''; ASAMBLEA.dias.forEach((n, i) => { if (i) { const c = document.createElement('i'); c.textContent = ' · '; e.append(c); } e.append(n); }); e.append(' ' + ASAMBLEA.mes + fin); };
}
