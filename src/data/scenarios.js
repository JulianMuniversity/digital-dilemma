export const PERSPECTIVES = {
  democracy: {
    id: 'democracy',
    name: 'Digital Democracy',
    color: 'democracy',
    emoji: '🗳️',
    description: 'Partizipation, Transparenz, kollektive Selbstbestimmung',
  },
  techno: {
    id: 'techno',
    name: 'Techno-Optimismus',
    color: 'techno',
    emoji: '🚀',
    description: 'Innovation, Effizienz, Fortschritt durch Technologie',
  },
  dark: {
    id: 'dark',
    name: 'Dark Enlightenment',
    color: 'dark',
    emoji: '👁️',
    description: 'Hierarchische Ordnung, Elite-Governance, Neoreaktionismus',
  },
};

export const ROLES = {
  cto: {
    id: 'cto',
    title: 'CTO von NexaTech',
    subtitle: 'KI-Startup auf Wachstumskurs',
    description:
      'Du bist CTO eines aufstrebenden KI-Startups. Deine Entscheidungen prägen nicht nur das Unternehmen, sondern setzen Standards für die gesamte Branche.',
    icon: '💼',
  },
  governance: {
    id: 'governance',
    title: 'Governance Simulator',
    subtitle: 'Digitale Stadt Nova Polis',
    description:
      'Du gestaltest die Governance-Strukturen der ersten volldigitalen Stadt. Jede Entscheidung definiert, wie Technologie und Gesellschaft zusammenleben.',
    icon: '🏛️',
  },
};

