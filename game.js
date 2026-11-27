const scenarios = [
  {
    year: 2027,
    topic: "ENERGÍA",
    emoji: "☀️",
    gradient: "linear-gradient(150deg,#ffb16a,#ff766d)",
    title: "Una ola de calor pone en jaque a la energía",
    text: "Una ola de calor récord dispara el consumo eléctrico. Varios países sufren cortes, aumentan las facturas y crece la presión para asegurar energía barata sin abandonar los compromisos climáticos.",
    briefing: "En la sesión de emergencia te recuerdan que las decisiones energéticas de hoy pueden fijar infraestructura y emisiones durante décadas.",
    choices: [
      {
        title: "Acelerar renovables + capacitación laboral",
        description: "Crear un fondo internacional para solar, eólica, redes y reconversión de trabajadores de sectores fósiles.",
        cost: 3,
        tags: ["transición", "empleo", "largo plazo"],
        effects: { climate: 16, equity: 8, support: 6, economy: -6 },
        headline: "La transición gana velocidad, pero exige inversión",
        consequence: "Caen las emisiones proyectadas y aparecen nuevos empleos verdes. Algunos gobiernos cuestionan el costo inicial y reclaman financiamiento internacional.",
        reflection: "Una política puede ser ambientalmente fuerte y, al mismo tiempo, necesitar mecanismos financieros para sostener su legitimidad."
      },
      {
        title: "Usar gas como puente + eficiencia energética",
        description: "Asegurar suministro con gas mientras se financian edificios eficientes, redes inteligentes y reducción del desperdicio.",
        cost: 2,
        tags: ["gradual", "seguridad", "eficiencia"],
        effects: { climate: 5, equity: 3, support: 8, economy: 7 },
        headline: "La presión baja, pero el reloj climático sigue corriendo",
        consequence: "Mejora la seguridad energética y baja la tensión social. Sin embargo, nuevas inversiones en gas corren el riesgo de prolongar la dependencia fósil.",
        reflection: "Las soluciones de transición pueden ganar tiempo, pero también crear dependencias difíciles de desmontar."
      },
      {
        title: "Congelar nuevas regulaciones",
        description: "Priorizar precios bajos y pedir cambios voluntarios de consumo a hogares y empresas.",
        cost: 1,
        tags: ["bajo costo", "voluntario", "corto plazo"],
        effects: { climate: -9, equity: -2, support: 7, economy: 9 },
        headline: "El alivio inmediato desplaza el problema hacia adelante",
        consequence: "Los precios se estabilizan y varios sectores productivos celebran. Las emisiones aumentan y las próximas olas de calor encuentran al sistema igual de vulnerable.",
        reflection: "Evitar el costo político actual puede transferir costos mayores a quienes vivirán las consecuencias futuras."
      }
    ]
  },
  {
    year: 2029,
    topic: "ALIMENTOS Y AGUA",
    emoji: "🌾",
    gradient: "linear-gradient(150deg,#f4d35e,#46b979)",
    title: "Sequía, alimentos caros y tensión por el agua",
    text: "Tres regiones productoras atraviesan sequías simultáneas. Suben los precios de alimentos básicos, los pequeños productores pierden cosechas y crece la competencia por el agua.",
    briefing: "La seguridad alimentaria depende de producir, distribuir y adaptar los sistemas agrícolas; ninguna de esas piezas funciona sola.",
    choices: [
      {
        title: "Fondo de adaptación agroecológica",
        description: "Financiar riego eficiente, suelos resilientes, semillas adaptadas y compras públicas a productores locales.",
        cost: 3,
        tags: ["resiliencia", "territorio", "alimentos"],
        effects: { climate: 11, equity: 14, support: 8, economy: -4 },
        headline: "Las comunidades resisten mejor la sequía",
        consequence: "Mejora la disponibilidad de alimentos y muchos productores pequeños conservan su actividad. El programa necesita sostenerse durante varios presupuestos.",
        reflection: "La adaptación climática puede ser también una política de empleo, salud y reducción de desigualdades."
      },
      {
        title: "Tecnología hídrica para grandes productores",
        description: "Dar créditos rápidos para sensores, riego de precisión y cultivos de alto rendimiento en explotaciones capaces de escalar.",
        cost: 2,
        tags: ["tecnología", "productividad", "escala"],
        effects: { climate: 6, equity: -5, support: 1, economy: 9 },
        headline: "La producción se recupera, la brecha se agranda",
        consequence: "Aumenta el rendimiento agrícola y se estabilizan exportaciones. Productores con menos acceso a crédito quedan rezagados y exigen un esquema más inclusivo.",
        reflection: "Una innovación eficaz no es automáticamente equitativa: importa quién puede acceder a ella."
      },
      {
        title: "Subsidios temporales a importaciones",
        description: "Comprar alimentos en el exterior para contener precios mientras se espera que pase la sequía.",
        cost: 1,
        tags: ["emergencia", "precios", "rápido"],
        effects: { climate: -3, equity: 2, support: 8, economy: -3 },
        headline: "Los precios bajan, la vulnerabilidad continúa",
        consequence: "La medida evita una crisis inmediata de precios. La producción local no gana resiliencia y la dependencia externa aumenta.",
        reflection: "Las respuestas de emergencia pueden ser necesarias, pero no sustituyen una estrategia estructural."
      }
    ]
  },
  {
    year: 2031,
    topic: "CIUDADES Y MOVILIDAD",
    emoji: "🚌",
    gradient: "linear-gradient(150deg,#22c7d6,#3a73e8)",
    title: "Las ciudades quieren moverse sin contaminar",
    text: "El transporte urbano genera congestión, contaminación del aire y una gran parte de las emisiones. Alcaldes y organizaciones juveniles piden un acuerdo global que acelere el cambio.",
    briefing: "Una política de movilidad también modifica quién puede llegar a estudiar, trabajar, cuidar y participar de la vida urbana.",
    choices: [
      {
        title: "Transporte público limpio y accesible",
        description: "Financiar buses eléctricos, trenes, ciclovías seguras y tarifas sociales en grandes áreas metropolitanas.",
        cost: 3,
        tags: ["movilidad", "salud", "acceso"],
        effects: { climate: 14, equity: 11, support: 6, economy: -3 },
        headline: "Menos humo, más acceso y nuevas discusiones fiscales",
        consequence: "Bajan emisiones y contaminación local. La movilidad mejora en barrios periféricos, aunque ciudades endeudadas piden apoyo para sostener operación y mantenimiento.",
        reflection: "La infraestructura transforma hábitos cuando la alternativa sostenible es también práctica y accesible."
      },
      {
        title: "Incentivos globales a vehículos eléctricos",
        description: "Reducir impuestos para acelerar la renovación del parque automotor y desplegar una red de carga.",
        cost: 2,
        tags: ["electrificación", "industria", "consumo"],
        effects: { climate: 9, equity: -3, support: 4, economy: 6 },
        headline: "Se electrifican los autos, no necesariamente las ciudades",
        consequence: "Las emisiones por vehículo bajan y la industria invierte. Persisten congestión y desigualdad de acceso, especialmente donde comprar un auto sigue siendo imposible.",
        reflection: "Cambiar una tecnología puede reducir impactos sin cambiar el modelo de movilidad que los produce."
      },
      {
        title: "Más autopistas y combustibles más baratos",
        description: "Priorizar fluidez del tránsito y actividad económica evitando restricciones al automóvil.",
        cost: 1,
        tags: ["automóvil", "obra rápida", "popularidad"],
        effects: { climate: -8, equity: -3, support: 6, economy: 8 },
        headline: "La circulación mejora primero; la congestión vuelve después",
        consequence: "La obra mueve empleo y reduce algunos tiempos de viaje al comienzo. Años después aumenta el uso del auto, regresan los embotellamientos y crece la contaminación.",
        reflection: "En sistemas complejos, aumentar capacidad puede inducir más demanda y neutralizar parte del beneficio inicial."
      }
    ]
  },
  {
    year: 2033,
    topic: "JUSTICIA CLIMÁTICA",
    emoji: "🌊",
    gradient: "linear-gradient(150deg,#4d7cff,#7b61ff)",
    title: "Países insulares reclaman protección y justicia",
    text: "Tormentas y aumento del nivel del mar obligan a miles de personas a abandonar sus hogares. Países con bajas emisiones históricas exigen financiamiento, adaptación y vías seguras de movilidad humana.",
    briefing: "La discusión se vuelve política: ¿quién paga por daños que no se distribuyen igual y que tampoco fueron causados por todos en la misma medida?",
    choices: [
      {
        title: "Fondo de pérdidas y daños + movilidad digna",
        description: "Aportaciones según capacidad e impacto histórico, protección de comunidades y acuerdos para migración climática segura.",
        cost: 3,
        tags: ["derechos", "financiamiento", "cooperación"],
        effects: { climate: 5, equity: 18, support: 9, economy: -8 },
        headline: "La cumbre reconoce una deuda de justicia",
        consequence: "Comunidades vulnerables reciben recursos y protección. Algunos países contribuyentes enfrentan críticas internas por el costo fiscal del acuerdo.",
        reflection: "La justicia climática pregunta no solo qué funciona, sino también quién debe asumir costos y quién necesita protección primero."
      },
      {
        title: "Ayuda humanitaria caso por caso",
        description: "Activar fondos después de cada desastre sin crear nuevas obligaciones permanentes.",
        cost: 2,
        tags: ["respuesta", "flexible", "emergencia"],
        effects: { climate: 1, equity: 6, support: 4, economy: -2 },
        headline: "Llega ayuda, pero después del impacto",
        consequence: "Se atienden emergencias graves sin grandes compromisos presupuestarios. Los países más expuestos reclaman previsibilidad para poder planificar antes de cada desastre.",
        reflection: "Responder bien a una crisis no equivale a reducir la vulnerabilidad antes de que ocurra."
      },
      {
        title: "Priorizar fronteras y seguridad nacional",
        description: "Cada Estado conserva autonomía y limita nuevas obligaciones de financiamiento o recepción de desplazados.",
        cost: 1,
        tags: ["soberanía", "bajo compromiso", "corto plazo"],
        effects: { climate: -2, equity: -16, support: -7, economy: 6 },
        headline: "El acuerdo se achica y también la confianza",
        consequence: "Algunos gobiernos evitan nuevos gastos. Países vulnerables abandonan parte de la negociación y movimientos juveniles denuncian falta de solidaridad internacional.",
        reflection: "Una negociación puede ahorrar recursos en el corto plazo y, a la vez, erosionar la cooperación necesaria para futuras crisis."
      }
    ]
  },
  {
    year: 2035,
    topic: "CONSUMO Y RESIDUOS",
    emoji: "📱",
    gradient: "linear-gradient(150deg,#e84393,#ff9f43)",
    title: "La montaña de residuos electrónicos no deja de crecer",
    text: "Teléfonos, baterías, computadoras y electrodomésticos se reemplazan cada vez más rápido. La extracción de minerales, los residuos y las cadenas globales de trabajo generan una nueva disputa en la ONU.",
    briefing: "El desafío final conecta decisiones de consumidores, diseño industrial, empleo, comercio y disponibilidad de minerales críticos.",
    choices: [
      {
        title: "Derecho a reparar + economía circular global",
        description: "Exigir repuestos, diseño reparable, recuperación de minerales, garantías más largas y metas de reciclaje verificables.",
        cost: 3,
        tags: ["circularidad", "reparación", "materiales"],
        effects: { climate: 11, equity: 12, support: 5, economy: -4 },
        headline: "Los productos duran más y cambia el modelo de negocio",
        consequence: "Se reduce extracción y generación de residuos, crece el empleo de reparación y reciclaje. Parte de la industria protesta por los costos de rediseño.",
        reflection: "La economía circular no trata solo de reciclar: también modifica diseño, propiedad, reparación y duración de los productos."
      },
      {
        title: "Etiquetado ambiental y compromisos voluntarios",
        description: "Crear una etiqueta internacional de impacto y dejar que empresas y consumidores impulsen gradualmente el cambio.",
        cost: 2,
        tags: ["información", "mercado", "gradual"],
        effects: { climate: 5, equity: 2, support: 6, economy: 4 },
        headline: "Más información, cambios desiguales",
        consequence: "Algunas empresas mejoran productos y consumidores comparan impactos. Otras mantienen prácticas anteriores porque las metas no son obligatorias.",
        reflection: "La información ayuda a decidir, pero su efecto depende de precios, alternativas disponibles y reglas del mercado."
      },
      {
        title: "Priorizar productos baratos y recambio rápido",
        description: "Evitar nuevas regulaciones para sostener precios bajos y crecimiento del consumo tecnológico.",
        cost: 1,
        tags: ["precio", "consumo", "desregulación"],
        effects: { climate: -9, equity: -5, support: 5, economy: 8 },
        headline: "Más acceso hoy, más residuos mañana",
        consequence: "Los dispositivos siguen siendo baratos y las ventas crecen. Aumentan residuos, extracción de minerales y presión sobre comunidades cercanas a zonas mineras y basurales tecnológicos.",
        reflection: "Un precio bajo en el mercado puede ocultar costos ambientales y sociales pagados en otros lugares."
      }
    ]
  }
];

