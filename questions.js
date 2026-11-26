/**
 * BASE DE DONNÉES DES QUESTIONS — BATHYSCAPHE
 * --------------------------------------------------------------------------
 * Paliers de rareté simulée (score 1 à 6) :
 * 1 = Courante (+100 m)
 * 2 = Peu courante (+250 m)
 * 3 = Rare (+450 m)
 * 4 = Très rare (+700 m)
 * 5 = Rarissime (+1 000 m)
 * 6 = Exceptionnelle (+1 400 m)
 */

const RARITY_TIERS = {
  1: { name: "Courante", meters: 100, css: "r-courante" },
  2: { name: "Peu courante", meters: 250, css: "r-peu-courante" },
  3: { name: "Rare", meters: 450, css: "r-rare" },
  4: { name: "Très rare", meters: 700, css: "r-tres-rare" },
  5: { name: "Rarissime", meters: 1000, css: "r-rarissime" },
  6: { name: "Exceptionnelle", meters: 1400, css: "r-exceptionnelle" }
};

const QUESTIONS_DB = [
  // ==================== HISTOIRE ====================
  {
    id: "h01",
    theme: "Histoire",
    prompt: "Cite un roi de France appartenant à la dynastie des Capétiens directs (987–1328).",
    explanation: "La lignée des Capétiens directs commence avec Hugues Capet en 987 et s'achève avec Charles IV le Bel en 1328.",
    answers: [
      { label: "Hugues Capet", rarity: 1, aliases: ["capet"] },
      { label: "Saint Louis", rarity: 1, aliases: ["louis ix", "louis 9"] },
      { label: "Philippe Auguste", rarity: 2, aliases: ["philippe ii", "philippe 2"] },
      { label: "Philippe le Bel", rarity: 2, aliases: ["philippe iv", "philippe 4"] },
      { label: "Robert II le Pieux", rarity: 4, aliases: ["robert ii", "robert 2", "robert le pieux"] },
      { label: "Louis VI le Gros", rarity: 4, aliases: ["louis vi", "louis 6", "louis le gros"] },
      { label: "Philippe Ier", rarity: 5, aliases: ["philippe 1", "philippe 1er"] },
      { label: "Louis X le Hutin", rarity: 5, aliases: ["louis x", "louis 10", "louis le hutin"] },
      { label: "Jean Ier le Posthume", rarity: 6, aliases: ["jean ier", "jean 1er", "jean le posthume"] },
      { label: "Charles IV le Bel", rarity: 5, aliases: ["charles iv", "charles 4"] }
    ]
  },
  {
    id: "h02",
    theme: "Histoire",
    prompt: "Cite une des sept merveilles du monde antique.",
    explanation: "Seule la pyramide de Khéops à Gizeh est encore debout aujourd'hui parmi les sept merveilles antiques.",
    answers: [
      { label: "La pyramide de Khéops", rarity: 1, aliases: ["pyramide de gizeh", "grande pyramide", "pyramide de kheops", "pyramides d'egypte"] },
      { label: "Les jardins suspendus de Babylone", rarity: 2, aliases: ["jardins de babylone", "jardins suspendus"] },
      { label: "Le phare d'Alexandrie", rarity: 2, aliases: ["phare alexandrie"] },
      { label: "Le colosse de Rhodes", rarity: 3, aliases: ["colosse rhodes"] },
      { label: "La statue de Zeus à Olympie", rarity: 4, aliases: ["statue de zeus", "zeus olympie"] },
      { label: "Le temple d'Artémis à Éphèse", rarity: 5, aliases: ["temple d'artemis", "temple artemis ephese"] },
      { label: "Le mausolée d'Halicarnasse", rarity: 6, aliases: ["mausolee halicarnasse", "tombeau de mausole"] }
    ]
  },
  {
    id: "h03",
    theme: "Histoire",
    prompt: "Cite un maréchal de France nommé durant la Première Guerre mondiale.",
    explanation: "Huit généraux reçurent la dignité de maréchal de France au titre de la Grande Guerre, dont Foch, Joffre et Pétain.",
    answers: [
      { label: "Ferdinand Foch", rarity: 1, aliases: ["foch"] },
      { label: "Joseph Joffre", rarity: 2, aliases: ["joffre"] },
      { label: "Philippe Pétain", rarity: 1, aliases: ["petain"] },
      { label: "Louis Franchet d'Espèrey", rarity: 4, aliases: ["franchet d'esperey", "esperey"] },
      { label: "Hubert Lyautey", rarity: 3, aliases: ["lyautey"] },
      { label: "Joseph Gallieni", rarity: 3, aliases: ["gallieni"] },
      { label: "Émile Fayolle", rarity: 5, aliases: ["fayolle"] },
      { label: "Michel Maunoury", rarity: 6, aliases: ["maunoury"] }
    ]
  },
  {
    id: "h04",
    theme: "Histoire",
    prompt: "Cite une civilisation précolombienne d'Amérique.",
    explanation: "Les Mayas, Aztèques et Incas sont les plus célèbres, mais les Olmèques ou les Toltèques les ont précédés.",
    answers: [
      { label: "Les Mayas", rarity: 1, aliases: ["maya"] },
      { label: "Les Aztèques", rarity: 1, aliases: ["azteque"] },
      { label: "Les Incas", rarity: 1, aliases: ["inca"] },
      { label: "Les Olmèques", rarity: 3, aliases: ["olmeque"] },
      { label: "Les Toltèques", rarity: 4, aliases: ["tolteque"] },
      { label: "Les Zapotèques", rarity: 5, aliases: ["zapoteque"] },
      { label: "Les Mochicas", rarity: 6, aliases: ["moche", "mochica"] },
      { label: "Les Chibchas", rarity: 6, aliases: ["muiscas", "chibcha"] }
    ]
  },
  {
    id: "h05",
    theme: "Histoire",
    prompt: "Donne le nom d'un empereur romain de la dynastie des Julio-Claudiens.",
    explanation: "Les cinq empereurs julio-claudiens régnèrent de 27 av. J.-C. à 68 apr. J.-C. : Auguste, Tibère, Caligula, Claude et Néron.",
    answers: [
      { label: "Auguste", rarity: 1, aliases: ["octave", "octavien"] },
      { label: "Néron", rarity: 1, aliases: ["neron"] },
      { label: "Caligula", rarity: 2, aliases: [] },
      { label: "Tibère", rarity: 3, aliases: ["tibere"] },
      { label: "Claude", rarity: 4, aliases: ["claudius"] }
    ]
  },
  {
    id: "h06",
    theme: "Histoire",
    prompt: "Cite un navigateur européen ayant réalisé un grand voyage d'exploration aux XVe ou XVIe siècles.",
    explanation: "Ces grandes expéditions maritimes ont relié l'Europe, l'Amérique, l'Afrique et l'Asie.",
    answers: [
      { label: "Christophe Colomb", rarity: 1, aliases: ["colomb"] },
      { label: "Fernand de Magellan", rarity: 2, aliases: ["magellan"] },
      { label: "Vasco de Gama", rarity: 2, aliases: ["vasco da gama"] },
      { label: "Jacques Cartier", rarity: 2, aliases: ["cartier"] },
      { label: "Amerigo Vespucci", rarity: 3, aliases: ["vespucci"] },
      { label: "Bartolomeu Dias", rarity: 4, aliases: ["bartholomeu dias", "dias"] },
      { label: "Francis Drake", rarity: 4, aliases: ["drake"] },
      { label: "Juan Sebastián Elcano", rarity: 5, aliases: ["elcano"] },
      { label: "Giovanni da Verrazzano", rarity: 6, aliases: ["verrazzano", "verrazano"] }
    ]
  },
  {
    id: "h07",
    theme: "Histoire",
    prompt: "Cite un président de la Ve République française.",
    explanation: "Huit présidents se sont succédé sous la Ve République depuis 1958.",
    answers: [
      { label: "Charles de Gaulle", rarity: 1, aliases: ["de gaulle", "gaulle"] },
      { label: "François Mitterrand", rarity: 1, aliases: ["mitterrand"] },
      { label: "Jacques Chirac", rarity: 1, aliases: ["chirac"] },
      { label: "Emmanuel Macron", rarity: 1, aliases: ["macron"] },
      { label: "Nicolas Sarkozy", rarity: 1, aliases: ["sarkozy"] },
      { label: "François Hollande", rarity: 1, aliases: ["hollande"] },
      { label: "Valéry Giscard d'Estaing", rarity: 2, aliases: ["giscard", "vge", "giscard d'estaing"] },
      { label: "Georges Pompidou", rarity: 2, aliases: ["pompidou"] }
    ]
  },
  {
    id: "h08",
    theme: "Histoire",
    prompt: "Cite une bataille célèbre remportée par Napoléon Bonaparte.",
    explanation: "Austerlitz (1805), Iéna (1806) ou Wagram (1809) figurent parmi ses plus grandes victoires tactiques.",
    answers: [
      { label: "Austerlitz", rarity: 1, aliases: ["bataille d'austerlitz"] },
      { label: "Marengo", rarity: 3, aliases: ["bataille de marengo"] },
      { label: "Iéna", rarity: 3, aliases: ["iena", "bataille d'iena"] },
      { label: "Wagram", rarity: 3, aliases: ["bataille de wagram"] },
      { label: "Rivoli", rarity: 4, aliases: ["bataille de rivoli"] },
      { label: "Friedland", rarity: 5, aliases: ["bataille de friedland"] },
      { label: "Pyramides", rarity: 4, aliases: ["bataille des pyramides"] },
      { label: "Lodi", rarity: 6, aliases: ["pont d'arcole", "arcole"] }
    ]
  },

  // ==================== GÉOGRAPHIE ====================
  {
    id: "g01",
    theme: "Géographie",
    prompt: "Cite un pays ayant une frontière terrestre avec la France métropolitaine.",
    explanation: "La France métropolitaine partage des frontières terrestres avec huit États européens.",
    answers: [
      { label: "Espagne", rarity: 1, aliases: [] },
      { label: "Italie", rarity: 1, aliases: [] },
      { label: "Belgique", rarity: 1, aliases: [] },
      { label: "Allemagne", rarity: 1, aliases: [] },
      { label: "Suisse", rarity: 1, aliases: [] },
      { label: "Luxembourg", rarity: 2, aliases: [] },
      { label: "Andorre", rarity: 3, aliases: [] },
      { label: "Monaco", rarity: 3, aliases: [] }
    ]
  },
  {
    id: "g02",
    theme: "Géographie",
    prompt: "Cite un fleuve français qui se jette directement dans la mer ou l'océan.",
    explanation: "La Loire, la Seine, le Rhône et la Garonne sont les quatre grands fleuves français, mais il en existe des dizaines de côtiers.",
    answers: [
      { label: "La Loire", rarity: 1, aliases: ["loire"] },
      { label: "La Seine", rarity: 1, aliases: ["seine"] },
      { label: "Le Rhône", rarity: 1, aliases: ["rhone"] },
      { label: "La Garonne", rarity: 1, aliases: ["garonne"] },
      { label: "La Somme", rarity: 3, aliases: ["somme"] },
      { label: "La Charente", rarity: 3, aliases: ["charente"] },
      { label: "L'Adour", rarity: 4, aliases: ["adour"] },
      { label: "La Vilaine", rarity: 4, aliases: ["vilaine"] },
      { label: "Le Var", rarity: 5, aliases: ["var"] },
      { label: "L'Aude", rarity: 5, aliases: ["aude"] },
      { label: "La Rance", rarity: 6, aliases: ["rance"] },
      { label: "La Canche", rarity: 6, aliases: ["canche"] }
    ]
  },
  {
    id: "g03",
    theme: "Géographie",
    prompt: "Cite un pays traversé par l'équateur.",
    explanation: "Treize pays sont traversés par la ligne de l'équateur, en Amérique du Sud, en Afrique et en Océanie.",
    answers: [
      { label: "Équateur", rarity: 1, aliases: ["equateur"] },
      { label: "Brésil", rarity: 1, aliases: ["bresil"] },
      { label: "Colombie", rarity: 2, aliases: [] },
      { label: "Kenya", rarity: 2, aliases: [] },
      { label: "Indonésie", rarity: 2, aliases: ["indonesie"] },
      { label: "Gabon", rarity: 3, aliases: [] },
      { label: "Ouganda", rarity: 3, aliases: [] },
      { label: "République démocratique du Congo", rarity: 3, aliases: ["rdc", "congo kinshasa"] },
      { label: "République du Congo", rarity: 4, aliases: ["congo brazzaville", "congo"] },
      { label: "Somalie", rarity: 4, aliases: [] },
      { label: "Maldives", rarity: 5, aliases: [] },
      { label: "Sao Tomé-et-Principe", rarity: 6, aliases: ["sao tome", "sao tome et principe"] },
      { label: "Kiribati", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "g04",
    theme: "Géographie",
    prompt: "Cite une île de la mer Méditerranée.",
    explanation: "La Sicile est la plus grande île méditerranéenne, suivie de la Sardaigne, de Chypre et de la Corse.",
    answers: [
      { label: "Corse", rarity: 1, aliases: ["la corse"] },
      { label: "Sicile", rarity: 1, aliases: ["la sicile"] },
      { label: "Sardaigne", rarity: 2, aliases: ["la sardaigne"] },
      { label: "Crète", rarity: 2, aliases: ["crete", "la crete"] },
      { label: "Chypre", rarity: 2, aliases: [] },
      { label: "Majorque", rarity: 2, aliases: ["mallorca"] },
      { label: "Ibiza", rarity: 2, aliases: [] },
      { label: "Malte", rarity: 3, aliases: [] },
      { label: "Minorque", rarity: 4, aliases: ["menorca"] },
      { label: "Rhodes", rarity: 4, aliases: [] },
      { label: "Elbe", rarity: 5, aliases: ["ile d'elbe"] },
      { label: "Djerba", rarity: 5, aliases: [] },
      { label: "Stromboli", rarity: 6, aliases: ["lipari"] }
    ]
  },
  {
    id: "g05",
    theme: "Géographie",
    prompt: "Cite une capitale européenne située au bord du Danube.",
    explanation: "Le Danube traverse quatre capitales : Vienne, Bratislava, Budapest et Belgrade.",
    answers: [
      { label: "Vienne", rarity: 1, aliases: [] },
      { label: "Budapest", rarity: 1, aliases: [] },
      { label: "Bratislava", rarity: 2, aliases: [] },
      { label: "Belgrade", rarity: 3, aliases: [] }
    ]
  },
  {
    id: "g06",
    theme: "Géographie",
    prompt: "Cite un désert chaud ou froid dans le monde.",
    explanation: "L'Antarctique est techniquement le plus grand désert du monde par sa faible pluviométrie, devant le Sahara.",
    answers: [
      { label: "Le Sahara", rarity: 1, aliases: ["sahara"] },
      { label: "Le désert de Gobi", rarity: 2, aliases: ["gobi"] },
      { label: "Le désert d'Atacama", rarity: 3, aliases: ["atacama"] },
      { label: "Le Kalahari", rarity: 3, aliases: ["kalahari"] },
      { label: "Le désert des Mojaves", rarity: 4, aliases: ["mojave", "mojaves"] },
      { label: "Le désert du Namib", rarity: 4, aliases: ["namib"] },
      { label: "Le Taklamakan", rarity: 5, aliases: ["taklamakan"] },
      { label: "Le Karakoum", rarity: 6, aliases: ["karakoum"] },
      { label: "L'Antarctique", rarity: 4, aliases: ["antarctique"] }
    ]
  },
  {
    id: "g07",
    theme: "Géographie",
    prompt: "Cite un département français d'outre-mer (DROM).",
    explanation: "La France compte cinq départements et régions d'outre-mer : Guadeloupe, Martinique, Guyane, La Réunion et Mayotte.",
    answers: [
      { label: "Guadeloupe", rarity: 1, aliases: ["la guadeloupe"] },
      { label: "Martinique", rarity: 1, aliases: ["la martinique"] },
      { label: "La Réunion", rarity: 1, aliases: ["reunion"] },
      { label: "Guyane", rarity: 2, aliases: ["la guyane", "guyane francaise"] },
      { label: "Mayotte", rarity: 3, aliases: [] }
    ]
  },
  {
    id: "g08",
    theme: "Géographie",
    prompt: "Cite un détroit maritime célèbre dans le monde.",
    explanation: "Les détroits sont des passages maritimes stratégiques reliant deux mers ou océans.",
    answers: [
      { label: "Détroit de Gibraltar", rarity: 1, aliases: ["gibraltar"] },
      { label: "Détroit du Pas de Calais", rarity: 2, aliases: ["pas de calais", "douvres"] },
      { label: "Détroit de Béring", rarity: 2, aliases: ["bering"] },
      { label: "Détroit d'Ormuz", rarity: 3, aliases: ["ormuz"] },
      { label: "Détroit de Magellan", rarity: 3, aliases: ["magellan"] },
      { label: "Détroit de Malacca", rarity: 4, aliases: ["malacca"] },
      { label: "Détroit du Bosphore", rarity: 3, aliases: ["bosphore"] },
      { label: "Détroit des Dardanelles", rarity: 5, aliases: ["dardanelles"] },
      { label: "Détroit de Bab-el-Mandeb", rarity: 6, aliases: ["bab el mandeb"] }
    ]
  },

  // ==================== SCIENCES ET NATURE ====================
  {
    id: "s01",
    theme: "Sciences et nature",
    prompt: "Cite une planète du Système solaire.",
    explanation: "Depuis 2006, le Système solaire compte officiellement huit planètes (Pluton étant classée planète naine).",
    answers: [
      { label: "Mars", rarity: 1, aliases: [] },
      { label: "Terre", rarity: 1, aliases: ["la terre"] },
      { label: "Jupiter", rarity: 1, aliases: [] },
      { label: "Saturne", rarity: 1, aliases: [] },
      { label: "Vénus", rarity: 1, aliases: ["venus"] },
      { label: "Mercure", rarity: 2, aliases: [] },
      { label: "Uranus", rarity: 2, aliases: [] },
      { label: "Neptune", rarity: 2, aliases: [] }
    ]
  },
  {
    id: "s02",
    theme: "Sciences et nature",
    prompt: "Cite un gaz noble (ou gaz rare) du tableau périodique.",
    explanation: "Les gaz nobles forment la colonne 18 du tableau périodique : hélium, néon, argon, krypton, xénon, radon et oganesson.",
    answers: [
      { label: "Hélium", rarity: 1, aliases: ["helium", "he"] },
      { label: "Néon", rarity: 1, aliases: ["neon", "ne"] },
      { label: "Argon", rarity: 2, aliases: ["ar"] },
      { label: "Krypton", rarity: 3, aliases: ["kr"] },
      { label: "Xénon", rarity: 4, aliases: ["xenon", "xe"] },
      { label: "Radon", rarity: 5, aliases: ["rn"] },
      { label: "Oganesson", rarity: 6, aliases: ["og"] }
    ]
  },
  {
    id: "s03",
    theme: "Sciences et nature",
    prompt: "Cite un os du corps humain.",
    explanation: "Le squelette humain adulte compte 206 os, du fémur (le plus long) jusqu'à l'étrier dans l'oreille (le plus petit).",
    answers: [
      { label: "Fémur", rarity: 1, aliases: ["femur"] },
      { label: "Tibia", rarity: 1, aliases: [] },
      { label: "Humérus", rarity: 2, aliases: ["humerus"] },
      { label: "Radius", rarity: 2, aliases: [] },
      { label: "Clavicule", rarity: 2, aliases: [] },
      { label: "Péroné / Fibula", rarity: 3, aliases: ["perone", "fibula"] },
      { label: "Cubitus / Ulna", rarity: 3, aliases: ["cubitus", "ulna"] },
      { label: "Omoplate / Scapula", rarity: 3, aliases: ["omoplate", "scapula"] },
      { label: "Sternum", rarity: 3, aliases: [] },
      { label: "Coccyx", rarity: 4, aliases: [] },
      { label: "Sacrum", rarity: 5, aliases: [] },
      { label: "Étrier", rarity: 5, aliases: ["etrier"] },
      { label: "Scaphoïde", rarity: 6, aliases: ["scaphoide"] },
      { label: "Os hyoïde", rarity: 6, aliases: ["hyoide"] }
    ]
  },
  {
    id: "s04",
    theme: "Sciences et nature",
    prompt: "Cite un mammifère marin.",
    explanation: "Les cétacés (baleines, dauphins), les pinnipèdes (phoques, morses) et les siréniens (lamantins) respirent tous à l'air libre.",
    answers: [
      { label: "Dauphin", rarity: 1, aliases: ["le dauphin"] },
      { label: "Baleine", rarity: 1, aliases: ["la baleine", "baleine bleue"] },
      { label: "Orque", rarity: 2, aliases: ["epaulard"] },
      { label: "Phoque", rarity: 2, aliases: [] },
      { label: "Otarie", rarity: 3, aliases: [] },
      { label: "Morse", rarity: 3, aliases: [] },
      { label: "Cachalot", rarity: 3, aliases: [] },
      { label: "Béluga", rarity: 4, aliases: ["beluga"] },
      { label: "Lamantin", rarity: 4, aliases: [] },
      { label: "Narval", rarity: 5, aliases: [] },
      { label: "Dugong", rarity: 6, aliases: [] },
      { label: "Marsouin", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "s05",
    theme: "Sciences et nature",
    prompt: "Cite une roche magmatique (volcanique ou plutonique).",
    explanation: "Le basalte refroidit vite en surface lors d'une éruption, tandis que le granite cristallise lentement en profondeur.",
    answers: [
      { label: "Basalte", rarity: 1, aliases: [] },
      { label: "Granite", rarity: 1, aliases: ["granit"] },
      { label: "Obsidienne", rarity: 2, aliases: [] },
      { label: "Pierre ponce", rarity: 3, aliases: ["ponce"] },
      { label: "Andésite", rarity: 4, aliases: ["andesite"] },
      { label: "Gabbro", rarity: 5, aliases: [] },
      { label: "Rhyolite", rarity: 6, aliases: [] },
      { label: "Péridotite", rarity: 5, aliases: ["peridotite"] }
    ]
  },
  {
    id: "s06",
    theme: "Sciences et nature",
    prompt: "Cite un satellite naturel (une lune) d'une planète du Système solaire.",
    explanation: "Outre notre Lune, Jupiter et Saturne possèdent chacune plus de 80 lunes connues.",
    answers: [
      { label: "La Lune", rarity: 1, aliases: ["lune"] },
      { label: "Titan", rarity: 2, aliases: [] },
      { label: "Europe", rarity: 2, aliases: ["europa"] },
      { label: "Io", rarity: 3, aliases: [] },
      { label: "Ganymède", rarity: 3, aliases: ["ganymede"] },
      { label: "Callisto", rarity: 4, aliases: [] },
      { label: "Phobos", rarity: 4, aliases: [] },
      { label: "Deimos", rarity: 5, aliases: [] },
      { label: "Encelade", rarity: 5, aliases: [] },
      { label: "Triton", rarity: 5, aliases: [] },
      { label: "Mimas", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "s07",
    theme: "Sciences et nature",
    prompt: "Cite une vitamine essentielle à l'organisme humain.",
    explanation: "Il existe 13 vitamines essentielles, réparties en vitamines liposolubles (A, D, E, K) et hydrosolubles (B et C).",
    answers: [
      { label: "Vitamine C", rarity: 1, aliases: ["c", "acide ascorbique"] },
      { label: "Vitamine D", rarity: 1, aliases: ["d"] },
      { label: "Vitamine A", rarity: 2, aliases: ["a", "retinol"] },
      { label: "Vitamine B12", rarity: 2, aliases: ["b12"] },
      { label: "Vitamine E", rarity: 3, aliases: ["e"] },
      { label: "Vitamine B6", rarity: 3, aliases: ["b6"] },
      { label: "Vitamine B9 / Acide folique", rarity: 4, aliases: ["b9", "acide folique", "folates"] },
      { label: "Vitamine K", rarity: 4, aliases: ["k"] },
      { label: "Vitamine B1 / Thiamine", rarity: 5, aliases: ["b1", "thiamine"] },
      { label: "Vitamine B8 / Biotine", rarity: 6, aliases: ["b8", "biotine"] }
    ]
  },
  {
    id: "s08",
    theme: "Sciences et nature",
    prompt: "Cite un type de nuage de la classification météorologique.",
    explanation: "La classification internationale distingue dix genres principaux de nuages selon leur altitude et leur forme.",
    answers: [
      { label: "Cumulus", rarity: 1, aliases: [] },
      { label: "Cumulonimbus", rarity: 1, aliases: [] },
      { label: "Cirrus", rarity: 2, aliases: [] },
      { label: "Stratus", rarity: 2, aliases: [] },
      { label: "Stratocumulus", rarity: 3, aliases: [] },
      { label: "Altocumulus", rarity: 4, aliases: [] },
      { label: "Cirrostratus", rarity: 5, aliases: [] },
      { label: "Nimbostratus", rarity: 5, aliases: [] },
      { label: "Cirrocumulus", rarity: 6, aliases: [] }
    ]
  },

  // ==================== ARTS ET LITTÉRATURE ====================
  {
    id: "a01",
    theme: "Arts et littérature",
    prompt: "Cite un roman écrit par Jules Verne.",
    explanation: "Jules Verne a publié plus de soixante romans dans sa célèbre série des « Voyages extraordinaires ».",
    answers: [
      { label: "Vingt Mille Lieues sous les mers", rarity: 1, aliases: ["20000 lieues sous les mers", "20 000 lieues sous les mers"] },
      { label: "Le Tour du monde en quatre-vingts jours", rarity: 1, aliases: ["le tour du monde en 80 jours", "tour du monde en 80 jours"] },
      { label: "Voyage au centre de la Terre", rarity: 1, aliases: [] },
      { label: "De la Terre à la Lune", rarity: 2, aliases: [] },
      { label: "L'Île mystérieuse", rarity: 2, aliases: ["ile mysterieuse"] },
      { label: "Michel Strogoff", rarity: 3, aliases: [] },
      { label: "Cinq Semaines en ballon", rarity: 4, aliases: ["5 semaines en ballon"] },
      { label: "Les Enfants du capitaine Grant", rarity: 4, aliases: [] },
      { label: "Mathias Sandorf", rarity: 6, aliases: [] },
      { label: "Le Château des Carpathes", rarity: 5, aliases: ["chateau des carpathes"] }
    ]
  },
  {
    id: "a02",
    theme: "Arts et littérature",
    prompt: "Cite un peintre associé au mouvement impressionniste.",
    explanation: "L'impressionnisme tire son nom du tableau « Impression, soleil levant » peint par Claude Monet en 1872.",
    answers: [
      { label: "Claude Monet", rarity: 1, aliases: ["monet"] },
      { label: "Auguste Renoir", rarity: 1, aliases: ["renoir", "pierre auguste renoir"] },
      { label: "Edgar Degas", rarity: 2, aliases: ["degas"] },
      { label: "Camille Pissarro", rarity: 3, aliases: ["pissarro"] },
      { label: "Berthe Morisot", rarity: 3, aliases: ["morisot"] },
      { label: "Alfred Sisley", rarity: 4, aliases: ["sisley"] },
      { label: "Gustave Caillebotte", rarity: 4, aliases: ["caillebotte"] },
      { label: "Mary Cassatt", rarity: 5, aliases: ["cassatt"] },
      { label: "Frédéric Bazille", rarity: 6, aliases: ["bazille"] }
    ]
  },
  {
    id: "a03",
    theme: "Arts et littérature",
    prompt: "Cite une pièce de théâtre écrite par Molière.",
    explanation: "Molière a écrit une trentaine de comédies entre 1645 et 1673.",
    answers: [
      { label: "L'Avare", rarity: 1, aliases: ["avare"] },
      { label: "Le Malade imaginaire", rarity: 1, aliases: ["malade imaginaire"] },
      { label: "Le Bourgeois gentilhomme", rarity: 1, aliases: ["bourgeois gentilhomme"] },
      { label: "Tartuffe", rarity: 2, aliases: ["le tartuffe"] },
      { label: "Les Fourberies de Scapin", rarity: 2, aliases: ["fourberies de scapin"] },
      { label: "Le Misanthrope", rarity: 3, aliases: ["misanthrope"] },
      { label: "Dom Juan", rarity: 3, aliases: ["don juan"] },
      { label: "Les Précieuses ridicules", rarity: 3, aliases: ["precieuses ridicules"] },
      { label: "L'École des femmes", rarity: 4, aliases: ["ecole des femmes"] },
      { label: "Les Femmes savantes", rarity: 4, aliases: ["femmes savantes"] },
      { label: "Amphitryon", rarity: 6, aliases: [] },
      { label: "George Dandin", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "a04",
    theme: "Arts et littérature",
    prompt: "Cite un personnage principal des « Misérables » de Victor Hugo.",
    explanation: "Publié en 1862, ce roman fresque suit le destin de Jean Valjean sur plusieurs décennies.",
    answers: [
      { label: "Jean Valjean", rarity: 1, aliases: ["valjean"] },
      { label: "Cosette", rarity: 1, aliases: [] },
      { label: "Javert", rarity: 2, aliases: ["inspecteur javert"] },
      { label: "Gavroche", rarity: 2, aliases: [] },
      { label: "Fantine", rarity: 3, aliases: [] },
      { label: "Thénardier", rarity: 3, aliases: ["thenardier", "les thenardier"] },
      { label: "Marius Pontmercy", rarity: 4, aliases: ["marius"] },
      { label: "Éponine", rarity: 4, aliases: ["eponine"] },
      { label: "Monseigneur Myriel", rarity: 6, aliases: ["myriel", "bienvenu myriel"] }
    ]
  },
  {
    id: "a05",
    theme: "Arts et littérature",
    prompt: "Cite un tableau célèbre exposé au musée du Louvre à Paris.",
    explanation: "Le Louvre abrite plus de 35 000 œuvres exposées, dont des chefs-d'œuvre de la Renaissance et du XIXe siècle.",
    answers: [
      { label: "La Joconde", rarity: 1, aliases: ["mona lisa", "joconde"] },
      { label: "La Liberté guidant le peuple", rarity: 1, aliases: ["liberte guidant le peuple"] },
      { label: "Le Radeau de la Méduse", rarity: 2, aliases: ["radeau de la meduse"] },
      { label: "Les Noces de Cana", rarity: 3, aliases: ["noces de cana"] },
      { label: "Le Sacre de Napoléon", rarity: 3, aliases: ["sacre de napoleon"] },
      { label: "La Dentellière", rarity: 5, aliases: ["dentelliere"] },
      { label: "Le Tricheur à l'as de carreau", rarity: 5, aliases: ["tricheur a l'as de carreau"] },
      { label: "La Belle Ferronnière", rarity: 6, aliases: ["belle ferronniere"] }
    ]
  },
  {
    id: "a06",
    theme: "Arts et littérature",
    prompt: "Cite un écrivain français ayant reçu le prix Nobel de littérature.",
    explanation: "La France est le pays qui compte le plus de lauréats du prix Nobel de littérature (16 lauréats).",
    answers: [
      { label: "Albert Camus", rarity: 1, aliases: ["camus"] },
      { label: "Jean-Paul Sartre", rarity: 1, aliases: ["sartre"] },
      { label: "Annie Ernaux", rarity: 2, aliases: ["ernaux"] },
      { label: "Patrick Modiano", rarity: 3, aliases: ["modiano"] },
      { label: "J.M.G. Le Clézio", rarity: 3, aliases: ["le clezio"] },
      { label: "André Gide", rarity: 4, aliases: ["gide"] },
      { label: "François Mauriac", rarity: 4, aliases: ["mauriac"] },
      { label: "Anatole France", rarity: 5, aliases: [] },
      { label: "Romain Rolland", rarity: 5, aliases: [] },
      { label: "Sully Prudhomme", rarity: 5, aliases: [] },
      { label: "Saint-John Perse", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "a07",
    theme: "Arts et littérature",
    prompt: "Cite une tragédie écrite par William Shakespeare.",
    explanation: "Hamlet, Macbeth, Othello et Roméo et Juliette comptent parmi ses tragédies les plus jouées au monde.",
    answers: [
      { label: "Roméo et Juliette", rarity: 1, aliases: ["romeo et juliette"] },
      { label: "Hamlet", rarity: 1, aliases: [] },
      { label: "Macbeth", rarity: 2, aliases: [] },
      { label: "Othello", rarity: 2, aliases: [] },
      { label: "Le Roi Lear", rarity: 3, aliases: ["roi lear", "king lear"] },
      { label: "Jules César", rarity: 4, aliases: ["jules cesar"] },
      { label: "Antoine et Cléopâtre", rarity: 5, aliases: ["antoine et cleopatre"] },
      { label: "Coriolan", rarity: 6, aliases: [] }
    ]
  },

  // ==================== CINÉMA ET TÉLÉVISION ====================
  {
    id: "c01",
    theme: "Cinéma et télévision",
    prompt: "Cite un film réalisé par Christopher Nolan.",
    explanation: "Christopher Nolan s'est illustré par ses récits complexes jouant souvent avec la perception du temps.",
    answers: [
      { label: "Inception", rarity: 1, aliases: [] },
      { label: "Interstellar", rarity: 1, aliases: [] },
      { label: "Oppenheimer", rarity: 1, aliases: [] },
      { label: "The Dark Knight", rarity: 1, aliases: ["batman the dark knight", "dark knight"] },
      { label: "Tenet", rarity: 2, aliases: [] },
      { label: "Dunkerque", rarity: 2, aliases: ["dunkirk"] },
      { label: "Memento", rarity: 3, aliases: [] },
      { label: "Le Prestige", rarity: 3, aliases: ["the prestige"] },
      { label: "Insomnia", rarity: 5, aliases: [] },
      { label: "Following", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "c02",
    theme: "Cinéma et télévision",
    prompt: "Cite un long-métrage d'animation produit par le Studio Ghibli.",
    explanation: "Fondé en 1985 par Hayao Miyazaki et Isao Takahata, le Studio Ghibli est une référence mondiale de l'animation.",
    answers: [
      { label: "Le Voyage de Chihiro", rarity: 1, aliases: ["chihiro", "voyage de chihiro"] },
      { label: "Mon voisin Totoro", rarity: 1, aliases: ["totoro"] },
      { label: "Princesse Mononoké", rarity: 2, aliases: ["mononoke", "princesse mononoke"] },
      { label: "Le Château ambulant", rarity: 2, aliases: ["chateau ambulant"] },
      { label: "Le Tombeau des lucioles", rarity: 3, aliases: ["tombeau des lucioles"] },
      { label: "Ponyo sur la falaise", rarity: 3, aliases: ["ponyo"] },
      { label: "Kiki la petite sorcière", rarity: 3, aliases: ["kiki"] },
      { label: "Porco Rosso", rarity: 4, aliases: [] },
      { label: "Le Château dans le ciel", rarity: 4, aliases: ["chateau dans le ciel"] },
      { label: "Nausicaä de la Vallée du Vent", rarity: 5, aliases: ["nausicaa"] },
      { label: "Arrietty", rarity: 5, aliases: [] },
      { label: "Le Conte de la princesse Kaguya", rarity: 6, aliases: ["princesse kaguya"] }
    ]
  },
  {
    id: "c03",
    theme: "Cinéma et télévision",
    prompt: "Cite un acteur ayant incarné James Bond au cinéma dans un film officiel.",
    explanation: "Six acteurs ont officiellement endossé le rôle de l'agent 007 produits par Eon Productions depuis 1962.",
    answers: [
      { label: "Daniel Craig", rarity: 1, aliases: ["craig"] },
      { label: "Sean Connery", rarity: 1, aliases: ["connery"] },
      { label: "Pierce Brosnan", rarity: 2, aliases: ["brosnan"] },
      { label: "Roger Moore", rarity: 2, aliases: ["moore"] },
      { label: "Timothy Dalton", rarity: 4, aliases: ["dalton"] },
      { label: "George Lazenby", rarity: 5, aliases: ["lazenby"] }
    ]
  },
  {
    id: "c04",
    theme: "Cinéma et télévision",
    prompt: "Cite un film français ayant dépassé les 10 millions d'entrées en France.",
    explanation: "« Bienvenue chez les Ch'tis » (20,4 millions) et « Intouchables » (19,4 millions) dominent le box-office français.",
    answers: [
      { label: "Bienvenue chez les Ch'tis", rarity: 1, aliases: ["les chtis", "bienvenue chez les chtis"] },
      { label: "Intouchables", rarity: 1, aliases: [] },
      { label: "La Grande Vadrouille", rarity: 2, aliases: ["grande vadrouille"] },
      { label: "Astérix et Obélix : Mission Cléopâtre", rarity: 2, aliases: ["mission cleopatre", "asterix mission cleopatre"] },
      { label: "Les Visiteurs", rarity: 2, aliases: [] },
      { label: "Qu'est-ce qu'on a fait au Bon Dieu ?", rarity: 3, aliases: ["qu est ce qu on a fait au bon dieu"] },
      { label: "Le Dîner de cons", rarity: 3, aliases: ["diner de cons"] },
      { label: "Un p'tit truc en plus", rarity: 3, aliases: ["un petit truc en plus"] },
      { label: "Le Petit Monde de don Camillo", rarity: 5, aliases: ["don camillo"] },
      { label: "Les Bronzés 3", rarity: 4, aliases: ["les bronzes 3"] }
    ]
  },
  {
    id: "c05",
    theme: "Cinéma et télévision",
    prompt: "Cite un réalisateur ayant remporté deux fois la Palme d'or à Cannes.",
    explanation: "Seuls quelques cinéastes forment le club très fermé des doubles lauréats de la Palme d'or.",
    answers: [
      { label: "Ken Loach", rarity: 2, aliases: ["loach"] },
      { label: "Michael Haneke", rarity: 3, aliases: ["haneke"] },
      { label: "Francis Ford Coppola", rarity: 2, aliases: ["coppola"] },
      { label: "Frères Dardenne", rarity: 3, aliases: ["dardenne", "luc et jean pierre dardenne"] },
      { label: "Emir Kusturica", rarity: 4, aliases: ["kusturica"] },
      { label: "Ruben Östlund", rarity: 4, aliases: ["ostlund"] },
      { label: "Shohei Imamura", rarity: 5, aliases: ["imamura"] },
      { label: "Bille August", rarity: 6, aliases: [] },
      { label: "Alf Sjöberg", rarity: 6, aliases: ["sjoberg"] }
    ]
  },
  {
    id: "c06",
    theme: "Cinéma et télévision",
    prompt: "Cite un personnage principal de la série télévisée « Friends ».",
    explanation: "Les six amis new-yorkais ont marqué dix saisons de télévision entre 1994 et 2004.",
    answers: [
      { label: "Rachel Green", rarity: 1, aliases: ["rachel"] },
      { label: "Ross Geller", rarity: 1, aliases: ["ross"] },
      { label: "Monica Geller", rarity: 1, aliases: ["monica"] },
      { label: "Chandler Bing", rarity: 1, aliases: ["chandler"] },
      { label: "Joey Tribbiani", rarity: 1, aliases: ["joey"] },
      { label: "Phoebe Buffay", rarity: 2, aliases: ["phoebe"] }
    ]
  },
  {
    id: "c07",
    theme: "Cinéma et télévision",
    prompt: "Cite un film réalisé par Steven Spielberg.",
    explanation: "Steven Spielberg est l'un des cinéastes les plus influents d'Hollywood, du film d'aventure au drame historique.",
    answers: [
      { label: "Jurassic Park", rarity: 1, aliases: [] },
      { label: "E.T., l'extra-terrestre", rarity: 1, aliases: ["et", "e.t"] },
      { label: "Les Dents de la mer", rarity: 1, aliases: ["jaws", "dents de la mer"] },
      { label: "La Liste de Schindler", rarity: 2, aliases: ["liste de schindler"] },
      { label: "Il faut sauver le soldat Ryan", rarity: 2, aliases: ["soldat ryan"] },
      { label: "Les Aventuriers de l'arche perdue", rarity: 2, aliases: ["indiana jones"] },
      { label: "Arrête-moi si tu peux", rarity: 3, aliases: ["arrete moi si tu peux"] },
      { label: "Rencontres du troisième type", rarity: 4, aliases: [] },
      { label: "Minority Report", rarity: 3, aliases: [] },
      { label: "Duel", rarity: 5, aliases: [] },
      { label: "Munich", rarity: 5, aliases: [] }
    ]
  },

  // ==================== MUSIQUE ====================
  {
    id: "m01",
    theme: "Musique",
    prompt: "Cite un membre du groupe britannique The Beatles.",
    explanation: "Formé à Liverpool en 1960, le quatuor a révolutionné la musique populaire.",
    answers: [
      { label: "John Lennon", rarity: 1, aliases: ["lennon"] },
      { label: "Paul McCartney", rarity: 1, aliases: ["mccartney"] },
      { label: "Ringo Starr", rarity: 2, aliases: ["ringo", "richard starkey"] },
      { label: "George Harrison", rarity: 2, aliases: ["harrison"] }
    ]
  },
  {
    id: "m02",
    theme: "Musique",
    prompt: "Cite un instrument de musique de la famille des bois (vents).",
    explanation: "Malgré son nom, la famille des bois inclut la flûte traversière moderne en métal ou le saxophone.",
    answers: [
      { label: "Flûte traversière", rarity: 1, aliases: ["flute", "flute traversiere"] },
      { label: "Clarinette", rarity: 1, aliases: [] },
      { label: "Saxophone", rarity: 2, aliases: ["saxo"] },
      { label: "Hautbois", rarity: 3, aliases: [] },
      { label: "Basson", rarity: 4, aliases: [] },
      { label: "Flûte à bec", rarity: 2, aliases: ["flute a bec"] },
      { label: "Piccolo", rarity: 5, aliases: [] },
      { label: "Cor anglais", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "m03",
    theme: "Musique",
    prompt: "Cite un compositeur célèbre de musique classique de la période baroque (1600–1750).",
    explanation: "Bach, Vivaldi et Haendel sont les trois figures majeures de l'ère baroque.",
    answers: [
      { label: "Jean-Sébastien Bach", rarity: 1, aliases: ["bach", "js bach"] },
      { label: "Antonio Vivaldi", rarity: 1, aliases: ["vivaldi"] },
      { label: "Georg Friedrich Haendel", rarity: 2, aliases: ["haendel", "handel"] },
      { label: "Jean-Philippe Rameau", rarity: 3, aliases: ["rameau"] },
      { label: "Jean-Baptiste Lully", rarity: 3, aliases: ["lully"] },
      { label: "Henry Purcell", rarity: 4, aliases: ["purcell"] },
      { label: "Claudio Monteverdi", rarity: 4, aliases: ["monteverdi"] },
      { label: "Georg Philipp Telemann", rarity: 5, aliases: ["telemann"] },
      { label: "Domenico Scarlatti", rarity: 5, aliases: ["scarlatti"] },
      { label: "Arcangelo Corelli", rarity: 6, aliases: ["corelli"] }
    ]
  },
  {
    id: "m04",
    theme: "Musique",
    prompt: "Cite un album studio du groupe Daft Punk.",
    explanation: "Le duo français Thomas Bangalter et Guy-Manuel de Homem-Christo a sorti quatre albums studio majeurs.",
    answers: [
      { label: "Random Access Memories", rarity: 1, aliases: ["ram"] },
      { label: "Discovery", rarity: 1, aliases: [] },
      { label: "Homework", rarity: 2, aliases: [] },
      { label: "Human After All", rarity: 3, aliases: [] }
    ]
  },
  {
    id: "m05",
    theme: "Musique",
    prompt: "Cite une chanson célèbre d'Édith Piaf.",
    explanation: "Édith Piaf demeure l'une des voix françaises les plus connues à travers le monde.",
    answers: [
      { label: "La Vie en rose", rarity: 1, aliases: ["vie en rose"] },
      { label: "Non, je ne regrette rien", rarity: 1, aliases: ["je ne regrette rien"] },
      { label: "Hymne à l'amour", rarity: 2, aliases: ["l'hymne a l'amour"] },
      { label: "La Foule", rarity: 2, aliases: ["foule"] },
      { label: "Milord", rarity: 3, aliases: [] },
      { label: "Padam, padam...", rarity: 3, aliases: ["padam padam"] },
      { label: "Mon légionnaire", rarity: 4, aliases: ["mon legionnaire"] },
      { label: "L'Accordéoniste", rarity: 4, aliases: ["accordeoniste"] },
      { label: "Sous le ciel de Paris", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "m06",
    theme: "Musique",
    prompt: "Cite une note de la gamme musicale en notation française.",
    explanation: "Les noms actuels des notes (sauf Do et Si) proviennent d'un hymne latin du XIe siècle.",
    answers: [
      { label: "Do", rarity: 1, aliases: ["ut"] },
      { label: "Ré", rarity: 1, aliases: ["re"] },
      { label: "Mi", rarity: 1, aliases: [] },
      { label: "Fa", rarity: 1, aliases: [] },
      { label: "Sol", rarity: 1, aliases: [] },
      { label: "La", rarity: 2, aliases: [] },
      { label: "Si", rarity: 2, aliases: [] }
    ]
  },
  {
    id: "m07",
    theme: "Musique",
    prompt: "Cite un opéra célèbre composé par Giuseppe Verdi.",
    explanation: "Verdi a composé 26 opéras, dont « La Traviata » et « Aida » figurent parmi les plus joués au monde.",
    answers: [
      { label: "La Traviata", rarity: 1, aliases: ["traviata"] },
      { label: "Aida", rarity: 2, aliases: ["aïda"] },
      { label: "Rigoletto", rarity: 2, aliases: [] },
      { label: "Nabucco", rarity: 3, aliases: [] },
      { label: "Le Trouvère", rarity: 4, aliases: ["il trovatore", "trouvere"] },
      { label: "Otello", rarity: 4, aliases: [] },
      { label: "Falstaff", rarity: 5, aliases: [] },
      { label: "Don Carlos", rarity: 5, aliases: ["don carlo"] },
      { label: "Macbeth", rarity: 6, aliases: [] }
    ]
  },

  // ==================== SPORT ====================
  {
    id: "sp01",
    theme: "Sport",
    prompt: "Cite un tournoi du Grand Chelem de tennis.",
    explanation: "Les quatre tournois majeurs forment le Grand Chelem annuel : Open d'Australie, Roland-Garros, Wimbledon et US Open.",
    answers: [
      { label: "Roland-Garros", rarity: 1, aliases: ["roland garros", "internationaux de france"] },
      { label: "Wimbledon", rarity: 1, aliases: [] },
      { label: "US Open", rarity: 2, aliases: ["usopen"] },
      { label: "Open d'Australie", rarity: 2, aliases: ["australian open", "open australie"] }
    ]
  },
  {
    id: "sp02",
    theme: "Sport",
    prompt: "Cite une nage officielle des compétitions olympiques de natation.",
    explanation: "Les quatre nages officielles sont la nage libre (crawl), le dos, la brasse et le papillon.",
    answers: [
      { label: "Nage libre / Crawl", rarity: 1, aliases: ["crawl", "nage libre"] },
      { label: "Brasse", rarity: 1, aliases: ["la brasse"] },
      { label: "Dos crawlé", rarity: 2, aliases: ["dos", "dos crawle"] },
      { label: "Papillon", rarity: 2, aliases: ["le papillon"] }
    ]
  },
  {
    id: "sp03",
    theme: "Sport",
    prompt: "Cite une équipe nationale ayant remporté la Coupe du monde masculine de football.",
    explanation: "Seuls huit pays ont remporté la Coupe du monde depuis sa création en 1930.",
    answers: [
      { label: "France", rarity: 1, aliases: [] },
      { label: "Brésil", rarity: 1, aliases: ["bresil"] },
      { label: "Argentine", rarity: 1, aliases: [] },
      { label: "Allemagne", rarity: 1, aliases: ["rfa"] },
      { label: "Italie", rarity: 2, aliases: [] },
      { label: "Espagne", rarity: 2, aliases: [] },
      { label: "Angleterre", rarity: 3, aliases: [] },
      { label: "Uruguay", rarity: 4, aliases: [] }
    ]
  },
  {
    id: "sp04",
    theme: "Sport",
    prompt: "Cite une épreuve de l'athlétisme olympique appartenant aux lancers.",
    explanation: "Les quatre disciplines de lancer sont le poids, le disque, le javelot et le marteau.",
    answers: [
      { label: "Lancer du javelot", rarity: 1, aliases: ["javelot"] },
      { label: "Lancer du poids", rarity: 1, aliases: ["poids"] },
      { label: "Lancer du disque", rarity: 2, aliases: ["disque"] },
      { label: "Lancer du marteau", rarity: 3, aliases: ["marteau"] }
    ]
  },
  {
    id: "sp05",
    theme: "Sport",
    prompt: "Cite un maillot distinctif remis sur le Tour de France cycliste.",
    explanation: "Quatre maillots récompensent le général (jaune), les sprints (vert), la montagne (à pois) et le meilleur jeune (blanc).",
    answers: [
      { label: "Maillot jaune", rarity: 1, aliases: ["jaune"] },
      { label: "Maillot à pois", rarity: 2, aliases: ["pois", "maillot a pois"] },
      { label: "Maillot vert", rarity: 2, aliases: ["vert"] },
      { label: "Maillot blanc", rarity: 3, aliases: ["blanc"] }
    ]
  },
  {
    id: "sp06",
    theme: "Sport",
    prompt: "Cite un art martial ou sport de combat originaire du Japon.",
    explanation: "Le Japon est le berceau de nombreuses disciplines martiales codifiées aux XIXe et XXe siècles.",
    answers: [
      { label: "Judo", rarity: 1, aliases: [] },
      { label: "Karaté", rarity: 1, aliases: ["karate"] },
      { label: "Aïkido", rarity: 2, aliases: ["aikido"] },
      { label: "Sumo", rarity: 2, aliases: [] },
      { label: "Kendo", rarity: 3, aliases: [] },
      { label: "Jiu-jitsu", rarity: 3, aliases: ["ju jitsu", "jujitsu"] },
      { label: "Kyudo", rarity: 5, aliases: [] },
      { label: "Naginata", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "sp07",
    theme: "Sport",
    prompt: "Cite une pièce du jeu d'échecs.",
    explanation: "Chaque joueur dispose de 16 pièces réparties en six types différents.",
    answers: [
      { label: "Roi", rarity: 1, aliases: ["le roi"] },
      { label: "Dame / Reine", rarity: 1, aliases: ["dame", "reine"] },
      { label: "Tour", rarity: 1, aliases: ["la tour"] },
      { label: "Fou", rarity: 2, aliases: ["le fou"] },
      { label: "Cavalier", rarity: 2, aliases: ["cheval"] },
      { label: "Pion", rarity: 2, aliases: ["le pion"] }
    ]
  },

  // ==================== LANGUE ET EXPRESSIONS ====================
  {
    id: "l01",
    theme: "Langue et expressions",
    prompt: "Cite une conjonction de coordination en français.",
    explanation: "La phrase mnémotechnique « Mais où est donc Ornicar ? » regroupe les sept conjonctions de coordination.",
    answers: [
      { label: "Mais", rarity: 1, aliases: [] },
      { label: "Ou", rarity: 1, aliases: [] },
      { label: "Et", rarity: 1, aliases: [] },
      { label: "Donc", rarity: 1, aliases: [] },
      { label: "Or", rarity: 2, aliases: [] },
      { label: "Ni", rarity: 2, aliases: [] },
      { label: "Car", rarity: 2, aliases: [] }
    ]
  },
  {
    id: "l02",
    theme: "Langue et expressions",
    prompt: "Cite un mot français qui est un palindrome (se lit dans les deux sens).",
    explanation: "Des mots courts comme « radar » ou « kayak » jusqu'à « ressasser » se lisent à l'identique de droite à gauche.",
    answers: [
      { label: "Kayak", rarity: 1, aliases: [] },
      { label: "Radar", rarity: 1, aliases: [] },
      { label: "Laval", rarity: 2, aliases: [] },
      { label: "Été", rarity: 2, aliases: ["ete"] },
      { label: "Ici", rarity: 2, aliases: [] },
      { label: "Rotor", rarity: 3, aliases: [] },
      { label: "Serres", rarity: 3, aliases: [] },
      { label: "Ressasser", rarity: 4, aliases: [] },
      { label: "Selles", rarity: 4, aliases: [] },
      { label: "Coloc", rarity: 3, aliases: [] },
      { label: "Sagas", rarity: 5, aliases: [] },
      { label: "Rêver", rarity: 5, aliases: ["rever"] }
    ]
  },
  {
    id: "l03",
    theme: "Langue et expressions",
    prompt: "Cite une figure de style de la langue française.",
    explanation: "Les figures de style permettent de rendre un discours plus expressif ou imagé.",
    answers: [
      { label: "Métaphore", rarity: 1, aliases: ["metaphore"] },
      { label: "Comparaison", rarity: 1, aliases: [] },
      { label: "Hyperbole", rarity: 2, aliases: [] },
      { label: "Personnification", rarity: 2, aliases: [] },
      { label: "Oxymore", rarity: 2, aliases: [] },
      { label: "Allitération", rarity: 3, aliases: ["alliteration"] },
      { label: "Anaphore", rarity: 3, aliases: [] },
      { label: "Antithèse", rarity: 3, aliases: ["antithese"] },
      { label: "Litote", rarity: 4, aliases: [] },
      { label: "Euphémisme", rarity: 4, aliases: ["euphemisme"] },
      { label: "Chiasme", rarity: 5, aliases: [] },
      { label: "Synecdoque", rarity: 6, aliases: [] },
      { label: "Métonymie", rarity: 5, aliases: ["metonymie"] }
    ]
  },
  {
    id: "l04",
    theme: "Langue et expressions",
    prompt: "Cite une langue officielle de l'Organisation des Nations unies (ONU).",
    explanation: "L'ONU utilise six langues officielles : anglais, français, espagnol, russe, arabe et chinois.",
    answers: [
      { label: "Français", rarity: 1, aliases: ["francais"] },
      { label: "Anglais", rarity: 1, aliases: [] },
      { label: "Espagnol", rarity: 1, aliases: [] },
      { label: "Arabe", rarity: 2, aliases: [] },
      { label: "Chinois", rarity: 2, aliases: ["mandarin"] },
      { label: "Russe", rarity: 2, aliases: [] }
    ]
  },
  {
    id: "l05",
    theme: "Langue et expressions",
    prompt: "Cite un nom masculin français qui devient féminin au pluriel.",
    explanation: "Amour, délice et orgue ont la particularité grammaticale de changer de genre au pluriel.",
    answers: [
      { label: "Amour", rarity: 1, aliases: ["amours"] },
      { label: "Délice", rarity: 2, aliases: ["delice", "delices"] },
      { label: "Orgue", rarity: 3, aliases: ["orgues"] }
    ]
  },
  {
    id: "l06",
    theme: "Langue et expressions",
    prompt: "Cite un signe de ponctuation utilisé en typographie française.",
    explanation: "La ponctuation structure le rythme et le sens des phrases écrites.",
    answers: [
      { label: "Point", rarity: 1, aliases: ["le point"] },
      { label: "Virgule", rarity: 1, aliases: ["la virgule"] },
      { label: "Point d'interrogation", rarity: 1, aliases: ["point interrogation"] },
      { label: "Point d'exclamation", rarity: 1, aliases: ["point exclamation"] },
      { label: "Point-virgule", rarity: 2, aliases: ["point virgule"] },
      { label: "Deux-points", rarity: 2, aliases: ["deux points"] },
      { label: "Points de suspension", rarity: 2, aliases: [] },
      { label: "Guillemets", rarity: 3, aliases: [] },
      { label: "Parenthèses", rarity: 3, aliases: ["parentheses"] },
      { label: "Tiret", rarity: 3, aliases: [] },
      { label: "Astérisque", rarity: 4, aliases: ["asterisque"] },
      { label: "Esperluette", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "l07",
    theme: "Langue et expressions",
    prompt: "Cite une expression française contenant le nom d'un animal.",
    explanation: "Le bestiaire inspire des centaines de locutions imagées de la langue courante.",
    answers: [
      { label: "Avoir un chat dans la gorge", rarity: 1, aliases: ["chat dans la gorge"] },
      { label: "Poser un lapin", rarity: 1, aliases: [] },
      { label: "Avoir une faim de loup", rarity: 1, aliases: ["faim de loup"] },
      { label: "Donner sa langue au chat", rarity: 1, aliases: ["langue au chat"] },
      { label: "Quand les poules auront des dents", rarity: 2, aliases: [] },
      { label: "Revenir à ses moutons", rarity: 3, aliases: ["revenir a ses moutons"] },
      { label: "Avoir le cafard", rarity: 2, aliases: [] },
      { label: "Manger comme un oiseau", rarity: 2, aliases: [] },
      { label: "Faire l'autruche", rarity: 3, aliases: [] },
      { label: "Avaler des couleuvres", rarity: 4, aliases: [] },
      { label: "Peigner la girafe", rarity: 5, aliases: [] },
      { label: "Être myope comme une taupe", rarity: 4, aliases: ["myope comme une taupe"] }
    ]
  },

  // ==================== TECHNOLOGIE ET INVENTIONS ====================
  {
    id: "t01",
    theme: "Technologie et inventions",
    prompt: "Cite un langage de programmation informatique.",
    explanation: "Des langages historiques comme le C jusqu'à Python ou Rust, chacun répond à des usages spécifiques.",
    answers: [
      { label: "Python", rarity: 1, aliases: [] },
      { label: "JavaScript", rarity: 1, aliases: ["js"] },
      { label: "Java", rarity: 1, aliases: [] },
      { label: "C", rarity: 1, aliases: ["langage c"] },
      { label: "C++", rarity: 1, aliases: ["cpp"] },
      { label: "C#", rarity: 2, aliases: ["csharp"] },
      { label: "PHP", rarity: 2, aliases: [] },
      { label: "Ruby", rarity: 3, aliases: [] },
      { label: "Rust", rarity: 3, aliases: [] },
      { label: "Go / Golang", rarity: 3, aliases: ["go", "golang"] },
      { label: "Swift", rarity: 3, aliases: [] },
      { label: "Kotlin", rarity: 4, aliases: [] },
      { label: "Pascal", rarity: 4, aliases: [] },
      { label: "Fortran", rarity: 5, aliases: [] },
      { label: "Cobol", rarity: 5, aliases: [] },
      { label: "Ada", rarity: 6, aliases: [] },
      { label: "Haskell", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "t02",
    theme: "Technologie et inventions",
    prompt: "Cite un navigateur web utilisé pour consulter Internet.",
    explanation: "Les navigateurs interprètent le HTML, le CSS et le JavaScript pour afficher les pages web.",
    answers: [
      { label: "Google Chrome", rarity: 1, aliases: ["chrome"] },
      { label: "Mozilla Firefox", rarity: 1, aliases: ["firefox"] },
      { label: "Safari", rarity: 1, aliases: [] },
      { label: "Microsoft Edge", rarity: 1, aliases: ["edge"] },
      { label: "Opera", rarity: 2, aliases: [] },
      { label: "Brave", rarity: 3, aliases: [] },
      { label: "Vivaldi", rarity: 4, aliases: [] },
      { label: "Tor Browser", rarity: 4, aliases: ["tor"] },
      { label: "Netscape Navigator", rarity: 5, aliases: ["netscape"] },
      { label: "Internet Explorer", rarity: 2, aliases: ["ie"] }
    ]
  },
  {
    id: "t03",
    theme: "Technologie et inventions",
    prompt: "Cite un format de fichier image courant en informatique.",
    explanation: "Certains formats compressent avec perte (JPEG) et d'autres conservent la transparence ou les vecteurs (PNG, SVG).",
    answers: [
      { label: "JPEG / JPG", rarity: 1, aliases: ["jpeg", "jpg"] },
      { label: "PNG", rarity: 1, aliases: [] },
      { label: "GIF", rarity: 1, aliases: [] },
      { label: "SVG", rarity: 2, aliases: [] },
      { label: "WebP", rarity: 3, aliases: [] },
      { label: "BMP", rarity: 3, aliases: ["bitmap"] },
      { label: "TIFF", rarity: 4, aliases: ["tif"] },
      { label: "RAW", rarity: 4, aliases: [] },
      { label: "AVIF", rarity: 5, aliases: [] },
      { label: "HEIC", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "t04",
    theme: "Technologie et inventions",
    prompt: "Cite un composant matériel interne d'un ordinateur.",
    explanation: "Le processeur, la mémoire vive et le stockage travaillent ensemble sur la carte mère.",
    answers: [
      { label: "Processeur / CPU", rarity: 1, aliases: ["processeur", "cpu"] },
      { label: "Mémoire vive / RAM", rarity: 1, aliases: ["ram", "memoire vive"] },
      { label: "Carte graphique / GPU", rarity: 1, aliases: ["carte graphique", "gpu"] },
      { label: "Carte mère", rarity: 1, aliases: ["carte mere"] },
      { label: "Disque dur / SSD", rarity: 1, aliases: ["disque dur", "ssd", "hdd"] },
      { label: "Alimentation", rarity: 2, aliases: ["bloc alimentation", "psu"] },
      { label: "Ventirad / Ventilateur", rarity: 3, aliases: ["ventilateur", "ventirad"] },
      { label: "Carte réseau", rarity: 4, aliases: ["carte reseau"] },
      { label: "Carte son", rarity: 4, aliases: [] },
      { label: "Puce BIOS / UEFI", rarity: 5, aliases: ["bios", "uefi"] }
    ]
  },
  {
    id: "t05",
    theme: "Technologie et inventions",
    prompt: "Cite un protocole réseau utilisé sur Internet.",
    explanation: "Les protocoles définissent les règles de communication entre machines sur un réseau.",
    answers: [
      { label: "HTTP / HTTPS", rarity: 1, aliases: ["http", "https"] },
      { label: "TCP / IP", rarity: 2, aliases: ["tcp", "ip"] },
      { label: "FTP", rarity: 2, aliases: [] },
      { label: "DNS", rarity: 2, aliases: [] },
      { label: "SSH", rarity: 3, aliases: [] },
      { label: "SMTP", rarity: 3, aliases: [] },
      { label: "UDP", rarity: 4, aliases: [] },
      { label: "IMAP", rarity: 4, aliases: [] },
      { label: "DHCP", rarity: 4, aliases: [] },
      { label: "ICMP", rarity: 5, aliases: [] },
      { label: "BGP", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "t06",
    theme: "Technologie et inventions",
    prompt: "Cite une unité de mesure de l'information numérique.",
    explanation: "Un octet (byte en anglais) vaut 8 bits.",
    answers: [
      { label: "Bit", rarity: 1, aliases: [] },
      { label: "Octet / Byte", rarity: 1, aliases: ["octet", "byte"] },
      { label: "Mégaoctet (Mo)", rarity: 1, aliases: ["mo", "megaoctet", "mb"] },
      { label: "Gigaoctet (Go)", rarity: 1, aliases: ["go", "gigaoctet", "gb"] },
      { label: "Téraoctet (To)", rarity: 2, aliases: ["to", "teraoctet", "tb"] },
      { label: "Kilooctet (Ko)", rarity: 2, aliases: ["ko", "kilooctet", "kb"] },
      { label: "Pétaoctet (Po)", rarity: 4, aliases: ["po", "petaoctet"] },
      { label: "Exaoctet (Eo)", rarity: 5, aliases: ["eo", "exaoctet"] },
      { label: "Zettaoctet (Zo)", rarity: 6, aliases: ["zo", "zettaoctet"] }
    ]
  },
  {
    id: "t07",
    theme: "Technologie et inventions",
    prompt: "Cite une console de jeux vidéo de salon ou portable créée par Nintendo.",
    explanation: "Nintendo conçoit des consoles dédiées depuis la Color TV-Game (1977) et la Famicom/NES (1983).",
    answers: [
      { label: "Nintendo Switch", rarity: 1, aliases: ["switch"] },
      { label: "Wii", rarity: 1, aliases: ["nintendo wii"] },
      { label: "Nintendo DS", rarity: 1, aliases: ["ds"] },
      { label: "Game Boy", rarity: 1, aliases: ["gameboy"] },
      { label: "Nintendo 3DS", rarity: 2, aliases: ["3ds"] },
      { label: "Nintendo 64", rarity: 2, aliases: ["n64"] },
      { label: "GameCube", rarity: 2, aliases: ["game cube"] },
      { label: "Super Nintendo (SNES)", rarity: 2, aliases: ["snes", "super nintendo"] },
      { label: "NES", rarity: 2, aliases: ["nintendo entertainment system", "famicom"] },
      { label: "Wii U", rarity: 3, aliases: ["wiiu"] },
      { label: "Game Boy Advance", rarity: 3, aliases: ["gba"] },
      { label: "Virtual Boy", rarity: 5, aliases: [] }
    ]
  },

  // ==================== CULTURE GÉNÉRALE VARIÉE ====================
  {
    id: "cg01",
    theme: "Culture générale variée",
    prompt: "Cite un fromage français bénéficiant d'une AOP (Appellation d'Origine Protégée).",
    explanation: "La France compte plus de 45 fromages reconnus par une AOP.",
    answers: [
      { label: "Camembert de Normandie", rarity: 1, aliases: ["camembert"] },
      { label: "Roquefort", rarity: 1, aliases: [] },
      { label: "Comté", rarity: 1, aliases: ["comte"] },
      { label: "Brie de Meaux", rarity: 1, aliases: ["brie"] },
      { label: "Reblochon", rarity: 2, aliases: [] },
      { label: "Munster", rarity: 2, aliases: [] },
      { label: "Cantal", rarity: 2, aliases: [] },
      { label: "Maroilles", rarity: 3, aliases: [] },
      { label: "Beaufort", rarity: 3, aliases: [] },
      { label: "Saint-Nectaire", rarity: 3, aliases: ["saint nectaire"] },
      { label: "Époisses", rarity: 4, aliases: ["epoisses"] },
      { label: "Ossau-Iraty", rarity: 4, aliases: ["ossau iraty"] },
      { label: "Salers", rarity: 5, aliases: [] },
      { label: "Laguiole", rarity: 5, aliases: [] },
      { label: "Pélardon", rarity: 6, aliases: ["pelardon"] }
    ]
  },
  {
    id: "cg02",
    theme: "Culture générale variée",
    prompt: "Cite une couleur de l'arc-en-ciel selon la décomposition classique.",
    explanation: "Isaac Newton a retenu sept couleurs : rouge, orange, jaune, vert, bleu, indigo et violet.",
    answers: [
      { label: "Rouge", rarity: 1, aliases: [] },
      { label: "Bleu", rarity: 1, aliases: [] },
      { label: "Vert", rarity: 1, aliases: [] },
      { label: "Jaune", rarity: 1, aliases: [] },
      { label: "Orange", rarity: 2, aliases: [] },
      { label: "Violet", rarity: 2, aliases: [] },
      { label: "Indigo", rarity: 4, aliases: [] }
    ]
  },
  {
    id: "cg03",
    theme: "Culture générale variée",
    prompt: "Cite une pierre précieuse ou gemme réputée en joaillerie.",
    explanation: "Traditionnellement, quatre pierres sont dites précieuses : diamant, rubis, saphir et émeraude.",
    answers: [
      { label: "Diamant", rarity: 1, aliases: [] },
      { label: "Rubis", rarity: 1, aliases: [] },
      { label: "Émeraude", rarity: 1, aliases: ["emeraude"] },
      { label: "Saphir", rarity: 1, aliases: [] },
      { label: "Améthyste", rarity: 2, aliases: ["amethyste"] },
      { label: "Topaze", rarity: 3, aliases: [] },
      { label: "Opale", rarity: 3, aliases: [] },
      { label: "Turquoise", rarity: 3, aliases: [] },
      { label: "Aigue-marine", rarity: 4, aliases: ["aigue marine"] },
      { label: "Grenat", rarity: 4, aliases: [] },
      { label: "Péridot", rarity: 5, aliases: ["peridot"] },
      { label: "Tanzanite", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "cg04",
    theme: "Culture générale variée",
    prompt: "Cite un signe du zodiaque occidental.",
    explanation: "Les douze signes du zodiaque correspondent aux douze secteurs de l'écliptique.",
    answers: [
      { label: "Lion", rarity: 1, aliases: [] },
      { label: "Bélier", rarity: 1, aliases: ["belier"] },
      { label: "Taureau", rarity: 1, aliases: [] },
      { label: "Gémeaux", rarity: 1, aliases: ["gemeaux"] },
      { label: "Cancer", rarity: 1, aliases: [] },
      { label: "Vierge", rarity: 1, aliases: [] },
      { label: "Balance", rarity: 2, aliases: [] },
      { label: "Scorpion", rarity: 1, aliases: [] },
      { label: "Sagittaire", rarity: 2, aliases: [] },
      { label: "Capricorne", rarity: 2, aliases: [] },
      { label: "Verseau", rarity: 2, aliases: [] },
      { label: "Poissons", rarity: 2, aliases: ["poisson"] }
    ]
  },
  {
    id: "cg05",
    theme: "Culture générale variée",
    prompt: "Cite une épice couramment utilisée en cuisine.",
    explanation: "Les épices proviennent d'écorces (cannelle), de graines (cumin), de rhizomes (curcuma) ou de boutons floraux (girofle).",
    answers: [
      { label: "Poivre", rarity: 1, aliases: [] },
      { label: "Cannelle", rarity: 1, aliases: [] },
      { label: "Curcuma", rarity: 1, aliases: [] },
      { label: "Paprika", rarity: 1, aliases: [] },
      { label: "Cumin", rarity: 2, aliases: [] },
      { label: "Gingembre", rarity: 2, aliases: [] },
      { label: "Safran", rarity: 2, aliases: [] },
      { label: "Noix de muscade", rarity: 3, aliases: ["muscade"] },
      { label: "Clou de girofle", rarity: 3, aliases: ["girofle"] },
      { label: "Cardamome", rarity: 4, aliases: [] },
      { label: "Piment d'Espelette", rarity: 3, aliases: ["piment"] },
      { label: "Badiane / Anis étoilé", rarity: 5, aliases: ["badiane", "anis etoile"] },
      { label: "Sumac", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "cg06",
    theme: "Culture générale variée",
    prompt: "Cite un dieu ou une déesse de l'Olympe dans la mythologie grecque.",
    explanation: "Les douze Olympiens résident au sommet du mont Olympe.",
    answers: [
      { label: "Zeus", rarity: 1, aliases: [] },
      { label: "Poséidon", rarity: 1, aliases: ["poseidon"] },
      { label: "Athéna", rarity: 1, aliases: ["athena"] },
      { label: "Apollon", rarity: 2, aliases: [] },
      { label: "Aphrodite", rarity: 2, aliases: [] },
      { label: "Arès", rarity: 2, aliases: ["ares"] },
      { label: "Hermès", rarity: 2, aliases: ["hermes"] },
      { label: "Héra", rarity: 3, aliases: ["hera"] },
      { label: "Artémis", rarity: 3, aliases: ["artemis"] },
      { label: "Déméter", rarity: 4, aliases: ["demeter"] },
      { label: "Héphaïstos", rarity: 4, aliases: ["hephaistos"] },
      { label: "Dionysos", rarity: 3, aliases: [] },
      { label: "Hestia", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "cg07",
    theme: "Culture générale variée",
    prompt: "Cite un moyen de transport guidé sur rails.",
    explanation: "Le transport ferroviaire se décline du tramway urbain au train à grande vitesse ou au funiculaire.",
    answers: [
      { label: "Train", rarity: 1, aliases: ["tgv"] },
      { label: "Métro", rarity: 1, aliases: ["metro"] },
      { label: "Tramway", rarity: 1, aliases: ["tram"] },
      { label: "RER", rarity: 2, aliases: [] },
      { label: "Funiculaire", rarity: 3, aliases: [] },
      { label: "Monorail", rarity: 4, aliases: [] },
      { label: "Train à crémaillère", rarity: 5, aliases: ["cremaillere"] },
      { label: "Maglev / Train à sustentation magnétique", rarity: 5, aliases: ["maglev"] }
    ]
  },

  // ==================== QUESTIONS SUPPLÉMENTAIRES ====================
  {
    id: "q52",
    theme: "Géographie",
    prompt: "Cite un État des États-Unis ayant une façade sur l'océan Pacifique.",
    explanation: "Cinq États américains bordent le Pacifique : Californie, Oregon, Washington, Alaska et Hawaï.",
    answers: [
      { label: "Californie", rarity: 1, aliases: [] },
      { label: "Washington", rarity: 2, aliases: ["etat de washington"] },
      { label: "Oregon", rarity: 3, aliases: [] },
      { label: "Alaska", rarity: 3, aliases: [] },
      { label: "Hawaï", rarity: 3, aliases: ["hawai", "hawaii"] }
    ]
  },
  {
    id: "q53",
    theme: "Sciences et nature",
    prompt: "Cite un métal pur présent dans le tableau périodique.",
    explanation: "Plus des trois quarts des éléments chimiques connus sont des métaux.",
    answers: [
      { label: "Fer", rarity: 1, aliases: ["fe"] },
      { label: "Or", rarity: 1, aliases: ["au"] },
      { label: "Argent", rarity: 1, aliases: ["ag"] },
      { label: "Cuivre", rarity: 1, aliases: ["cu"] },
      { label: "Aluminium", rarity: 1, aliases: ["al"] },
      { label: "Zinc", rarity: 2, aliases: ["zn"] },
      { label: "Plomb", rarity: 2, aliases: ["pb"] },
      { label: "Titane", rarity: 3, aliases: ["ti"] },
      { label: "Étain", rarity: 3, aliases: ["etain", "sn"] },
      { label: "Nickel", rarity: 3, aliases: ["ni"] },
      { label: "Platine", rarity: 3, aliases: ["pt"] },
      { label: "Tungstène", rarity: 4, aliases: ["tungstene", "w"] },
      { label: "Cobalt", rarity: 4, aliases: ["co"] },
      { label: "Osmium", rarity: 6, aliases: ["os"] },
      { label: "Iridium", rarity: 5, aliases: ["ir"] }
    ]
  },
  {
    id: "q54",
    theme: "Histoire",
    prompt: "Cite un château de la Loire célèbre.",
    explanation: "Inscrits au patrimoine mondial de l'UNESCO, les châteaux de la Loire témoignent de la Renaissance française.",
    answers: [
      { label: "Château de Chambord", rarity: 1, aliases: ["chambord"] },
      { label: "Château de Chenonceau", rarity: 1, aliases: ["chenonceau"] },
      { label: "Château d'Amboise", rarity: 2, aliases: ["amboise"] },
      { label: "Château de Blois", rarity: 2, aliases: ["blois"] },
      { label: "Château d'Azay-le-Rideau", rarity: 3, aliases: ["azay le rideau"] },
      { label: "Château de Villandry", rarity: 3, aliases: ["villandry"] },
      { label: "Château de Cheverny", rarity: 3, aliases: ["cheverny"] },
      { label: "Château de Chaumont-sur-Loire", rarity: 4, aliases: ["chaumont"] },
      { label: "Château de Langeais", rarity: 5, aliases: ["langeais"] },
      { label: "Château de Sully-sur-Loire", rarity: 5, aliases: ["sully"] }
    ]
  },
  {
    id: "q55",
    theme: "Culture générale variée",
    prompt: "Cite un jeu de société classique se jouant sur un plateau.",
    explanation: "Des jeux millénaires comme le go aux classiques modernes comme les Colons de Catane.",
    answers: [
      { label: "Monopoly", rarity: 1, aliases: [] },
      { label: "Échecs", rarity: 1, aliases: ["echecs"] },
      { label: "Dames", rarity: 1, aliases: ["jeu de dames"] },
      { label: "Cluedo", rarity: 1, aliases: [] },
      { label: "Risk", rarity: 2, aliases: [] },
      { label: "Scrabble", rarity: 2, aliases: [] },
      { label: "Trivial Pursuit", rarity: 2, aliases: [] },
      { label: "Jeu de l'oie", rarity: 2, aliases: ["jeu de l oie"] },
      { label: "Catane", rarity: 3, aliases: ["les colons de catane", "catan"] },
      { label: "Carcassonne", rarity: 3, aliases: [] },
      { label: "Backgammon", rarity: 4, aliases: [] },
      { label: "Jeu de go", rarity: 4, aliases: ["go"] },
      { label: "Awalé", rarity: 5, aliases: ["awale"] }
    ]
  },
  {
    id: "q56",
    theme: "Sciences et nature",
    prompt: "Cite un arbre feuillu commun des forêts d'Europe.",
    explanation: "Contrairement aux conifères, les feuillus perdent généralement leurs feuilles en automne.",
    answers: [
      { label: "Chêne", rarity: 1, aliases: ["chene"] },
      { label: "Hêtre", rarity: 1, aliases: ["hetre"] },
      { label: "Bouleau", rarity: 2, aliases: [] },
      { label: "Érable", rarity: 2, aliases: ["erable"] },
      { label: "Châtaignier", rarity: 2, aliases: ["chataignier"] },
      { label: "Frêne", rarity: 3, aliases: ["frene"] },
      { label: "Peuplier", rarity: 3, aliases: [] },
      { label: "Saule", rarity: 3, aliases: ["saule pleureur"] },
      { label: "Tilleul", rarity: 3, aliases: [] },
      { label: "Charme", rarity: 4, aliases: [] },
      { label: "Aulne", rarity: 5, aliases: [] },
      { label: "Orme", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "q57",
    theme: "Géographie",
    prompt: "Cite une mer intérieure ou bordière d'Europe.",
    explanation: "Le continent européen est découpé par de nombreuses mers aux salinités très variées.",
    answers: [
      { label: "Mer Méditerranée", rarity: 1, aliases: ["mediterranee"] },
      { label: "Mer du Nord", rarity: 1, aliases: [] },
      { label: "Mer Baltique", rarity: 2, aliases: ["baltique"] },
      { label: "Mer Noire", rarity: 2, aliases: [] },
      { label: "Mer Adriatique", rarity: 2, aliases: ["adriatique"] },
      { label: "Mer Égée", rarity: 3, aliases: ["egee", "mer egee"] },
      { label: "Mer Tyrrhénienne", rarity: 4, aliases: ["tyrrhenienne"] },
      { label: "Mer Ionienne", rarity: 4, aliases: ["ionienne"] },
      { label: "Mer d'Irlande", rarity: 4, aliases: [] },
      { label: "Mer Blanche", rarity: 5, aliases: [] },
      { label: "Mer d'Azov", rarity: 6, aliases: ["azov"] }
    ]
  },
  {
    id: "q58",
    theme: "Arts et littérature",
    prompt: "Cite un album de bande dessinée des « Aventures de Tintin ».",
    explanation: "Hergé a achevé 23 albums de Tintin entre 1930 et 1976.",
    answers: [
      { label: "Objectif Lune", rarity: 1, aliases: [] },
      { label: "On a marché sur la Lune", rarity: 1, aliases: ["on a marche sur la lune"] },
      { label: "Le Lotus bleu", rarity: 2, aliases: ["lotus bleu"] },
      { label: "Tintin au Tibet", rarity: 2, aliases: [] },
      { label: "Le Secret de La Licorne", rarity: 2, aliases: ["secret de la licorne"] },
      { label: "Le Trésor de Rackham le Rouge", rarity: 2, aliases: ["tresor de rackham le rouge"] },
      { label: "Les Bijoux de la Castafiore", rarity: 3, aliases: ["bijoux de la castafiore"] },
      { label: "L'Île Noire", rarity: 3, aliases: ["ile noire"] },
      { label: "Le Crabe aux pinces d'or", rarity: 3, aliases: ["crabe aux pinces d or"] },
      { label: "Les Cigares du pharaon", rarity: 4, aliases: ["cigares du pharaon"] },
      { label: "Le Sceptre d'Ottokar", rarity: 4, aliases: ["sceptre d ottokar"] },
      { label: "L'Oreille cassée", rarity: 5, aliases: ["oreille cassee"] }
    ]
  },
  {
    id: "q59",
    theme: "Cinéma et télévision",
    prompt: "Cite un personnage de la saga « Star Wars » apparu dès l'épisode IV (1977).",
    explanation: "Le film original de George Lucas a introduit des figures devenues cultes du cinéma.",
    answers: [
      { label: "Luke Skywalker", rarity: 1, aliases: ["luke", "skywalker"] },
      { label: "Dark Vador", rarity: 1, aliases: ["darth vader", "vador"] },
      { label: "Princesse Leia", rarity: 1, aliases: ["leia", "leia organa"] },
      { label: "Han Solo", rarity: 1, aliases: ["solo"] },
      { label: "Chewbacca", rarity: 1, aliases: ["chewie"] },
      { label: "Obi-Wan Kenobi", rarity: 2, aliases: ["obi wan", "ben kenobi"] },
      { label: "R2-D2", rarity: 2, aliases: ["r2d2"] },
      { label: "C-3PO", rarity: 2, aliases: ["c3po", "z6po"] },
      { label: "Grand Moff Tarkin", rarity: 4, aliases: ["tarkin"] },
      { label: "Greedo", rarity: 5, aliases: [] },
      { label: "Wedge Antilles", rarity: 6, aliases: ["wedge"] }
    ]
  },
  {
    id: "q60",
    theme: "Musique",
    prompt: "Cite une chanson du groupe Queen.",
    explanation: "Porté par Freddie Mercury, Queen a signé de nombreux hymnes rock internationaux.",
    answers: [
      { label: "Bohemian Rhapsody", rarity: 1, aliases: [] },
      { label: "We Will Rock You", rarity: 1, aliases: [] },
      { label: "We Are the Champions", rarity: 1, aliases: [] },
      { label: "Another One Bites the Dust", rarity: 2, aliases: [] },
      { label: "Don't Stop Me Now", rarity: 2, aliases: ["dont stop me now"] },
      { label: "Radio Ga Ga", rarity: 3, aliases: [] },
      { label: "I Want to Break Free", rarity: 2, aliases: [] },
      { label: "The Show Must Go On", rarity: 3, aliases: [] },
      { label: "Under Pressure", rarity: 3, aliases: [] },
      { label: "Killer Queen", rarity: 4, aliases: [] },
      { label: "Bicycle Race", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "q61",
    theme: "Sport",
    prompt: "Cite un poste de joueur sur un terrain de rugby à XV.",
    explanation: "Une équipe de rugby à XV se compose de 8 avants et de 7 arrières.",
    answers: [
      { label: "Demi de mêlée", rarity: 1, aliases: ["demi de melee"] },
      { label: "Demi d'ouverture", rarity: 1, aliases: ["ouvreur"] },
      { label: "Pilier", rarity: 2, aliases: [] },
      { label: "Talonneur", rarity: 2, aliases: [] },
      { label: "Ailier", rarity: 2, aliases: [] },
      { label: "Arrière", rarity: 2, aliases: ["arriere"] },
      { label: "Centre", rarity: 3, aliases: [] },
      { label: "Deuxième ligne", rarity: 3, aliases: ["deuxieme ligne"] },
      { label: "Troisième ligne", rarity: 3, aliases: ["troisieme ligne", "flanker"] }
    ]
  },
  {
    id: "q62",
    theme: "Langue et expressions",
    prompt: "Cite un temps de l'indicatif dans la conjugaison française.",
    explanation: "L'indicatif comporte quatre temps simples et quatre temps composés.",
    answers: [
      { label: "Présent", rarity: 1, aliases: ["present"] },
      { label: "Imparfait", rarity: 1, aliases: [] },
      { label: "Futur simple", rarity: 1, aliases: ["futur"] },
      { label: "Passé composé", rarity: 1, aliases: ["passe compose"] },
      { label: "Passé simple", rarity: 2, aliases: ["passe simple"] },
      { label: "Plus-que-parfait", rarity: 2, aliases: ["plus que parfait"] },
      { label: "Futur antérieur", rarity: 3, aliases: ["futur anterieur"] },
      { label: "Passé antérieur", rarity: 4, aliases: ["passe anterieur"] }
    ]
  },
  {
    id: "q63",
    theme: "Technologie et inventions",
    prompt: "Cite un système d'exploitation pour ordinateur ou smartphone.",
    explanation: "Le système d'exploitation gère les ressources matérielles et sert d'interface aux logiciels.",
    answers: [
      { label: "Windows", rarity: 1, aliases: ["microsoft windows"] },
      { label: "macOS", rarity: 1, aliases: ["mac os", "osx"] },
      { label: "Linux", rarity: 1, aliases: ["ubuntu", "debian"] },
      { label: "Android", rarity: 1, aliases: [] },
      { label: "iOS", rarity: 1, aliases: [] },
      { label: "ChromeOS", rarity: 3, aliases: ["chrome os"] },
      { label: "FreeBSD", rarity: 5, aliases: ["bsd"] },
      { label: "MS-DOS", rarity: 4, aliases: ["dos"] },
      { label: "Symbian", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "q64",
    theme: "Sciences et nature",
    prompt: "Cite un félin sauvage vivant à l'état naturel dans le monde.",
    explanation: "Du lion majestueux au discret chat des sables, la famille des félidés compte près de 40 espèces.",
    answers: [
      { label: "Lion", rarity: 1, aliases: [] },
      { label: "Tigre", rarity: 1, aliases: [] },
      { label: "Guépard", rarity: 1, aliases: ["guepard"] },
      { label: "Léopard / Panthère", rarity: 1, aliases: ["leopard", "panthere"] },
      { label: "Jaguar", rarity: 2, aliases: [] },
      { label: "Puma / Cougar", rarity: 2, aliases: ["puma", "cougar"] },
      { label: "Lynx", rarity: 2, aliases: [] },
      { label: "Ocelot", rarity: 4, aliases: [] },
      { label: "Serval", rarity: 4, aliases: [] },
      { label: "Caracal", rarity: 4, aliases: [] },
      { label: "Manul / Chat de Pallas", rarity: 6, aliases: ["manul", "chat de pallas"] },
      { label: "Margay", rarity: 6, aliases: [] }
    ]
  },
  {
    id: "q65",
    theme: "Géographie",
    prompt: "Cite une ville française située sur la côte méditerranéenne.",
    explanation: "De Port-Vendres à Menton, le littoral méditerranéen français s'étend sur environ 900 km.",
    answers: [
      { label: "Marseille", rarity: 1, aliases: [] },
      { label: "Nice", rarity: 1, aliases: [] },
      { label: "Toulon", rarity: 2, aliases: [] },
      { label: "Cannes", rarity: 2, aliases: [] },
      { label: "Antibes", rarity: 3, aliases: [] },
      { label: "Sète", rarity: 3, aliases: ["sete"] },
      { label: "Menton", rarity: 3, aliases: [] },
      { label: "La Ciotat", rarity: 4, aliases: [] },
      { label: "Cassis", rarity: 3, aliases: [] },
      { label: "Hyères", rarity: 4, aliases: ["hyeres"] },
      { label: "Agde", rarity: 4, aliases: [] },
      { label: "Collioure", rarity: 5, aliases: [] },
      { label: "Bandol", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "q66",
    theme: "Histoire",
    prompt: "Cite un monument célèbre de la Rome antique encore visible à Rome.",
    explanation: "La capitale italienne conserve un patrimoine architectural antique exceptionnel.",
    answers: [
      { label: "Le Colisée", rarity: 1, aliases: ["colisee"] },
      { label: "Le Panthéon", rarity: 2, aliases: ["pantheon"] },
      { label: "Le Forum romain", rarity: 2, aliases: ["forum"] },
      { label: "Le Circus Maximus", rarity: 3, aliases: ["cirque maxime"] },
      { label: "Les Thermes de Caracalla", rarity: 4, aliases: ["thermes de caracalla"] },
      { label: "Le Château Saint-Ange", rarity: 3, aliases: ["mausolee d hadrien"] },
      { label: "L'Arc de Constantin", rarity: 4, aliases: ["arc de constantin"] },
      { label: "L'Ara Pacis", rarity: 6, aliases: ["autel de la paix"] }
    ]
  },
  {
    id: "q67",
    theme: "Culture générale variée",
    prompt: "Cite un fromage italien célèbre.",
    explanation: "L'Italie possède une immense tradition fromagère, du Parmigiano Reggiano à la mozzarella.",
    answers: [
      { label: "Mozzarella", rarity: 1, aliases: [] },
      { label: "Parmesan / Parmigiano Reggiano", rarity: 1, aliases: ["parmesan", "parmigiano"] },
      { label: "Gorgonzola", rarity: 2, aliases: [] },
      { label: "Mascarpone", rarity: 2, aliases: [] },
      { label: "Ricotta", rarity: 2, aliases: [] },
      { label: "Pecorino", rarity: 3, aliases: [] },
      { label: "Burrata", rarity: 2, aliases: [] },
      { label: "Provolone", rarity: 4, aliases: [] },
      { label: "Taleggio", rarity: 5, aliases: [] },
      { label: "Fontina", rarity: 5, aliases: [] }
    ]
  },
  {
    id: "q68",
    theme: "Culture générale variée",
    prompt: "Cite une danse de salon ou danse latine reconnue en compétition.",
    explanation: "Les compétitions internationales distinguent les danses standards et les danses latines.",
    answers: [
      { label: "Valse", rarity: 1, aliases: ["valse viennoise", "valse anglaise"] },
      { label: "Tango", rarity: 1, aliases: [] },
      { label: "Salsa", rarity: 1, aliases: [] },
      { label: "Cha-cha-cha", rarity: 2, aliases: ["chachacha", "cha cha"] },
      { label: "Rumba", rarity: 2, aliases: [] },
      { label: "Samba", rarity: 2, aliases: [] },
      { label: "Paso doble", rarity: 3, aliases: ["pasodoble"] },
      { label: "Foxtrot", rarity: 4, aliases: ["fox trot"] },
      { label: "Quickstep", rarity: 4, aliases: ["quick step"] },
      { label: "Jive", rarity: 4, aliases: [] }
    ]
  },
  {
    id: "q69",
    theme: "Sciences et nature",
    prompt: "Cite un océan de la planète Terre.",
    explanation: "On distingue cinq grands bassins océaniques : Pacifique, Atlantique, Indien, Austral et Arctique.",
    answers: [
      { label: "Océan Atlantique", rarity: 1, aliases: ["atlantique"] },
      { label: "Océan Pacifique", rarity: 1, aliases: ["pacifique"] },
      { label: "Océan Indien", rarity: 1, aliases: ["indien"] },
      { label: "Océan Arctique", rarity: 2, aliases: ["arctique"] },
      { label: "Océan Austral / Antarctique", rarity: 3, aliases: ["austral", "antarctique"] }
    ]
  },
  {
    id: "q70",
    theme: "Technologie et inventions",
    prompt: "Cite une invention attribuée à Léonard de Vinci (croquis ou prototype).",
    explanation: "Ses carnets regorgent de machines volantes, de ponts tournants et de mécanismes hydrauliques.",
    answers: [
      { label: "Le parachute", rarity: 1, aliases: ["parachute"] },
      { label: "La vis aérienne / Hélicoptère", rarity: 1, aliases: ["helicoptere", "vis aerienne"] },
      { label: "L'ornithoptère", rarity: 3, aliases: ["ornithoptere", "machine volante"] },
      { label: "Le char d'assaut", rarity: 2, aliases: ["char", "tank"] },
      { label: "Le scaphandre", rarity: 3, aliases: ["scaphandre autonome"] },
      { label: "L'anémomètre", rarity: 5, aliases: ["anemometre"] },
      { label: "Le pont tournant", rarity: 5, aliases: [] }
    ]
  }
];
