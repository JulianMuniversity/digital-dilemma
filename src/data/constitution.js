const CONSTITUTION_ARTICLES = {
  democracy: [
    {
      number: 1,
      title: 'Algorithmische Transparenz als Grundrecht',
      text: 'Jeder Bürger hat das Recht, die Funktionsweise jedes ihn betreffenden Algorithmus zu verstehen. Keine automatisierte Entscheidung darf ohne Erklärung erfolgen.',
    },
    {
      number: 2,
      title: 'Digitale Bürgerversammlung',
      text: 'Alle grundlegenden Entscheidungen über den Einsatz von KI-Systemen bedürfen der Zustimmung einer per Los zusammengesetzten Bürgerversammlung.',
    },
    {
      number: 3,
      title: 'Recht auf digitale Selbstbestimmung',
      text: 'Jeder Bürger bestimmt selbst über seine digitale Identität. Kein System darf ohne informierte, widerrufbare Einwilligung personenbezogene Daten verarbeiten.',
    },
    {
      number: 4,
      title: 'Kollektive Datensouveränität',
      text: 'Daten, die aus gesellschaftlicher Interaktion entstehen, sind Gemeingut. Ihre Nutzung unterliegt demokratischer Kontrolle.',
    },
  ],
  techno: [
    {
      number: 1,
      title: 'Algorithmische Rationalität als Leitprinzip',
      text: 'Datenbasierte Entscheidungen haben Vorrang vor ideologischen Positionen. Evidenz, nicht Tradition, bestimmt den Fortschritt.',
    },
    {
      number: 2,
      title: 'Innovationsfreiheit',
      text: 'Technologische Forschung und Entwicklung darf nicht durch übermäßige Regulierung eingeschränkt werden. Der Markt der Ideen reguliert sich selbst.',
    },
    {
      number: 3,
      title: 'Universeller Technologiezugang',
      text: 'Jeder Bürger hat das Recht auf Zugang zu den neuesten Technologien. Digitale Ungleichheit ist die größte Bedrohung für den Fortschritt.',
    },
    {
      number: 4,
      title: 'Adaptive Governance',
      text: 'Gesetze und Regelungen werden kontinuierlich durch KI-Analysen evaluiert und an neue Erkenntnisse angepasst.',
    },
  ],
  dark: [
    {
      number: 1,
      title: 'Kompetenzbasierte Entscheidungsgewalt',
      text: 'Entscheidungsrechte werden nach nachgewiesener Kompetenz vergeben. Nicht jede Stimme hat das gleiche Gewicht in Fragen, die Expertenwissen erfordern.',
    },
    {
      number: 2,
      title: 'Effiziente Ordnung',
      text: 'Stabilität und Ordnung haben Vorrang vor individueller Freiheit. Das System optimiert für kollektive Leistungsfähigkeit.',
    },
    {
      number: 3,
      title: 'Datenhoheit der Architekten',
      text: 'Wer das System erschafft und wartet, kontrolliert die Datenflüsse. Transparenz ist ein Privileg, kein Recht.',
    },
    {
      number: 4,
      title: 'Leistungsprinzip ohne Ausnahme',
      text: 'Zugang zu Ressourcen und Positionen wird ausschließlich durch messbare Leistung bestimmt. Quoten und Ausgleichsmaßnahmen untergraben die natürliche Ordnung.',
    },
  ],
};

const MANIFESTO_ITEMS = {
  democracy: [
    {
      title: 'Mitarbeiter-Mitbestimmung bei KI-Einsatz',
      text: 'Kein KI-System wird ohne Zustimmung der betroffenen Teams eingeführt. Technologische Veränderungen werden demokratisch legitimiert.',
    },
    {
      title: 'Open-Source als Unternehmenswert',
      text: 'NexaTech verpflichtet sich zur Transparenz. Kernalgorithmen werden offengelegt, um Vertrauen zu schaffen.',
    },
    {
      title: 'Stakeholder-Governance',
      text: 'Kunden, Mitarbeiter und Gesellschaft haben Mitspracherecht bei strategischen Entscheidungen.',
    },
  ],
  techno: [
    {
      title: 'Innovation First',
      text: 'NexaTech investiert mindestens 30% des Umsatzes in Forschung und Entwicklung. Stillstand ist Rückschritt.',
    },
    {
      title: 'Datengetriebene Entscheidungskultur',
      text: 'Jede Unternehmensentscheidung wird durch Datenanalyse gestützt. Bauchgefühl ist keine Strategie.',
    },
    {
      title: 'Verantwortungsvolle Skalierung',
      text: 'Technologischer Fortschritt wird mit Sicherheitsmaßnahmen begleitet. Schnell, aber nicht rücksichtslos.',
    },
  ],
  dark: [
    {
      title: 'Meritokratische Hierarchie',
      text: 'Führungspositionen werden ausschließlich nach Leistung besetzt. NexaTech ist keine Demokratie – es ist eine Leistungsgemeinschaft.',
    },
    {
      title: 'Strategische Informationskontrolle',
      text: 'Nicht jeder braucht jede Information. Zugang wird nach Relevanz und Verantwortungsstufe gewährt.',
    },
    {
      title: 'Marktdominanz als Unternehmensziel',
      text: 'NexaTech strebt nach Marktführerschaft. Wer den Markt kontrolliert, gestaltet die Zukunft.',
    },
  ],
};

export function generateConstitution(decisions) {
  const counts = { democracy: 0, techno: 0, dark: 0 };
  decisions.forEach((d) => counts[d]++);

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0][0];
  const secondary = sorted[1][0];

  const articles = [
    ...CONSTITUTION_ARTICLES[dominant].slice(0, 2),
    ...CONSTITUTION_ARTICLES[secondary].slice(0, 1),
    CONSTITUTION_ARTICLES[sorted[2][0]][0],
  ].map((a, i) => ({ ...a, number: i + 1 }));

  const preamble = generatePreamble(dominant, secondary, 'constitution');

  return { articles, preamble, dominant, secondary };
}

export function generateManifesto(decisions) {
  const counts = { democracy: 0, techno: 0, dark: 0 };
  decisions.forEach((d) => counts[d]++);

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0][0];
  const secondary = sorted[1][0];

  const items = [
    ...MANIFESTO_ITEMS[dominant].slice(0, 2),
    MANIFESTO_ITEMS[secondary][0],
  ];

  const preamble = generatePreamble(dominant, secondary, 'manifesto');

  return { items, preamble, dominant, secondary };
}

function generatePreamble(dominant, secondary, type) {
  const names = {
    democracy: 'demokratische Partizipation',
    techno: 'technologischen Fortschritt',
    dark: 'hierarchische Ordnung',
  };

  if (type === 'constitution') {
    return `Die Bürger von Nova Polis bekennen sich zu einer Gesellschaft, die ${names[dominant]} als Leitprinzip anerkennt, ergänzt durch Elemente des Prinzips ${names[secondary]}. Diese Verfassung spiegelt die Überzeugung wider, dass die Zukunft aktiv gestaltet werden muss – mit allen Widersprüchen, die das mit sich bringt.`;
  }
  return `NexaTech bekennt sich zu einer Unternehmenskultur, die ${names[dominant]} in den Mittelpunkt stellt, ergänzt durch ${names[secondary]}. Dieses Manifest definiert, wer wir sind – und wer wir sein wollen.`;
}