const state = {
  index: 0,
  points: 13,
  metrics: { climate: 45, equity: 50, support: 55, economy: 60 },
  player: { name: "Representante", region: "América Latina y el Caribe" },
  journal: [],
  sound: false
};

const refs = {
  intro: document.getElementById("introScreen"),
  game: document.getElementById("gameScreen"),
  outcome: document.getElementById("outcomeScreen"),
  result: document.getElementById("resultScreen"),
  form: document.getElementById("playerForm"),
  playerName: document.getElementById("playerName"),
  playerRegion: document.getElementById("playerRegion"),
  delegateName: document.getElementById("delegateName"),
  delegateRegion: document.getElementById("delegateRegion"),
  currentYear: document.getElementById("currentYear"),
  roundDots: document.getElementById("roundDots"),
  actionPoints: document.getElementById("actionPoints"),
  metricClimate: document.getElementById("metricClimate"),
  metricEquity: document.getElementById("metricEquity"),
  metricSupport: document.getElementById("metricSupport"),
  metricEconomy: document.getElementById("metricEconomy"),
  barClimate: document.getElementById("barClimate"),
  barEquity: document.getElementById("barEquity"),
  barSupport: document.getElementById("barSupport"),
  barEconomy: document.getElementById("barEconomy"),
  situationCount: document.getElementById("situationCount"),
  topicPill: document.getElementById("topicPill"),
  situationVisual: document.getElementById("situationVisual"),
  visualEmoji: document.getElementById("visualEmoji"),
  situationTitle: document.getElementById("situationTitle"),
  situationText: document.getElementById("situationText"),
  briefing: document.getElementById("briefing"),
  choices: document.getElementById("choices"),
  outcomeIcon: document.getElementById("outcomeIcon"),
  outcomeHeadline: document.getElementById("outcomeHeadline"),
  outcomeText: document.getElementById("outcomeText"),
  impactGrid: document.getElementById("impactGrid"),
  reflectionText: document.getElementById("reflectionText"),
  continueBtn: document.getElementById("continueBtn"),
  resultTitle: document.getElementById("resultTitle"),
  resultSummary: document.getElementById("resultSummary"),
  finalScore: document.getElementById("finalScore"),
  finalMetrics: document.getElementById("finalMetrics"),
  journal: document.getElementById("journal"),
  restartBtn: document.getElementById("restartBtn"),
  printBtn: document.getElementById("printBtn"),
  soundToggle: document.getElementById("soundToggle")
};

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function setScreen(target) {
  [refs.intro, refs.game, refs.outcome, refs.result].forEach(screen => screen.classList.remove("is-active"));
  target.classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderDots() {
  refs.roundDots.innerHTML = scenarios.map((_, idx) => {
    const className = idx < state.index ? "done" : idx === state.index ? "active" : "";
    return `<span class="round-dot ${className}"></span>`;
  }).join("");
}

function renderMetrics() {
  const m = state.metrics;
  const pairs = [
    [refs.metricClimate, refs.barClimate, m.climate],
    [refs.metricEquity, refs.barEquity, m.equity],
    [refs.metricSupport, refs.barSupport, m.support],
    [refs.metricEconomy, refs.barEconomy, m.economy]
  ];
  pairs.forEach(([label, bar, value]) => {
    label.textContent = value;
    bar.style.width = `${value}%`;
  });
  refs.actionPoints.textContent = state.points;
}

function renderScenario() {
  const scenario = scenarios[state.index];
  refs.currentYear.textContent = scenario.year;
  refs.situationCount.textContent = `SITUACIÓN ${state.index + 1} DE ${scenarios.length}`;
  refs.topicPill.textContent = scenario.topic;
  refs.situationTitle.textContent = scenario.title;
  refs.situationText.textContent = scenario.text;
  refs.briefing.textContent = scenario.briefing;
  refs.visualEmoji.textContent = scenario.emoji;
  refs.situationVisual.style.background = scenario.gradient;
  renderDots();
  renderMetrics();

  refs.choices.innerHTML = scenario.choices.map((choice, idx) => {
    const unavailable = choice.cost > state.points;
    const letters = ["A", "B", "C"];
    const accents = ["#22c7d6", "#7b61ff", "#ff9f43"];
    return `
      <button class="choice-card" style="--choice-accent:${accents[idx]}" data-choice="${idx}" ${unavailable ? "disabled" : ""} aria-label="Opción ${letters[idx]}: ${choice.title}. Cuesta ${choice.cost} puntos de acción">
        <div class="choice-top">
          <span class="choice-letter">${letters[idx]}</span>
          <span class="cost-badge">${choice.cost} PA</span>
        </div>
        <h4>${choice.title}</h4>
        <p>${choice.description}</p>
        <div class="choice-tags">${choice.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      </button>
    `;
  }).join("");

  refs.choices.querySelectorAll(".choice-card").forEach(button => {
    button.addEventListener("click", () => makeChoice(Number(button.dataset.choice)));
  });
}

function makeChoice(choiceIndex) {
  const scenario = scenarios[state.index];
  const choice = scenario.choices[choiceIndex];
  if (choice.cost > state.points) return;

  state.points -= choice.cost;
  Object.entries(choice.effects).forEach(([key, change]) => {
    state.metrics[key] = clamp(state.metrics[key] + change);
  });

  state.journal.push({
    situation: scenario.title,
    topic: scenario.topic,
    choice: choice.title,
    consequence: choice.consequence,
    effects: { ...choice.effects },
    year: scenario.year
  });

  showOutcome(choice);
  playTone(520, 0.09);
}

function showOutcome(choice) {
  refs.outcomeHeadline.textContent = choice.headline;
  refs.outcomeText.textContent = choice.consequence;
  refs.reflectionText.textContent = choice.reflection;

  const metricLabels = {
    climate: "🌍 Clima",
    equity: "⚖️ Equidad",
    support: "🤝 Apoyo",
    economy: "📈 Viabilidad"
  };

  refs.impactGrid.innerHTML = Object.entries(choice.effects).map(([metric, value]) => {
    const cls = value > 0 ? "positive" : value < 0 ? "negative" : "neutral";
    const sign = value > 0 ? "+" : "";
    return `<div class="impact-chip ${cls}"><span>${metricLabels[metric]}</span><strong>${sign}${value}</strong></div>`;
  }).join("");

  refs.continueBtn.innerHTML = state.index === scenarios.length - 1
    ? `Ver resolución final <span aria-hidden="true">→</span>`
    : `Continuar la cumbre <span aria-hidden="true">→</span>`;

  setScreen(refs.outcome);
}

function continueGame() {
  if (state.index < scenarios.length - 1) {
    state.index += 1;
    renderScenario();
    setScreen(refs.game);
  } else {
    renderResults();
    setScreen(refs.result);
  }
}

function metricLabel(score) {
  if (score >= 78) return "muy alto";
  if (score >= 62) return "alto";
  if (score >= 45) return "intermedio";
  if (score >= 28) return "bajo";
  return "crítico";
}

function renderResults() {
  const values = Object.values(state.metrics);
  const average = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  const spread = Math.max(...values) - Math.min(...values);
  const balanceBonus = Math.max(0, 12 - Math.round(spread / 4));
  const score = clamp(Math.round(average * 0.9 + balanceBonus), 0, 100);
  const weakest = Object.entries(state.metrics).sort((a,b) => a[1] - b[1])[0];

  let title;
  let summary;
  if (score >= 80) {
    title = "Coalición transformadora";
    summary = `Tu agenda logra combinar ambición y equilibrio. ${state.player.name}, construiste acuerdos capaces de sostener cambios importantes sin perder de vista sus impactos sociales.`;
  } else if (score >= 65) {
    title = "Acuerdo sólido";
    summary = `Tu delegación consigue avances relevantes, aunque todavía quedan tensiones sin resolver. El desafío es fortalecer el área más débil sin desmontar los acuerdos logrados.`;
  } else if (score >= 50) {
    title = "Compromiso frágil";
    summary = `La cumbre evita el bloqueo, pero varias decisiones trasladan costos hacia otros sectores o hacia el futuro. Tu próxima negociación debería corregir esos desequilibrios.`;
  } else {
    title = "Agenda en tensión";
    summary = `Las decisiones producen beneficios puntuales, pero el conjunto pierde estabilidad. En una negociación real, la coalición tendría dificultades para sostener esta agenda hasta 2035.`;
  }

  const weakestNames = { climate: "clima", equity: "equidad", support: "apoyo social", economy: "viabilidad económica" };
  summary += ` Tu indicador más exigido fue ${weakestNames[weakest[0]]} (${weakest[1]}/100).`;

  refs.resultTitle.textContent = title;
  refs.resultSummary.textContent = summary;
  animateNumber(refs.finalScore, score);

  const finalMetricInfo = [
    ["🌍 Clima", state.metrics.climate, "climate"],
    ["⚖️ Equidad", state.metrics.equity, "equity"],
    ["🤝 Apoyo social", state.metrics.support, "support"],
    ["📈 Viabilidad", state.metrics.economy, "economy"]
  ];

  refs.finalMetrics.innerHTML = finalMetricInfo.map(([label, value, key]) => `
    <div class="final-metric">
      <div class="final-metric-top"><span>${label}</span><b>${value}</b></div>
      <div class="mini-meter"><i style="width:${value}%"></i></div>
      <small>${metricLabel(value)}</small>
    </div>
  `).join("");

  refs.journal.innerHTML = state.journal.map((item, idx) => `
    <article class="journal-item">
      <div class="journal-step">${idx + 1}</div>
      <div>
        <strong>${item.year} · ${item.topic}: ${item.choice}</strong>
        <p>${item.consequence}</p>
      </div>
    </article>
  `).join("");
}

function animateNumber(element, target) {
  let start = 0;
  const duration = 700;
  const started = performance.now();
  function step(now) {
    const progress = Math.min(1, (now - started) / duration);
    element.textContent = Math.round(start + (target - start) * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function resetGame() {
  state.index = 0;
  state.points = 13;
  state.metrics = { climate: 45, equity: 50, support: 55, economy: 60 };
  state.journal = [];
  renderScenario();
  setScreen(refs.game);
}

function playTone(frequency = 440, duration = 0.08) {
  if (!state.sound || !window.AudioContext) return;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.045, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + duration);
}

refs.form.addEventListener("submit", event => {
  event.preventDefault();
  state.player.name = refs.playerName.value.trim() || "Representante juvenil";
  state.player.region = refs.playerRegion.value;
  refs.delegateName.textContent = state.player.name;
  refs.delegateRegion.textContent = state.player.region;
  renderScenario();
  setScreen(refs.game);
  playTone(600, 0.1);
});

refs.continueBtn.addEventListener("click", continueGame);
refs.restartBtn.addEventListener("click", resetGame);
refs.printBtn.addEventListener("click", () => window.print());
refs.soundToggle.addEventListener("click", () => {
  state.sound = !state.sound;
  refs.soundToggle.setAttribute("aria-pressed", String(state.sound));
  refs.soundToggle.querySelector("span").textContent = state.sound ? "🔊" : "🔈";
  if (state.sound) playTone(660, 0.08);
});

// Primer render para que el DOM quede preparado antes de iniciar.
renderDots();
