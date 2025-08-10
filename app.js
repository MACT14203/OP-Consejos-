/* ========= Personajes ========= */
const CHARACTERS = [
  { name:"Bianca",  img:"https://i.imgur.com/qJNwBwC.png" },
  { name:"Alek",    img:"https://i.imgur.com/pWnQzWu.png" },
  { name:"Mely",    img:"https://i.imgur.com/B5vyZf3.png" },
  { name:"Amelia",  img:"https://i.imgur.com/Rp07xeQ.png" },
  { name:"Carlos",  img:"https://i.imgur.com/PQcQ4NK.png" },
  { name:"Roberto", img:"https://i.imgur.com/4m24WP5.png" } // IT only
];

/* ========= Util ========= */
const $ = s => document.querySelector(s);
function shuffle(arr){
  const a = arr.slice();
  for (let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

/* ========= Consejos por personaje ========= */
const baseRoberto = [
  "Antes de culpar a la red, reinicia el router… y tu café.",
  "Activa 2FA: cerrojo real, no cortina.",
  "Phishing 101: si apura y pide credenciales, es anzuelo.",
  "Backups son para restaurar, no solo para slides.",
  "VPN no es magia: evita sincronizar todo el escritorio.",
  "No edites CSV si necesitas ceros a la izquierda: usa texto.",
  "Tablas dinámicas: menos drama, más panorama.",
  "XLOOKUP es tu amigo moderno; VLOOKUP todavía sirve.",
  "Formato condicional: que los errores griten solos.",
  "Power Query evita 'pega-pega-pega'.",
  "Timesheets diarios duran 1 min; semanales son novela.",
  "Registra tiempo real, no el deseado.",
  "Recordatorio de timesheets 30 min antes de salir.",
  "MFA push no es 'aceptar por reflejo'.",
  "Exporta a PDF para enviar; conserva el Excel para trabajar.",
  "Si Excel se cuelga, quita cálculo automático en monstruos.",
  "Ticket sin pasos reproducibles = adivinanza tecnológica.",
  "Incluye el error completo y la hora en el screenshot.",
  "Si reiniciar funcionó, documenta el síntoma, no el milagro.",
  "Impresora sin papel ≠ incidente crítico.",
  "Permisos por grupo > por persona.",
  "Nombra rangos; 'B2:D999' no sirve en auditoría.",
  "Divide el libro grande; respira tu RAM.",
  "Agrega pestaña README cuando envíes Excel.",
  "Congela estructura en cierre; evita 'me acordé' de última hora.",
  "Seis atrasos de 10 min = 1 hora fantasma en el mes.",
  "En remoto, anota pausas: transparencia es confianza.",
  "Parchea martes, verifica miércoles, reporta jueves.",
  "Inventario de activos: etiqueta, serie, dueño, ubicación.",
  "No todo al mismo UPS. Tampoco el microondas.",
  "Si Teams no oye, revisa el input antes de drama.",
  "Cámara off + mic on = escena inesperada.",
  "Borra caché antes de decretar 'no funciona nunca'.",
  "IE no es vintage: es riesgo.",
  "URGENTE sin descripción pierde urgencia.",
  "No compartas tu sesión; comparte acceso.",
  "final_final_ahora_si.xlsx → usa versiones.",
  "MFA: mira el origen del push antes de aceptar.",
  "Una carpeta común > 5 versiones por email.",
  "SSID invitados para invitados. La clave no es souvenir.",
  "Documenta cómo restaurar un backup.",
  "No guardes contraseñas en notas; usa gestor.",
  "Fecha y hora en columnas separadas ayudan a TI.",
  "Protege fórmulas; deja inputs editables.",
  "Revisa permisos trimestralmente.",
  "Firma digital: adiós imprime-escanea.",
  "Prueba tu DRP al menos trimestral.",
  "Si dependes de otra tarea, documenta la dependencia.",
  "Cable de red > Wi-Fi para subir reportes pesados.",
  "No instales 'optimizadores mágicos'. Optimiza procesos.",
  "Cierra sesiones en equipos compartidos. Siempre."
];

const baseGenerales = [
  "Si el presupuesto no cuadra, revisa comas y supuestos.",
  "Reporte trimestral: mejor poco y preciso que mucho y confuso.",
  "Los recibos aman las carpetas; el auditor también.",
  "Checklist de cierre: gastos, evidencias, informes y respiración.",
  "Pedir tres cotizaciones es autodefensa, no burocracia.",
  "Un cronograma vivo evita proyectos zombis.",
  "Tu bandeja de entrada no es tu lista de tareas.",
  "Un presupuesto realista empieza con datos, no deseos.",
  "Si la meta cambia, actualiza el plan.",
  "Evita el archivo 'final_final_ahora_sí_3'. Usa fechas.",
  "Un café con propósito rinde más que tres por desesperación.",
  "Delegar no es desentenderse: es acompañar con claridad.",
  "Documenta acuerdos con nombres, fechas y responsables.",
  "La mejor reunión empieza a tiempo y termina antes.",
  "Explica el 'para qué' del gasto: convence más que el 'porque sí'.",
  "Si el proyecto depende de una sola persona, es un riesgo.",
  "Celebra cierres bien hechos: crea cultura.",
  "Cierra pestañas. También las mentales.",
  "No todo requiere dashboard; a veces basta una tabla clara.",
  "Revisa decimales dos veces. Tus nervios te amarán.",
  "Mejor un no a tiempo que un sí arrepentido.",
  "Automatiza lo que se repite; plantillas al rescate.",
  "Presupuesto sin responsables = lista de deseos.",
  "Comparte contexto: nadie adivina prioridades.",
  "Malas noticias temprano; buenas, con evidencia.",
  "Que el presupuesto hable el idioma de los objetivos.",
  "Si el cierre te tomó por sorpresa, faltó checklist.",
  "No confundas velocidad con prisa.",
  "Haz backups… y prueba restaurarlos.",
  "Si un gasto no aporta a la meta, es decoración."
];

function generatePlannerTips(prefix, n){
  const verbs = [
    "Divide tareas grandes en subtareas",
    "Agrega fecha de vencimiento realista",
    "Asigna responsable y revisor",
    "Usa etiquetas para prioridad",
    "Adjunta el archivo clave",
    "Comenta el estatus breve",
    "Cierra tareas en el día",
    "Evita 'algún día' en fechas",
    "Agrupa por buckets",
    "Sincroniza con el calendario"
  ];
  const arr = [];
  for (let i=0;i<n;i++){
    const v = verbs[i % verbs.length];
    arr.push(`${prefix}: ${v} en Planner y avanza sin drama.`);
  }
  return arr;
}
function generateTeamTips(n){
  const templates = [
    "Alinea expectativas al inicio del sprint; evita sorpresas al cierre.",
    "Escribe minutas cortas con dueños y fechas.",
    "Prioriza por impacto, no por volumen de ruido.",
    "Comunica bloqueos temprano; pedir ayuda es eficiencia.",
    "Retro breve al final: 2 mejoras y 1 cosa a mantener.",
    "Limita WIP: hacer menos a la vez acelera más.",
    "Comparte la definición de 'hecho' con ejemplos.",
    "No prometas sin revisar capacidad real del equipo.",
    "Actualiza estado antes de la reunión, no durante.",
    "Agradecer en público, corregir en privado."
  ];
  const out = [];
  for (let i=0;i<n;i++) out.push(templates[i % templates.length]);
  return out;
}
function generateFinanceTips(n){
  const templates = [
    "Conciliación semanal: 20 min que ahorran 2 horas después.",
    "KPI sin definición es adorno: define fórmula y fuente.",
    "Evidencia legible hoy = auditor feliz mañana.",
    "Contingencia no es lujo; es salud del proyecto.",
    "Describe supuestos del presupuesto en una pestaña README.",
    "Cambia supuestos, cambia el plan: documenta el porqué.",
    "Flujo de caja: mira 4 semanas, no solo esta.",
    "Costos fijos vs. variables: no los mezcles.",
    "Registra gasto cuando nace, no cuando duele.",
    "Cierre de mes: agenda bloqueada, cero reuniones."
  ];
  const out = [];
  for (let i=0;i<n;i++) out.push(templates[i % templates.length]);
  return out;
}
function generateITExtras(n){
  const lines = [
    "Actualiza hoy; los parches de ayer evitan sustos mañana.",
    "No conectes USB desconocidos: mejor sube por nube.",
    "Bloquea tu equipo al levantarte. Hábito sano.",
    "Revisa permisos de carpetas compartidas cada trimestre.",
    "Usa passphrases, no palabras cortas.",
    "Activa cifrado en portátiles con datos sensibles.",
    "No compartas códigos de verificación vía chat.",
    "Correo extraño del jefe pidiendo gift cards = phishing.",
    "Evita credenciales en capturas de pantalla.",
    "Prueba restauración de backup en ambiente de prueba."
  ];
  const out = [];
  for (let i=0;i<n;i++) out.push(lines[i % lines.length]);
  return out;
}

const adviceByCharacter = {
  "Roberto": [
    ...baseRoberto,
    ...generateITExtras(40)
  ],
  "Bianca": [
    ...baseGenerales.slice(0, 18),
    ...generatePlannerTips("Planner tip", 14),
    ...generateTeamTips(10),
    ...generateFinanceTips(8)
  ],
  "Alek": [
    ...baseGenerales.slice(12, 30),
    ...generatePlannerTips("Planifica primero", 14),
    ...generateTeamTips(10),
    ...generateFinanceTips(6)
  ],
  "Mely": [
    ...baseGenerales.slice(5, 28),
    ...generatePlannerTips("Organiza en buckets", 14),
    ...generateTeamTips(10),
    ...generateFinanceTips(6)
  ],
  "Amelia": [
    ...baseGenerales.slice(0, 25),
    ...generatePlannerTips("Usa etiquetas", 14),
    ...generateTeamTips(10),
    ...generateFinanceTips(6)
  ],
  "Carlos": [
    ...baseGenerales.slice(8, 30),
    ...generatePlannerTips("Calendario + Planner", 14),
    ...generateTeamTips(10),
    ...generateFinanceTips(6)
  ]
};

const decks = {};
for (const name in adviceByCharacter){
  decks[name] = shuffle(adviceByCharacter[name]);
}
function nextAdviceFor(name){
  if (!decks[name] || decks[name].length === 0){
    decks[name] = shuffle(adviceByCharacter[name]);
  }
  return decks[name].pop();
}

let characterDeck = shuffle(CHARACTERS);
let lastCharacter = null;
function nextCharacter(){
  if (characterDeck.length === 0) characterDeck = shuffle(CHARACTERS);
  let pick = characterDeck.pop();
  if (lastCharacter && pick.name === lastCharacter.name){
    if (characterDeck.length === 0) characterDeck = shuffle(CHARACTERS);
    pick = characterDeck.pop();
  }
  lastCharacter = pick;
  return pick;
}

const img    = document.getElementById("character");
const bubble = document.getElementById("bubble");
const nameEl = document.getElementById("name");
const btn    = document.getElementById("btn");
const wrap   = document.getElementById("charWrap");

function renderCharacter(ch){
  img.src = ch.img;
  img.alt = ch.name;
  nameEl.textContent = ch.name;
}
let currentCharacter = nextCharacter();
renderCharacter(currentCharacter);

function showAdvice(text){
  bubble.textContent = text;
  bubble.classList.remove("show");
  void bubble.offsetWidth;
  bubble.classList.add("show");
}

wrap.addEventListener("click", () => {
  img.classList.remove("bounce");
  void img.offsetWidth;
  img.classList.add("bounce");
  showAdvice(`${currentCharacter.name}: ${nextAdviceFor(currentCharacter.name)}`);
});

btn.addEventListener("click", () => {
  btn.classList.remove("glow");
  void btn.offsetWidth;
  btn.classList.add("glow");

  currentCharacter = nextCharacter();
  renderCharacter(currentCharacter);

  img.classList.remove("bounce");
  void img.offsetWidth;
  img.classList.add("bounce");

  showAdvice(`${currentCharacter.name}: ${nextAdviceFor(currentCharacter.name)}`);
});