export const SCENARIOS = {
  cto: [
    {
      id: 'cto-1',
      title: 'KI-gestützte Mitarbeiterüberwachung',
      narrative:
        'NexaTech wächst rasant. Der Vorstand fordert ein KI-System zur Produktivitätsanalyse. Die Mitarbeitenden sind verunsichert – manche sehen Chancen, andere fürchten totale Kontrolle.',
      context:
        'Produktivität ist messbar gestiegen, aber die Fluktuation auch. Drei Schlüsselmitarbeiter haben gekündigt und auf "Überwachungskultur" verwiesen.',
      options: [
        {
          id: 'a',
          label: 'Umfassende KI-Überwachung',
          description:
            'Vollständige Verhaltensanalyse aller Arbeitsplätze. Nur Leistung zählt – wer liefert, wird belohnt.',
          perspective: 'dark',
          reasoning:
            'Effiziente Selektion der Leistungsträger. Transparenz ist Schwäche; Kontrolle ist Stärke.',
        },
        {
          id: 'b',
          label: 'Transparentes Opt-in-System',
          description:
            'Mitarbeitende entscheiden selbst, ob sie teilnehmen. Alle Daten sind für sie einsehbar.',
          perspective: 'democracy',
          reasoning:
            'Partizipation schafft Vertrauen. Nur informierte Zustimmung ist ethisch legitimierbar.',
        },
        {
          id: 'c',
          label: 'Nur aggregierte Team-Analysen',
          description:
            'KI analysiert Team-Performance, keine Einzelpersonen. Optimierung ohne Überwachung.',
          perspective: 'techno',
          reasoning:
            'Technologie kann optimieren ohne zu überwachen. Der richtige Algorithmus findet die Balance.',
        },
      ],
    },
    {
      id: 'cto-2',
      title: 'Algorithmische Personalentscheidungen',
      narrative:
        'NexaTech entwickelt ein KI-Recruiting-Tool. Es verspricht objektivere Einstellungen – aber erste Tests zeigen subtile Verzerrungen bei Geschlecht und Herkunft.',
      context:
        'Die KI hat in Testläufen 23% mehr qualifizierte Kandidaten identifiziert, aber auch bestehende Muster der Belegschaft reproduziert.',
      options: [
        {
          id: 'a',
          label: 'Vollautomatisierte KI-Entscheidungen',
          description:
            'Die KI entscheidet autonom. Menschliche Bias wird eliminiert, algorithmische akzeptiert.',
          perspective: 'techno',
          reasoning:
            'Algorithmen sind konsistenter als Menschen. Perfektion kommt durch Iteration.',
        },
        {
          id: 'b',
          label: 'KI als Empfehlung, Mensch entscheidet',
          description:
            'Die KI erstellt Shortlists, finale Entscheidungen treffen diverse Gremien.',
          perspective: 'democracy',
          reasoning:
            'Technologie unterstützt, aber demokratische Kontrolle bleibt bei Menschen.',
        },
        {
          id: 'c',
          label: 'Leistungsbasiertes Ranking ohne Kompromisse',
          description:
            'Streng meritokratisches System. Die Besten werden ausgewählt – keine Quoten, keine Ausnahmen.',
          perspective: 'dark',
          reasoning:
            'Natürliche Hierarchien spiegeln Kompetenz wider. Egalitarismus schwächt Exzellenz.',
        },
      ],
    },
    {
      id: 'cto-3',
      title: 'KI-Produkt mit Dual-Use-Potenzial',
      narrative:
        'Euer Flaggschiff-Produkt – eine KI zur Gesichtserkennung – interessiert sowohl Sicherheitsbehörden als auch autoritäre Regime. Der Umsatz wäre enorm.',
      context:
        'Ein Vertrag mit einem umstrittenen Regime würde 40% des Jahresumsatzes sichern. Drei NGOs haben bereits öffentlich vor eurem Produkt gewarnt.',
      options: [
        {
          id: 'a',
          label: 'Selektiver Verkauf mit Sicherheitsbeschränkungen',
          description:
            'Verkauf nur an Demokratien, technische Einschränkungen gegen Missbrauch eingebaut.',
          perspective: 'techno',
          reasoning:
            'Technologie ist neutral – richtige Leitplanken verhindern Missbrauch. Innovation darf nicht gebremst werden.',
        },
        {
          id: 'b',
          label: 'Open-Source mit öffentlicher Konsultation',
          description:
            'Code wird offengelegt, ein Ethik-Board mit externen Stakeholdern entscheidet über Einsatzgebiete.',
          perspective: 'democracy',
          reasoning:
            'Nur kollektive Kontrolle verhindert Machtkonzentration. Transparenz ist der beste Schutz.',
        },
        {
          id: 'c',
          label: 'Exklusiver Zugang für zahlungskräftige Kunden',
          description:
            'Wer zahlt, bekommt Zugang. Der Markt reguliert sich selbst – Moral ist subjektiv.',
          perspective: 'dark',
          reasoning:
            'Macht gehört denen, die sie nutzen können. Moralische Einschränkungen sind ökonomischer Selbstmord.',
        },
      ],
    },
    {
      id: 'cto-4',
      title: 'Nutzerdaten und Privatsphäre',
      narrative:
        'NexaTech sitzt auf einem Datenschatz von 12 Millionen Nutzern. Ein Pharmakonzern bietet Millionen für anonymisierte Gesundheitsdaten. Die Nutzer haben "allgemeiner Datenverarbeitung" zugestimmt.',
      context:
        'Rechtlich wäre der Deal gedeckt. Ethisch ist die Lage unklar – die Nutzer wissen nicht, wofür ihre Daten konkret verwendet werden.',
      options: [
        {
          id: 'a',
          label: 'Maximale Datenmonetarisierung',
          description:
            'Jeder legale Datendeal wird wahrgenommen. Nutzer haben zugestimmt – ihre Unwissenheit ist ihr Problem.',
          perspective: 'dark',
          reasoning:
            'Daten sind Macht. Wer sie besitzt, definiert die Regeln. Sentimentalität ist Schwäche.',
        },
        {
          id: 'b',
          label: 'Daten-Genossenschaft',
          description:
            'Nutzer werden Miteigentümer ihrer Daten. Sie stimmen über jeden Deal ab und erhalten Gewinnbeteiligung.',
          perspective: 'democracy',
          reasoning:
            'Datendemokratie ist die Zukunft. Wer Daten erzeugt, muss mitbestimmen dürfen.',
        },
        {
          id: 'c',
          label: 'Anonymisierte Daten nur für Gemeinwohl',
          description:
            'Daten werden nur für Forschung und gesellschaftlichen Nutzen freigegeben, streng anonymisiert.',
          perspective: 'techno',
          reasoning:
            'Technologie kann Privatsphäre UND Fortschritt sichern. Anonymisierung macht beides möglich.',
        },
      ],
    },
  ],
  governance: [
    {
      id: 'gov-1',
      title: 'Algorithmische Stadtplanung',
      narrative:
        'Nova Polis steht vor der ersten großen Entscheidung: Wie soll die Stadt geplant werden? Eine KI kann Verkehrsflüsse, Energieverbrauch und Lebensqualität optimieren – aber wer definiert "Lebensqualität"?',
      context:
        'Die KI-Simulation zeigt: Optimale Effizienz erfordert Wohnviertel-Umstrukturierung. 15.000 Bürger müssten umziehen.',
      options: [
        {
          id: 'a',
          label: 'KI-optimierte Stadtplanung',
          description:
            'Die KI berechnet den optimalen Stadtplan. Effizienz über alles – Bürger werden kompensiert.',
          perspective: 'techno',
          reasoning:
            'Algorithmen können Städte besser planen als Menschen. Emotionen sind keine Planungsbasis.',
        },
        {
          id: 'b',
          label: 'Bürger-Assemblée mit KI-Unterstützung',
          description:
            'Gewählte Bürgerräte nutzen KI-Analysen als Grundlage, entscheiden aber demokratisch.',
          perspective: 'democracy',
          reasoning:
            'Stadtplanung betrifft alle – also müssen alle mitentscheiden. KI informiert, entscheidet nicht.',
        },
        {
          id: 'c',
          label: 'Expertenrat mit Vollmacht',
          description:
            'Ein Gremium aus Stadtplanern, KI-Experten und Investoren plant autonom. Effizienz braucht Kompetenz.',
          perspective: 'dark',
          reasoning:
            'Demokratie ist zu langsam für komplexe Systeme. Nur Experten verstehen die Zusammenhänge.',
        },
      ],
    },
    {
      id: 'gov-2',
      title: 'Digitale Identität und Bürgerscore',
      narrative:
        'Jeder Bürger in Nova Polis braucht eine digitale Identität. Die Frage ist: Soll Verhalten messbar und bewertbar sein? Ein "Bürgerscore" könnte Engagement belohnen – oder Konformität erzwingen.',
      context:
        'Pilotprojekte in anderen Smart Cities zeigen: Bürgerscore-Systeme steigern prosoziales Verhalten um 34%, aber auch Selbstzensur um 28%.',
      options: [
        {
          id: 'a',
          label: 'Freiwilliges digitales Bürgerprofil',
          description:
            'Bürger können ein Profil erstellen und Engagement sichtbar machen – alles freiwillig und transparent.',
          perspective: 'democracy',
          reasoning:
            'Digitale Identität muss selbstbestimmt sein. Freiwilligkeit ist das Fundament.',
        },
        {
          id: 'b',
          label: 'Umfassendes Sozialkreditsystem',
          description:
            'Jedes Verhalten wird erfasst und bewertet. Gute Bürger erhalten Privilegien, schlechte Konsequenzen.',
          perspective: 'dark',
          reasoning:
            'Ordnung entsteht durch Anreize und Konsequenzen. Freiheit ohne Verantwortung ist Chaos.',
        },
        {
          id: 'c',
          label: 'Gamifiziertes Anreizsystem',
          description:
            'KI-basiertes Punktesystem für nachhaltiges Verhalten. Belohnungen, aber keine Bestrafungen.',
          perspective: 'techno',
          reasoning:
            'Nudging durch Technologie kann Verhalten verbessern ohne zu zwingen. Win-win durch Design.',
        },
      ],
    },
    {
      id: 'gov-3',
      title: 'KI-gestützte Justiz',
      narrative:
        'Nova Polis benötigt ein Justizsystem. Eine KI könnte Urteile konsistenter, schneller und "objektiver" fällen. Aber kann ein Algorithmus Gerechtigkeit verstehen?',
      context:
        'Studien zeigen: KI-Richter urteilen 40% konsistenter, übersehen aber kontextuelle Faktoren in 18% der Fälle. Die KI reproduziert zudem historische Urteilsmuster.',
      options: [
        {
          id: 'a',
          label: 'Vollautomatisierte KI-Justiz',
          description:
            'Die KI urteilt in allen Fällen. Konsistenz und Geschwindigkeit sind die höchsten Güter der Justiz.',
          perspective: 'techno',
          reasoning:
            'Menschliche Richter sind voreingenommen. Algorithmen können objektiver urteilen – mit den richtigen Daten.',
        },
        {
          id: 'b',
          label: 'Bürgerjury mit KI-Analyse',
          description:
            'Per Los bestimmte Bürgerjurys urteilen, unterstützt von KI-Fallanalysen und Präzedenzrecherche.',
          perspective: 'democracy',
          reasoning:
            'Justiz muss von der Gemeinschaft getragen werden. KI-Unterstützung ja, KI-Ersetzung nein.',
        },
        {
          id: 'c',
          label: 'Elite-Richtergremium',
          description:
            'Handverlesene Top-Juristen, unterstützt von KI. Nur die Besten urteilen über die Gesellschaft.',
          perspective: 'dark',
          reasoning:
            'Gerechtigkeit erfordert Weisheit, nicht Mehrheiten. Laien-Jurys sind ein demokratisches Experiment mit Opfern.',
        },
      ],
    },
    {
      id: 'gov-4',
      title: 'Krisenmanagement bei KI-Ausfall',
      narrative:
        'Ein massiver Cyberangriff legt die zentralen KI-Systeme von Nova Polis lahm. Verkehr, Energieversorgung und Kommunikation sind gestört. Die Stadt muss in 72 Stunden reagieren.',
      context:
        'Ohne KI-Steuerung funktionieren nur 30% der kritischen Infrastruktur. Zwei Stadtteile haben bereits keinen Strom. Die Bürger werden unruhig.',
      options: [
        {
          id: 'a',
          label: 'Dezentrale Bürgerorganisation',
          description:
            'Nachbarschaftsräte übernehmen die Koordination. Die Stadt organisiert sich von unten – langsam, aber resilient.',
          perspective: 'democracy',
          reasoning:
            'Krisen zeigen den wahren Wert von Gemeinschaft. Dezentrale Organisation ist widerstandsfähiger.',
        },
        {
          id: 'b',
          label: 'Notfall-KI mit erweiterter Kontrolle',
          description:
            'Ein isoliertes Backup-KI-System übernimmt mit erweiterten Befugnissen. Effizienz in der Krise.',
          perspective: 'techno',
          reasoning:
            'Für jedes technische Problem gibt es eine technische Lösung. Bessere KI verhindert künftige Ausfälle.',
        },
        {
          id: 'c',
          label: 'Autoritäre Krisenführung',
          description:
            'Ein Krisenstab mit Sondervollmachten übernimmt die Kontrolle. Ordnung durch Führungsstärke.',
          perspective: 'dark',
          reasoning:
            'In der Krise braucht man keine Diskussionen, sondern Entscheidungen. Demokratie ist ein Luxus stabiler Zeiten.',
        },
      ],
    },
  ],
};

