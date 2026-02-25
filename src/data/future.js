const FUTURE_DATA = {
  governance: {
    positive: {
      title: 'Nova Polis 2040: Die Errungenschaften',
      subtitle: 'Was deine Entscheidungen bewirkt haben',
      stats: {
        democracy: [
          { label: 'Bürgerbeteiligung an Entscheidungen', value: '87%', icon: '🗳️' },
          { label: 'Vertrauen in öffentliche Institutionen', value: '91%', icon: '🤝' },
          { label: 'Transparenzindex', value: '9.4/10', icon: '🔍' },
          { label: 'Digitale Inklusion', value: '96%', icon: '🌐' },
        ],
        techno: [
          { label: 'Energieeffizienz-Steigerung', value: '+340%', icon: '⚡' },
          { label: 'Durchschnittliche Entscheidungszeit', value: '0.3 Sek.', icon: '⏱️' },
          { label: 'Innovationsindex Global', value: '#1', icon: '🏆' },
          { label: 'CO₂-Reduktion', value: '-78%', icon: '🌱' },
        ],
        dark: [
          { label: 'Kriminalitätsrate', value: '-92%', icon: '🛡️' },
          { label: 'Wirtschaftswachstum', value: '+15% p.a.', icon: '📈' },
          { label: 'Systemstabilität', value: '99.97%', icon: '⚙️' },
          { label: 'Effizienz öffentlicher Dienste', value: '+280%', icon: '🏛️' },
        ],
      },
    },
    critical: {
      title: 'Was wurde geopfert?',
      subtitle: 'Die andere Seite der Medaille',
      consequences: {
        democracy: [
          {
            headline: 'Entscheidungsparalyse',
            text: 'Jede Entscheidung dauert Wochen. Bürgerforen sind zu Dauerdiskussionen geworden. Dringende Probleme bleiben ungelöst.',
            stat: '73% der Bürger sind "abstimmungsmüde"',
          },
          {
            headline: 'Tyrannei der Mehrheit',
            text: 'Minderheitenpositionen werden systematisch überstimmt. Die "demokratische" KI optimiert für Mehrheitsmeinungen.',
            stat: '12% der Bürger fühlen sich dauerhaft marginalisiert',
          },
        ],
        techno: [
          {
            headline: 'Algorithmische Entfremdung',
            text: 'Menschen haben verlernt, eigene Entscheidungen zu treffen. Die KI weiß besser, was gut für sie ist – und sie akzeptieren es.',
            stat: '64% können keine Entscheidung ohne KI-Empfehlung treffen',
          },
          {
            headline: 'Digitale Abhängigkeit',
            text: 'Als die KI für 6 Stunden ausfiel, brach die Stadt zusammen. Niemand wusste mehr, wie man ohne Algorithmen lebt.',
            stat: '0% der kritischen Infrastruktur ist ohne KI betreibbar',
          },
        ],
        dark: [
          {
            headline: 'Verschwundene Partizipation',
            text: 'Bürger haben aufgehört, sich einzubringen. Warum auch – die Experten entscheiden ohnehin. Demokratie ist eine ferne Erinnerung.',
            stat: 'Letzte Bürgerversammlung: vor 847 Tagen',
          },
          {
            headline: 'Unsichtbare Klassen',
            text: 'Die "Low-Performer" bilden eine digitale Unterschicht ohne Zugang zu Ressourcen, Bildung oder Aufstiegschancen.',
            stat: '31% der Bevölkerung gelten als "systemisch irrelevant"',
          },
        ],
      },
    },
  },
  cto: {
    positive: {
      title: 'NexaTech 2040: Der Jahresbericht',
      subtitle: 'Die Erfolge deiner Strategie',
      stats: {
        democracy: [
          { label: 'Mitarbeiterzufriedenheit', value: '94%', icon: '😊' },
          { label: 'Kundenbewertung Ethik', value: '4.9/5', icon: '⭐' },
          { label: 'Open-Source-Beiträge', value: '12.400+', icon: '💻' },
          { label: 'Stakeholder-Vertrauen', value: '97%', icon: '🤝' },
        ],
        techno: [
          { label: 'Umsatzwachstum', value: '+520%', icon: '📈' },
          { label: 'Patente angemeldet', value: '847', icon: '📋' },
          { label: 'KI-Effizienzsteigerung', value: '+400%', icon: '🤖' },
          { label: 'Time-to-Market', value: '-65%', icon: '⏱️' },
        ],
        dark: [
          { label: 'Marktanteil', value: '67%', icon: '👑' },
          { label: 'Gewinnmarge', value: '48%', icon: '💰' },
          { label: 'Wettbewerber eliminiert', value: '23', icon: '⚔️' },
          { label: 'Exec-Effizienz-Score', value: '99.1%', icon: '📊' },
        ],
      },
    },
    critical: {
      title: 'Der Preis des Erfolgs',
      subtitle: 'Was im Geschäftsbericht fehlt',
      consequences: {
        democracy: [
          {
            headline: 'Innovations-Stagnation',
            text: 'Jede Produktentscheidung erfordert Stakeholder-Abstimmung. Drei Konkurrenten haben NexaTech bei KI-Durchbrüchen überholt.',
            stat: 'Produktentwicklungszeit: +180% seit 2028',
          },
          {
            headline: 'Transparenz als Waffe',
            text: 'Offene Algorithmen werden von Wettbewerbern kopiert. Die ethische Offenheit wurde zum strategischen Nachteil.',
            stat: '7 Patente von Konkurrenten "inspiriert" durch Open-Source',
          },
        ],
        techno: [
          {
            headline: 'Menschliche Obsoleszenz',
            text: 'Automatisierung hat 60% der Belegschaft überflüssig gemacht. Die verbliebenen Mitarbeiter sind austauschbar.',
            stat: 'Personalabbau: 4.200 Stellen seit 2032',
          },
          {
            headline: 'Kontrollverlust',
            text: 'Die KI-Systeme sind so komplex, dass niemand mehr versteht, warum sie bestimmte Entscheidungen treffen.',
            stat: '38% der KI-Entscheidungen sind nicht mehr nachvollziehbar',
          },
        ],
        dark: [
          {
            headline: 'Toxische Kultur',
            text: 'Die Fluktuation liegt bei 45% pro Jahr. Burnout ist Standard. Wer nicht performt, wird ersetzt – ohne Diskussion.',
            stat: '3 ehemalige Mitarbeiter verklagen NexaTech wegen "algorithmischer Diskriminierung"',
          },
          {
            headline: 'Regulatorischer Gegenwind',
            text: 'Die EU hat ein Verfahren gegen NexaTech eingeleitet. Kunden in 12 Ländern boykottieren die Produkte.',
            stat: 'Marktverbot in 4 Ländern, Bußgelder: €2.3 Mrd.',
          },
        ],
      },
    },
  },
};

export function getFutureData(role, decisions) {
  const counts = { democracy: 0, techno: 0, dark: 0 };
  decisions.forEach((d) => counts[d]++);

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0][0];
  const secondary = sorted[1][0];

  const roleData = FUTURE_DATA[role];

  const positiveStats = [
    ...roleData.positive.stats[dominant].slice(0, 2),
    ...roleData.positive.stats[secondary].slice(0, 1),
    roleData.positive.stats[sorted[2][0]][0],
  ];

  const criticalConsequences = [
    roleData.critical.consequences[dominant][0],
    roleData.critical.consequences[secondary]?.[0] ||
      roleData.critical.consequences[dominant][1],
  ];

  return {
    positive: {
      ...roleData.positive,
      stats: positiveStats,
    },
    critical: {
      ...roleData.critical,
      consequences: criticalConsequences,
    },
    dominant,
    secondary,
  };
}
