/*
  AI-roadmap: alle inhoud van de pagina staat in dit bestand.
  Pas hier fases, stappen, routes, mijlpalen, profielen, rollen en tips aan; index.html hoeft niet te veranderen.
  Uitleg per veld: zie README.md in deze map.
*/
window.ROADMAP = {
  "promptBron": "https://raw.githubusercontent.com/Studio-Bakkie/studio-bakkie-hackathon/main/",
  "thema": {
    "git": {
      "titel": "Git en GitHub",
      "kleur": "#2A1D17"
    },
    "agent": {
      "titel": "Agentic coding tools",
      "kleur": "#E4572E"
    },
    "context": {
      "titel": "Context engineering",
      "kleur": "#C99A4B"
    },
    "mcp": {
      "titel": "MCP, skills en hooks",
      "kleur": "#7A8F5A"
    },
    "team": {
      "titel": "Samenwerken in een team",
      "kleur": "#8A7262"
    }
  },
  "grootte": {
    "duo": {
      "titel": "Duo",
      "uitleg": "Twee mensen die alles samen doen."
    },
    "klein": {
      "titel": "Klein team",
      "uitleg": "Een team van 3 tot 15 mensen met één eigenaar of teamleider."
    },
    "groot": {
      "titel": "Grote organisatie",
      "uitleg": "Meerdere teams met een stuurgroep en een kernteam kennis; uitrol gaat team voor team."
    }
  },
  "toegang": {
    "licht": {
      "titel": "Licht",
      "uitleg": "Iedereen leest en stelt voor, en mag een voorstel van een ander goedkeuren."
    },
    "gemiddeld": {
      "titel": "Gemiddeld",
      "uitleg": "Eigenaren keuren goed; bijdragers stellen voor en bewerken aangewezen kennis."
    },
    "streng": {
      "titel": "Streng",
      "uitleg": "Rechten per rol, goedkeuring per domein en afgeschermde bronnen voor gevoelige kennis."
    }
  },
  "snelkeuzes": [
    {
      "titel": "Studio Bakkie",
      "grootte": "duo",
      "toegang": "licht",
      "icoon": "☕"
    },
    {
      "titel": "Learning Heroes",
      "grootte": "klein",
      "toegang": "gemiddeld",
      "icoon": "🎓"
    }
  ],
  "ongebruikelijk": [
    {
      "grootte": "duo",
      "toegang": "streng",
      "tekst": "Ongebruikelijke combinatie: bij twee mensen zijn strenge toegangseisen zelden nodig."
    }
  ],
  "rollen": {
    "grootte": {
      "duo": {
        "kies": [
          ["Beide teamleden", "beslissen samen"]
        ],
        "beheer": [
          ["Een van beiden", "regelt het technisch"]
        ],
        "inricht": [
          ["Beide teamleden", "vullen de kennis samen"]
        ],
        "ieder": [
          ["Beide teamleden", "doen dit elk op de eigen computer"]
        ],
        "review": [
          ["Beide teamleden", "doen elk een voorstel"]
        ],
        "test": [
          ["Een van beiden", "voert uit"]
        ]
      },
      "klein": {
        "kies": [
          ["Eigenaar of teamleider", "hakt de knoop door"],
          ["Team", "denkt mee"]
        ],
        "beheer": [
          ["Eén beheerder", "regelt het technisch"]
        ],
        "inricht": [
          ["Kennisbeheerder", "zet de basis neer"],
          ["Collega’s", "vullen aan met eigen kennis"]
        ],
        "ieder": [
          ["Iedereen", "doet dit zelf, met de instructie"]
        ],
        "review": [
          ["Collega’s", "stellen voor"]
        ],
        "test": [
          ["Collega", "voert uit"]
        ]
      },
      "groot": {
        "kies": [
          ["Stuurgroep", "kiest en besluit"],
          ["Teamleider", "is het aanspreekpunt voor het eerste project"]
        ],
        "beheer": [
          ["IT", "richt het in volgens beleid"]
        ],
        "inricht": [
          ["Kernteam kennis", "zet de organisatiekennis neer"],
          ["Teams", "krijgen een eigen Project Mind"]
        ],
        "ieder": [
          ["Medewerker", "volgt de instructie"],
          ["Ambassadeur van het team", "helpt bij vragen"]
        ],
        "review": [
          ["Bijdragers", "stellen voor"],
          ["Kernteam kennis", "bewaakt de samenhang"]
        ],
        "test": [
          ["Teamlid", "voert uit"],
          ["Ambassadeur", "verzamelt verbeteringen"]
        ]
      }
    },
    "toegang": {
      "licht": {
        "review": [
          ["Iedereen", "mag een voorstel van een ander goedkeuren"]
        ],
        "test": [
          ["Iedereen", "mag reviewen"]
        ]
      },
      "gemiddeld": {
        "beheer": [
          ["Eigenaar", "bepaalt wie mag lezen, voorstellen en bewerken"]
        ],
        "inricht": [
          ["Eigenaar", "bepaalt de structuur"]
        ],
        "review": [
          ["Eigenaar", "keurt goed of stuurt terug"]
        ],
        "test": [
          ["Eigenaar", "reviewt"]
        ]
      },
      "streng": {
        "beheer": [
          ["Eigenaar", "keurt de toegangsregels goed"],
          ["Privacy of security", "toetst wat waar mag staan"]
        ],
        "inricht": [
          ["Domeinbeheerders", "vullen hun eigen vakgebied"]
        ],
        "ieder": [
          ["IT", "helpt bij toegang"]
        ],
        "review": [
          ["Domeinbeheerder", "keurt goed binnen het eigen domein"],
          ["Eigenaar", "beslist over kennis voor de hele organisatie"]
        ],
        "test": [
          ["Domeinbeheerder", "reviewt"]
        ]
      }
    }
  },
  "fases": [
    {
      "id": "fundament",
      "titel": "Fundament",
      "uitleg": "Vaste volgorde: eerst een plek, toegang en afspraken.",
      "indeling": "kolommen"
    },
    {
      "id": "kennis",
      "titel": "Multi-Mind en algemene kennis",
      "uitleg": "Eerst de gedeelde kennis op orde en in sync, voordat er projecten bij komen.",
      "indeling": "kolommen"
    },
    {
      "id": "projecten",
      "titel": "Projecten aansluiten",
      "uitleg": "Als de algemene kennis staat: een eerste project krijgt een eigen laag die naar de organisatiekennis verwijst.",
      "indeling": "kolommen"
    },
    {
      "id": "harnas",
      "titel": "Harnas uitbouwen",
      "uitleg": "Parallelle routes. Elke stap opent op eigen voorwaarden.",
      "indeling": "routes",
      "routes": [
        {
          "id": "kennis",
          "titel": "Kennisbeheer"
        },
        {
          "id": "tools",
          "titel": "Meerdere AI-tools"
        },
        {
          "id": "werk",
          "titel": "Projectworkflows"
        },
        {
          "id": "auto",
          "titel": "Automatisering"
        }
      ]
    },
    {
      "id": "opschalen",
      "titel": "Opschalen",
      "uitleg": "Herhaalbaar maken voor collega’s en projecten.",
      "indeling": "kolommen"
    }
  ],
  "stappen": [
    {
      "id": "f2",
      "fase": "fundament",
      "titel": "Private kennisrepo aanmaken",
      "labels": ["git"],
      "nodig": [],
      "soort": "beheer",
      "actie": "Maak een private repository aan voor de gedeelde kennis.",
      "waarom": "GitHub is de verbindingslaag: elke wijziging heeft een auteur, een geschiedenis en een review.",
      "links": [
        {
          "soort": "instructie",
          "slug": "multi-mind-vanaf-nul",
          "titel": "Multi-Mind opzetten vanaf nul (met starterset)"
        },
        {
          "soort": "artikel",
          "slug": "github-account-of-organisatie",
          "titel": "GitHub-account of organisatie: wat kies je?"
        },
        {
          "soort": "artikel",
          "slug": "github-als-verbindingslaag",
          "titel": "GitHub als verbindingslaag"
        },
        {
          "soort": "instructie",
          "slug": "github-inrichten",
          "titel": "GitHub inrichten voor gedeelde kennis"
        },
        {
          "soort": "instructie",
          "slug": "github-inrichten/7",
          "titel": "Vragen voor IT",
          "alleenVoor": {
            "grootte": ["groot"]
          }
        }
      ],
      "afgerondAls": "De repo bestaat en is privé.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "een van beiden maakt de repo aan"]
        ],
        "klein-gemiddeld": [
          ["Eigenaar", "maakt de repo aan in de organisatie"]
        ]
      },
      "tips": {
        "grootte": {
          "groot": "Vraag IT om de repo binnen de bestaande GitHub-organisatie aan te maken, met de gebruikelijke beveiliging."
        },
        "toegang": {
          "streng": "Leg vooraf vast welke informatie er niet in mag, zoals persoonsgegevens of klantcontracten."
        }
      }
    },
    {
      "id": "f3",
      "fase": "fundament",
      "titel": "Toegang en review regelen",
      "labels": ["git", "team"],
      "nodig": ["f2"],
      "soort": "beheer",
      "actie": "Spreek af wie wat mag en zet die rechten in GitHub.",
      "waarom": "Lezen, voorstellen, bewerken, goedkeuren en instellingen beheren zijn losse rechten. Leg ze vast voordat er kennis in staat. Afgeschermde kennis hoort in een bron met eigen toegang.",
      "links": [
        {
          "soort": "artikel",
          "slug": "rollen-in-de-multi-mind",
          "titel": "Rollen in de Multi-Mind"
        },
        {
          "soort": "instructie",
          "slug": "github-inrichten/5",
          "titel": "Teams en toegang regelen",
          "alleenVoor": {
            "toegang": ["licht", "gemiddeld"]
          }
        },
        {
          "soort": "instructie",
          "slug": "multi-mind-met-rollen-opzetten",
          "titel": "Een Multi-Mind met rollen opzetten",
          "alleenVoor": {
            "toegang": ["gemiddeld", "streng"]
          }
        },
        {
          "soort": "instructie",
          "slug": "github-strenge-toegang",
          "titel": "Strenge toegang inrichten in GitHub",
          "alleenVoor": {
            "toegang": ["streng"]
          }
        },
        {
          "soort": "instructie",
          "slug": "github-strenge-toegang",
          "titel": "Strenge toegang inrichten in GitHub",
          "alleenVoor": {
            "grootte": ["groot"]
          }
        }
      ],
      "afgerondAls": {
        "duo-licht": "Beiden kunnen dezelfde kennis ophalen en hebben een wijziging van de ander verwerkt.",
        "licht": "Iedereen kan lezen en voorstellen, en er is afgesproken wie voorstellen verwerkt.",
        "gemiddeld": "De afgesproken lees- en bewerkgrenzen zijn gecontroleerd en een bijdrager kan de goedgekeurde kennis in een nieuwe sessie ophalen.",
        "streng": "De rechten per rol staan in GitHub: een lezer kan geen kennis wijzigen en een domeinbeheerder keurt alleen het eigen domein goed."
      },
      "afgerondAlsExtra": {
        "groot": "Een steekproef laat zien dat de grenzen werken."
      },
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "gelijkwaardig beheer: synchroniseren dezelfde kennis, stellen wijzigingen voor en beoordelen elkaars voorstellen"]
        ],
        "klein-gemiddeld": [
          ["Eigenaren (2)", "gelijke beheer- en goedkeuringsrechten; één eigenaar kan een voorstel goedkeuren"],
          ["Bijdrager", "leest toegestane bronnen, dient voorstellen in en bewerkt eventueel aangewezen kennis"]
        ]
      },
      "tips": {
        "grootte": {
          "groot": "Sluit aan op de bestaande groepen van IT, zodat in- en uitdiensttreding vanzelf goed gaat."
        },
        "toegang": {
          "licht": "Houd het licht: één beheerder en iedereen schrijfrechten. Afspraken zijn hier belangrijker dan technische grenzen.",
          "streng": "Behandel lezen, voorstellen, bewerken, goedkeuren en beheren als losse rechten en wijs ze per rol toe."
        }
      }
    },
    {
      "id": "f3b",
      "fase": "fundament",
      "titel": "Afgeschermde bronnen inrichten",
      "labels": ["git", "team"],
      "nodig": ["f3"],
      "alleenVoor": {
        "toegang": ["streng"]
      },
      "soort": "beheer",
      "actie": "Zet kennis met strengere toegang, zoals HR of klantdata, in een eigen bron met eigen rechten.",
      "waarom": "Eén repo met alles erin dwingt je tot de strengste toegang voor iedereen. Losse bronnen houden de gedeelde kennis open.",
      "links": [
        {
          "soort": "artikel",
          "slug": "rollen-in-de-multi-mind",
          "titel": "Rollen in de Multi-Mind"
        },
        {
          "soort": "instructie",
          "slug": "afgeschermde-bronnen-inrichten",
          "titel": "Afgeschermde kennisbronnen inrichten"
        }
      ],
      "afgerondAls": "Afgeschermde kennis staat in een eigen bron, en wie daar geen toegang toe heeft, ziet die ook niet in een AI-sessie."
    },
    {
      "id": "f4",
      "fase": "fundament",
      "titel": "Repo clonen",
      "mijlpaal": "Fundament staat",
      "labels": ["git", "agent"],
      "nodig": ["f3"],
      "extraNodig": {
        "toegang": {
          "streng": ["f3b"]
        }
      },
      "soort": "ieder",
      "actie": "Clone de repo zodra die bestaat en je toegang hebt.",
      "waarom": "Met een lokale kopie kan je AI-tool de kennis lezen en kun je voorstellen doen.",
      "links": [
        {
          "soort": "instructie",
          "slug": "repository-clonen",
          "titel": "Een GitHub-repository clonen"
        }
      ],
      "afgerondAls": "De repo staat lokaal bij iedereen die meedoet.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "clonen elk op hun eigen computer"]
        ],
        "klein-gemiddeld": [
          ["Iedereen", "clonet de bron waarvoor diegene toegang heeft"]
        ]
      }
    },
    {
      "id": "m1",
      "fase": "kennis",
      "kolom": 1,
      "titel": "Organizational Mind inrichten",
      "labels": ["context"],
      "nodig": ["f4"],
      "soort": "inricht",
      "actie": "Zet de gedeelde kennis van de organisatie neer, met één index waar elke sessie begint.",
      "waarom": "Een AI-tool weet alleen wat je hem geeft. Een vaste index zorgt dat elke sessie bij dezelfde, gevalideerde kennis begint.",
      "links": [
        {
          "soort": "artikel",
          "slug": "multi-mind-architectuur",
          "titel": "De Multi-Mind-architectuur"
        },
        {
          "soort": "instructie",
          "slug": "multi-mind-opzetten",
          "titel": "Multi-Mind opzetten met Claude Code"
        },
        {
          "soort": "instructie",
          "slug": "github-strenge-toegang/3",
          "titel": "Goedkeuring per domein vastleggen",
          "alleenVoor": {
            "toegang": ["streng"]
          }
        },
        {
          "soort": "instructie",
          "slug": "multi-mind-vanaf-nul/5",
          "titel": "Starterset kopiëren met Claude"
        }
      ],
      "afgerondAls": "Er is een index en een instructiebestand waar elke AI-sessie begint.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "vullen de eerste kennis samen"]
        ],
        "klein-gemiddeld": [
          ["Eigenaren", "richten de structuur in"],
          ["Bijdrager", "levert kennis aan als voorstel"]
        ]
      },
      "tips": {
        "grootte": {
          "groot": "Zet alleen kennis neer die voor alle teams geldt. Teamkennis hoort in de Project Minds."
        },
        "toegang": {
          "streng": "Geef elk domein een eigen map met een eigen domeinbeheerder."
        }
      }
    },
    {
      "id": "m3",
      "fase": "kennis",
      "kolom": 2,
      "titel": "Eén AI-tool koppelen",
      "labels": ["agent"],
      "nodig": ["m1"],
      "soort": "ieder",
      "actie": "Laat één AI-tool bij de start van een sessie de index lezen.",
      "waarom": "Begin met één tool. Werkt het daar, dan weet je wat je bij de volgende moet nabouwen.",
      "links": [
        {
          "soort": "instructie",
          "slug": "ai-tools-koppelen",
          "titel": "AI-tools koppelen aan dezelfde kennis"
        },
        {
          "soort": "instructie",
          "slug": "afgeschermde-bronnen-inrichten/5",
          "titel": "Welke AI-tools de kennis mogen lezen",
          "alleenVoor": {
            "toegang": ["streng"]
          }
        }
      ],
      "afgerondAls": "De tool leest de index aan het begin van een sessie.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "koppelen hun eigen tool"]
        ],
        "klein-gemiddeld": [
          ["Iedereen", "koppelt de tool die diegene gebruikt"]
        ]
      }
    },
    {
      "id": "m5",
      "fase": "kennis",
      "kolom": 2,
      "titel": "Algemene kennis aanvullen",
      "labels": ["context", "team"],
      "nodig": ["m1"],
      "soort": "ieder",
      "actie": "Vul de organisatiekennis aan met wat voor iedereen geldt: werkwijze, standaarden, tools en genomen besluiten.",
      "waarom": "Elke AI-sessie begint bij deze kennis. Hoe vollediger en actueler die is, hoe minder je per project opnieuw uitlegt. Projecten bouwen hier later op voort.",
      "links": [
        {
          "soort": "artikel",
          "slug": "gedeeld-kennisgeheugen",
          "titel": "Eén gedeeld kennisgeheugen voor mens en AI"
        },
        {
          "soort": "artikel",
          "slug": "migratiereview-kennis-uit-oude-chats",
          "titel": "De migratiereview: kennis uit oude chats nalopen"
        },
        {
          "soort": "instructie",
          "slug": "korte-opdrachten-instellen/4",
          "titel": "Kennis voorstellen met k-push"
        },
        {
          "soort": "instructie",
          "slug": "kennisreview-houden",
          "titel": "Een wekelijkse kennisreview houden"
        }
      ],
      "afgerondAls": {
        "licht": "De index verwijst naar de werkwijze, minstens één standaard en de belangrijkste besluiten, en een nieuwe sessie kan daar zonder extra uitleg mee werken.",
        "gemiddeld": "Een eigenaar heeft de eerste onderwerpen goedgekeurd: werkwijze, minstens één standaard en de belangrijkste besluiten staan in de index.",
        "streng": "Elk domein heeft zijn eerste kennis, goedgekeurd door de domeinbeheerder, en de index verwijst ernaar."
      },
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "vullen elk een onderwerp aan en lezen dat van de ander"]
        ],
        "klein-gemiddeld": [
          ["Eigenaren", "bepalen welke onderwerpen eerst moeten en keuren goed"],
          ["Bijdragers", "stellen kennis voor via de inbox"]
        ]
      },
      "tips": {
        "grootte": {
          "klein": "Begin klein: werkwijze, toon en de vijf vragen die klanten het vaakst stellen.",
          "groot": "Laat elk team één onderwerp aanleveren via de inbox. Het kernteam voegt samen wat voor iedereen geldt."
        },
        "toegang": {
          "streng": "Zet per domein alleen kennis neer die de domeinbeheerder heeft goedgekeurd. Gevoelige kennis gaat naar de afgeschermde bron."
        }
      }
    },
    {
      "id": "m4",
      "fase": "kennis",
      "kolom": 3,
      "titel": "Eerste kennisronde afronden",
      "mijlpaal": "Kennisbron staat",
      "labels": ["context", "team"],
      "nodig": ["m3", "m5"],
      "soort": "review",
      "actie": "Haal kennis op, stel iets nieuws voor, laat het reviewen en haal de goedgekeurde kennis op in een volgende sessie.",
      "waarom": "Pas als de hele ronde werkt (ophalen, voorstellen, menselijke review, opnieuw ophalen) is de algemene kennis echt gedeeld en in sync. Daarna kunnen projecten aansluiten en kan het harnas groeien.",
      "links": [
        {
          "soort": "artikel",
          "slug": "kennisflow-pull-push-review",
          "titel": "De kennisflow: Pull, Push en Review"
        },
        {
          "soort": "instructie",
          "slug": "korte-opdrachten-instellen",
          "titel": "Stel k-pull, k-push en k-push-deep in"
        }
      ],
      "afgerondAls": {
        "duo-licht": "Beide teamleden hebben een voorstel van de ander verwerkt en zien het terug in een nieuwe sessie.",
        "licht": "Twee collega’s deden elk een voorstel, iemand anders keurde het goed en iedereen haalt het op in een nieuwe sessie.",
        "gemiddeld": "Een bijdrager heeft een voorstel ingediend, een eigenaar heeft het goedgekeurd en de bijdrager haalt het op in een nieuwe sessie.",
        "streng": "Een voorstel is via de domeinbeheerder goedgekeurd en een medewerker zonder schrijfrechten haalt het op."
      },
      "afgerondAlsExtra": {
        "groot": "Het kernteam heeft de samenhang gecontroleerd."
      },
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "doen elk een voorstel en reviewen dat van de ander"]
        ],
        "klein-gemiddeld": [
          ["Bijdrager", "dient een voorstel in"],
          ["Eigenaar", "keurt goed of stuurt terug"]
        ]
      }
    },
    {
      "id": "f1",
      "fase": "projecten",
      "titel": "Eerste project kiezen",
      "labels": ["team"],
      "nodig": ["m4"],
      "soort": "kies",
      "actie": "Kies één lopend project dat als eerste een eigen kennislaag krijgt.",
      "waarom": "De algemene kennis staat en is getest. Met een echte opdracht zie je of die kennis klopt en wat er per project bij komt. Met één project blijft het overzichtelijk.",
      "links": [
        {
          "soort": "artikel",
          "slug": "multi-mind-architectuur",
          "titel": "De Multi-Mind-architectuur"
        },
        {
          "soort": "instructie",
          "slug": "eerste-project-kiezen",
          "titel": "Een eerste project kiezen en aansluiten"
        }
      ],
      "afgerondAls": "Het project is gekozen en iedereen weet waarom juist dit project.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "kiezen samen een project"]
        ],
        "klein-gemiddeld": [
          ["Eigenaren", "kiezen het project"],
          ["Bijdrager", "denkt mee over wat het moet opleveren"]
        ]
      },
      "tips": {
        "grootte": {
          "klein": "Kies een klus die iedereen kent, zodat de hele groep meteen kan meedoen.",
          "groot": "Kies een team dat open staat voor experimenten, niet het drukste of meest gevoelige project."
        },
        "toegang": {
          "streng": "Kies een project binnen één domein. Dan heb je één domeinbeheerder en minder rechten om te regelen."
        }
      },
      "nogAfTeStemmen": "De criteria voor het eerste project zijn nog niet afgestemd.",
      "kolom": 1
    },
    {
      "id": "m2",
      "fase": "projecten",
      "kolom": 2,
      "titel": "Project Mind koppelen",
      "labels": ["context"],
      "nodig": ["f1"],
      "soort": "inricht",
      "actie": "Geef het gekozen project een eigen kennislaag die naar de organisatiekennis verwijst.",
      "waarom": "Projectkennis hoort bij het project; studiokennis bij de organisatie. Zo laadt een sessie alleen wat nodig is.",
      "links": [
        {
          "soort": "artikel",
          "slug": "multi-mind-architectuur",
          "titel": "De Multi-Mind-architectuur"
        },
        {
          "soort": "instructie",
          "slug": "multi-mind-opzetten/5",
          "titel": "Een projectrepository opzetten"
        }
      ],
      "verdieping": [
        {
          "soort": "artikel",
          "slug": "personal-mind-prive-en-gedeeld",
          "titel": "Verdieping: je Personal Mind"
        }
      ],
      "afgerondAls": "Het project heeft een eigen projectlaag die naar de organisatiekennis verwijst, en een sessie in het project haalt beide lagen op.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "een van beiden koppelt, de ander controleert"]
        ],
        "klein-gemiddeld": [
          ["Eigenaar", "koppelt de projectlaag"],
          ["Bijdrager", "test of de projectkennis klopt"]
        ]
      },
      "mijlpaal": "Eerste project aangesloten"
    },
    {
      "id": "h1",
      "fase": "harnas",
      "route": "kennis",
      "titel": "Eén voorstel verwerken",
      "labels": ["team", "context"],
      "nodig": ["m4"],
      "soort": "review",
      "actie": "Laat een kennisbeheerder één voorstel verwerken in de bestaande kennis.",
      "waarom": "Voorstellen stapelen anders op in de inbox. Verwerken betekent samenvoegen tot één leesbaar verhaal, zonder context te verliezen.",
      "links": [
        {
          "soort": "artikel",
          "slug": "kennisflow-pull-push-review",
          "titel": "De kennisflow: Pull, Push en Review"
        },
        {
          "soort": "instructie",
          "slug": "voorstel-verwerken",
          "titel": "Eén voorstel verwerken in de kennis"
        }
      ],
      "verdieping": [
        {
          "soort": "research",
          "slug": "obsidian",
          "titel": "Verdieping: Obsidian"
        }
      ],
      "afgerondAls": "Het voorstel is samengevoegd met de bestaande kennis en het origineel is gearchiveerd.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "om de beurt kennisbeheerder"]
        ],
        "klein-gemiddeld": [
          ["Eigenaar", "verwerkt en archiveert het voorstel"]
        ]
      }
    },
    {
      "id": "h2",
      "fase": "harnas",
      "route": "kennis",
      "titel": "Vast reviewmoment",
      "labels": ["team"],
      "nodig": ["h1"],
      "soort": "review",
      "actie": "Zet een vast moment in de agenda om nieuwe voorstellen samen door te nemen.",
      "waarom": "Een ritme houdt de inbox klein en de kennis actueel, zonder dat iemand eraan hoeft te denken.",
      "links": [
        {
          "soort": "artikel",
          "slug": "kennisflow-pull-push-review",
          "titel": "De kennisflow: Pull, Push en Review"
        },
        {
          "soort": "instructie",
          "slug": "kennisreview-houden",
          "titel": "Een wekelijkse kennisreview houden"
        }
      ],
      "afgerondAls": "Er is minstens één review op het vaste moment gehouden.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "reviewen samen, bijvoorbeeld op vrijdag"]
        ],
        "klein-gemiddeld": [
          ["Eigenaren", "plannen en leiden de review"],
          ["Bijdrager", "geeft context bij eigen voorstellen"]
        ]
      }
    },
    {
      "id": "h2b",
      "fase": "harnas",
      "route": "kennis",
      "titel": "Goedkeuren per domein",
      "labels": ["team", "git"],
      "nodig": ["h1"],
      "alleenVoor": {
        "toegang": ["streng"]
      },
      "soort": "review",
      "actie": "Laat domeinbeheerders voorstellen in hun eigen vakgebied goedkeuren.",
      "waarom": "Eén eigenaar wordt bij veel voorstellen een flessenhals. Per domein beslist wie er het meeste van weet.",
      "links": [
        {
          "soort": "artikel",
          "slug": "rollen-in-de-multi-mind",
          "titel": "Rollen in de Multi-Mind"
        },
        {
          "soort": "instructie",
          "slug": "kennisreview-houden/5",
          "titel": "Goedkeuren per domein in de review"
        },
        {
          "soort": "instructie",
          "slug": "github-strenge-toegang/3",
          "titel": "Goedkeuring per domein vastleggen"
        }
      ],
      "afgerondAls": "Een voorstel is door een domeinbeheerder goedgekeurd, zonder tussenkomst van de eigenaar."
    },
    {
      "id": "h3",
      "fase": "harnas",
      "route": "tools",
      "titel": "Tweede tool, dezelfde kennis",
      "labels": ["agent"],
      "nodig": ["m4"],
      "soort": "ieder",
      "actie": "Laat een collega in een tweede AI-tool dezelfde gevalideerde projectkennis ophalen.",
      "waarom": "Eén waarheid, meerdere AI’s: welke tool iemand ook gebruikt, het antwoord begint bij dezelfde kennis.",
      "links": [
        {
          "soort": "artikel",
          "slug": "een-waarheid-meerdere-ais",
          "titel": "Eén waarheid, meerdere AI’s"
        },
        {
          "soort": "artikel",
          "slug": "kennis-vanuit-elke-ai-tool",
          "titel": "Kennis ophalen en voorstellen vanuit elke AI-tool"
        },
        {
          "soort": "instructie",
          "slug": "tweede-ai-tool-koppelen",
          "titel": "Een tweede AI-tool op dezelfde kennis"
        }
      ],
      "afgerondAls": "In een tweede tool komt dezelfde projectkennis terug.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "een van beiden test met een andere tool"]
        ],
        "klein-gemiddeld": [
          ["Bijdrager", "haalt de kennis op in de eigen tool"]
        ]
      }
    },
    {
      "id": "h4",
      "fase": "harnas",
      "route": "tools",
      "titel": "Voorstellen vanuit elke tool",
      "labels": ["agent", "context"],
      "nodig": ["h3"],
      "soort": "ieder",
      "actie": "Zorg dat je ook vanuit die tweede tool een voorstel kunt doen.",
      "waarom": "Ophalen is de helft. Pas als elke tool ook kan voorstellen, gaat er geen inzicht verloren.",
      "links": [
        {
          "soort": "artikel",
          "slug": "kennis-vanuit-elke-ai-tool",
          "titel": "Kennis ophalen en voorstellen vanuit elke AI-tool"
        },
        {
          "soort": "instructie",
          "slug": "korte-opdrachten-instellen",
          "titel": "Stel k-pull, k-push en k-push-deep in"
        }
      ],
      "afgerondAls": "Er is een voorstel binnengekomen vanuit een tweede tool.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "doen elk een voorstel vanuit een andere tool"]
        ],
        "klein-gemiddeld": [
          ["Bijdrager", "dient een voorstel in vanuit de eigen tool"]
        ]
      }
    },
    {
      "id": "h5",
      "fase": "harnas",
      "route": "werk",
      "titel": "Vaste taak, zelfde instructies",
      "labels": ["agent", "team"],
      "nodig": ["m4", "m2"],
      "soort": "test",
      "actie": "Laat een collega een terugkerende taak uitvoeren en laat een ander die reviewen met dezelfde projectinstructies.",
      "waarom": "Als twee mensen met dezelfde instructies tot hetzelfde resultaat komen, is de werkwijze overdraagbaar.",
      "links": [
        {
          "soort": "research",
          "slug": "connected-workflows",
          "titel": "Connected Workflows"
        },
        {
          "soort": "instructie",
          "slug": "vaste-taak-overdragen",
          "titel": "Een vaste taak overdraagbaar maken"
        }
      ],
      "afgerondAls": "De taak is uitgevoerd en gereviewd met dezelfde projectinstructies.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "een voert uit, de ander reviewt"]
        ],
        "klein-gemiddeld": [
          ["Bijdrager", "voert de taak uit"],
          ["Eigenaar", "reviewt"]
        ]
      }
    },
    {
      "id": "h6",
      "fase": "harnas",
      "route": "werk",
      "titel": "De taak vastleggen als skill",
      "labels": ["mcp"],
      "nodig": ["h5"],
      "soort": "test",
      "actie": "Leg de werkwijze vast als skill in de gedeelde kennis.",
      "waarom": "Een skill maakt de taak herhaalbaar, ook voor iemand die er de eerste keer niet bij was.",
      "links": [
        {
          "soort": "research",
          "slug": "lumos-astro-stacki",
          "titel": "Voorbeeld: Astro, Lumos en Stacki"
        },
        {
          "soort": "instructie",
          "slug": "taak-als-skill-vastleggen",
          "titel": "Een taak vastleggen als skill"
        }
      ],
      "afgerondAls": "De skill staat in de gedeelde kennis en werkt ook bij een tweede persoon.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "een schrijft de skill, de ander test hem"]
        ],
        "klein-gemiddeld": [
          ["Eigenaar", "keurt de skill goed"],
          ["Bijdrager", "test hem op een echte taak"]
        ]
      }
    },
    {
      "id": "h7",
      "fase": "harnas",
      "route": "auto",
      "titel": "Automatisch ophalen",
      "labels": ["mcp"],
      "nodig": ["h4"],
      "soort": "beheer",
      "actie": "Laat de kennis aan het begin van elke sessie vanzelf ophalen.",
      "waarom": "Automatiseer pas wat handmatig werkt. Deze stap opent zodra ophalen en voorstellen in elke gebruikte tool met de hand lukt.",
      "links": [
        {
          "soort": "artikel",
          "slug": "kennisflow-automatiseren",
          "titel": "Kennis delen zonder extra moeite"
        },
        {
          "soort": "instructie",
          "slug": "kennisflow-automatiseren-instellen/6",
          "titel": "Automatisch ophalen testen"
        },
        {
          "soort": "instructie",
          "slug": "kennisflow-automatiseren-instellen",
          "titel": "Kennisflow automatiseren instellen"
        }
      ],
      "afgerondAls": "Een nieuwe sessie begint met de laatste goedgekeurde kennis, zonder handmatige stap.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "zetten het op hun eigen computer aan"]
        ],
        "klein-gemiddeld": [
          ["Eigenaar", "kiest de instellingen"],
          ["Iedereen", "zet het lokaal aan"]
        ]
      }
    },
    {
      "id": "h8",
      "fase": "harnas",
      "route": "auto",
      "titel": "Voorstellen tijdens het werk",
      "labels": ["mcp", "context"],
      "nodig": ["h7"],
      "soort": "ieder",
      "actie": "Laat nieuwe inzichten tijdens het werk als concept klaarzetten voor een voorstel.",
      "waarom": "Wat je onderweg leert, gaat anders verloren. Een hook zet het klaar; jij beslist wat een voorstel wordt.",
      "links": [
        {
          "soort": "artikel",
          "slug": "kennisflow-automatiseren",
          "titel": "Kennis delen zonder extra moeite"
        },
        {
          "soort": "instructie",
          "slug": "kennisflow-automatiseren-instellen/7",
          "titel": "Voorstellen tijdens het werk testen"
        }
      ],
      "afgerondAls": "Er is een voorstel ingediend dat begon als automatisch concept.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "zetten de hooks aan en bekijken de concepten"]
        ],
        "klein-gemiddeld": [
          ["Iedereen", "bekijkt de eigen concepten"],
          ["Eigenaar", "beheert de hooks"]
        ]
      }
    },
    {
      "id": "o1",
      "fase": "opschalen",
      "titel": "Collega stapt zelfstandig in",
      "labels": ["team", "git"],
      "nodig": ["h2", "h4"],
      "extraNodig": {
        "toegang": {
          "streng": ["h2b"]
        }
      },
      "soort": "ieder",
      "actie": "Laat iemand die er niet bij was zonder hulp instappen.",
      "waarom": "Onboarding die zonder uitleg werkt, is het bewijs dat de werkwijze niet aan één persoon hangt.",
      "links": [
        {
          "soort": "instructie",
          "slug": "repository-clonen",
          "titel": "Een GitHub-repository clonen"
        },
        {
          "soort": "instructie",
          "slug": "ai-tools-koppelen",
          "titel": "AI-tools koppelen aan dezelfde kennis"
        },
        {
          "soort": "artikel",
          "slug": "kennisflow-pull-push-review",
          "titel": "De kennisflow"
        },
        {
          "soort": "instructie",
          "slug": "github-strenge-toegang/2",
          "titel": "Een collega aan het juiste team toevoegen",
          "alleenVoor": {
            "toegang": ["streng"]
          }
        }
      ],
      "afgerondAls": "Een nieuwe collega haalt zelfstandig kennis op en dient een voorstel in.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "kijken mee zonder in te grijpen"]
        ],
        "klein-gemiddeld": [
          ["Nieuwe bijdrager", "volgt de instructies"],
          ["Eigenaar", "beoordeelt het eerste voorstel"]
        ]
      },
      "tips": {
        "grootte": {
          "klein": "Laat de nieuwste collega het proberen: die ziet het snelst waar de instructie hapert.",
          "groot": "Laat een ambassadeur een collega uit een ander team begeleiden zonder het zelf voor te doen."
        },
        "toegang": {
          "streng": "Laat iemand van een ander domein instappen, met alleen leesrechten op jouw domein."
        }
      }
    },
    {
      "id": "o2",
      "fase": "opschalen",
      "titel": "Tweede project aansluiten",
      "labels": ["context", "team"],
      "nodig": ["o1", "h6"],
      "soort": "inricht",
      "actie": "Sluit een tweede project aan op dezelfde organisatiekennis.",
      "waarom": "Een tweede project laat zien welke kennis echt van de organisatie is en welke bij het eerste project hoorde.",
      "links": [
        {
          "soort": "instructie",
          "slug": "multi-mind-opzetten",
          "titel": "Multi-Mind opzetten met Claude Code"
        }
      ],
      "verdieping": [
        {
          "soort": "artikel",
          "slug": "persoonlijke-laag-meerdere-organisaties",
          "titel": "Verdieping: meerdere organisaties"
        }
      ],
      "afgerondAls": "Het tweede project haalt de organisatiekennis op en heeft een eigen projectlaag.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "zetten het tweede project samen op"]
        ],
        "klein-gemiddeld": [
          ["Eigenaar", "maakt de projectlaag aan"],
          ["Bijdrager", "werkt erin"]
        ]
      },
      "nogAfTeStemmen": "Een korte uitrolinstructie voor een tweede project is nog een voorstel."
    },
    {
      "id": "o2b",
      "fase": "opschalen",
      "titel": "Uitrollen per team",
      "labels": ["team"],
      "nodig": ["o2"],
      "alleenVoor": {
        "grootte": ["groot"]
      },
      "soort": "kies",
      "actie": "Rol team voor team uit, met een ambassadeur per team.",
      "waarom": "Een grote organisatie neemt een werkwijze niet in één keer over. Per team leren houdt het herkenbaar.",
      "links": [
        {
          "soort": "artikel",
          "slug": "rollen-in-de-multi-mind",
          "titel": "Rollen in de Multi-Mind"
        },
        {
          "soort": "instructie",
          "slug": "uitrollen-per-team",
          "titel": "De Multi-Mind team voor team uitrollen"
        }
      ],
      "afgerondAls": "Minstens één extra team werkt zelfstandig met de kennisronde.",
      "nogAfTeStemmen": "Een uitrolplan per team is nog niet uitgewerkt."
    },
    {
      "id": "o3",
      "fase": "opschalen",
      "titel": "Werkwijze herhaalbaar",
      "mijlpaal": "Opgeschaald",
      "labels": ["team"],
      "nodig": ["o2"],
      "extraNodig": {
        "grootte": {
          "groot": ["o2b"]
        }
      },
      "soort": "kies",
      "actie": "Controleer of het team de werkwijze zonder hulp kan herhalen.",
      "waarom": "Opschalen lukt als eigenaarschap, workflow en onboarding los van het eerste project overeind blijven.",
      "links": [
        {
          "soort": "artikel",
          "slug": "rollen-in-de-multi-mind",
          "titel": "Rollen in de Multi-Mind"
        },
        {
          "soort": "instructie",
          "slug": "werkwijze-herhaalbaar-maken",
          "titel": "Controleren of de werkwijze herhaalbaar is"
        }
      ],
      "afgerondAls": "Er is een eigenaar, een herhaalbare workflow en onboarding die werkt.",
      "rollenVoorProfiel": {
        "duo-licht": [
          ["Beide teamleden", "lopen de voorwaarden samen na"]
        ],
        "klein-gemiddeld": [
          ["Eigenaren", "beslissen of het team klaar is"]
        ]
      },
      "nogAfTeStemmen": "De voorwaarden voor opschalen zijn een voorstel en nog niet afgestemd."
    }
  ],
  "voorbeeldVoortgang": {
    "duo-licht": ["f1", "f2", "f3", "f4", "m1", "m2", "m3", "m4", "m5"],
    "klein-gemiddeld": ["f2"]
  }
};