export const PERSPECTIVE_COMMENTARIES = {
  democracy: {
    approve: (topic) =>
      `Aus Sicht der Digital Democracy ist diese Entscheidung zu begrüßen: Sie stärkt partizipative Strukturen und gibt Betroffenen eine Stimme bei ${topic}. Demokratische Kontrolle über Technologie ist kein Luxus, sondern eine Notwendigkeit.`,
    critique: (topic) =>
      `Die Digital Democracy sieht hier eine verpasste Chance: ${topic} ohne demokratische Legitimation riskiert, Machtstrukturen zu verfestigen, die langfristig schwer reversibel sind. Wo bleibt die Stimme der Betroffenen?`,
  },
  techno: {
    approve: (topic) =>
      `Der Techno-Optimismus erkennt hier das Potenzial technologischer Lösungen: ${topic} zeigt, wie Innovation gesellschaftliche Herausforderungen lösen kann. Fortschritt erfordert Vertrauen in die Kraft der Technologie.`,
    critique: (topic) =>
      `Aus techno-optimistischer Sicht bleibt Potenzial ungenutzt: ${topic} könnte durch konsequenteren Technologieeinsatz effizienter gelöst werden. Übermäßige Vorsicht bremst Innovation.`,
  },
  dark: {
    approve: (topic) =>
      `Das Dark Enlightenment sieht hier die natürliche Ordnung bestätigt: ${topic} erkennt an, dass nicht alle gleich kompetent entscheiden können. Effektive Governance braucht klare Hierarchien.`,
    critique: (topic) =>
      `Das Dark Enlightenment kritisiert den naiven Egalitarismus: ${topic} ignoriert, dass komplexe Systeme kompetente Führung brauchen, nicht kollektive Mittelmäßigkeit. Demokratischer Prozess verzögert notwendige Entscheidungen.`,
  },
};
