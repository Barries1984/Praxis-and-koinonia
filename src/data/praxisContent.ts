import type {
  AcademicTierOption,
  BilingualText,
  CreditMode,
  CreditStatusDefinition,
  DoctoralRuleItem,
  LiteratureLensItem,
  PraxisSetupState,
  ReferenceLinkItem,
  SessionLanguage,
  TrackTopicOption,
  TurnStageDefinition,
} from '../types/praxis';

export const DEFAULT_PRAXIS_STATE: PraxisSetupState = {
  language: 'af',
  academicTier: 'entry',
  creditMode: 'active',
  selectedTopicId: null,
  hasStartedSession: false,
  profile: {
    congregationName: '',
    activePractices: '',
    missingGaps: '',
    workshopNotes: '',
  },
  avatarPrefs: {
    visible: true,
    style: 'illustrated',
  },
  selectedPersona: 'ouderling',
  recentPoolIds: [],
  lastSavedAt: null,
};

export function t(text: BilingualText, lang: SessionLanguage): string {
  return text[lang];
}

export const UI_COPY = {
  brandTitle: 'Koinonia Praxis',
  nav: {
    track: { af: '01. Vlakke', en: '01. Tracks' },
    topic: { af: '02. Onderwerp & Profiel', en: '02. Topic & Profile' },
    simulator: { af: '03. Rolspel', en: '03. Roleplay' },
    about: { af: 'Oor / About', en: 'Oor / About' },
  },
  primaryCta: {
    af: 'Open Oor-gids',
    en: 'Open About Guide',
  },
  hero: {
    kicker: {
      af: 'Suid-Afrikaanse Praktiese Teologie · Pastorale Sorg & Gemeente-profilering',
      en: 'South African Practical Theology · Pastoral Care & Congregational Profiling',
    },
    title: 'Koinonia Praxis: Pastoral Care Observatory',
    subtitle: {
      af: '’n Vlugnabootser vir pastorale werkers - oefen empatie op lewensgetroue scenario’s voordat dit regtig nodig is.',
      en: 'A flight simulator for pastoral workers - practise empathy on life-like scenarios before it is truly needed.',
    },
    historyLine: {
      af: 'Van die sieketroosters (1703) tot onderlinge sorg vandag - ’n tradisie van sorg wat terugkeer na die gemeente.',
      en: 'From the sieketroosters (1703) to mutual care today - a tradition of care returning to the congregation.',
    },
    quickFacts: [
      {
        af: 'Priesterskap van alle gelowiges (onderlinge sorg)',
        en: 'Priesthood of all believers (mutual care)',
      },
      {
        af: 'Osmer se vier take & SA-raamwerke',
        en: 'Osmer’s four tasks & SA frameworks',
      },
      {
        af: 'Aanlyn en vanlyn gereed (plaaslike modus)',
        en: 'Online and offline ready (local mode)',
      },
    ],
  },
  workflowSection: {
    heading: {
      af: 'Hoe Spreekbeurte & Die Werkswinkel Werk',
      en: 'How Turns & The Workshop Work',
    },
    subheading: {
      af: 'Elke oomblik dui duidelik aan wie aan die woord is en hoe teorie en praktyk mekaar aanspreek. Kies enige spreekbeurt hieronder om ’n voorbeeld van die spreekbanier en grense te inspekteer.',
      en: 'Every turn clearly shows who is speaking and how theory and practice converse. Select any turn below to inspect a live preview of its turn banner and safeguarding boundaries.',
    },
    activeTurnLabel: {
      af: 'Aktiewe spreekbeurt-voorskou',
      en: 'Active turn preview',
    },
    safeguardHeading: {
      af: 'Grense & Waarborge vir Hierdie Beurt',
      en: 'Boundaries & Safeguards for This Turn',
    },
  },
  setupSection: {
    heading: {
      af: 'Tuisopstelling, Vlakke & Aanvanklike Gemeenteprofiel',
      en: 'Home Setup, Academic Tiers & Initial Congregational Profile',
    },
    subheading: {
      af: 'Stel jou akademiese vlak, sessietaal en verbindingsmodus in. Alle keuses en profielnotas word plaaslik in jou blaaier gestoor vir deurlopende werkswinkelgebruik.',
      en: 'Configure your academic tier, session language, and readiness mode. All selections and profile notes persist locally in your browser for continuous workshop use.',
    },
    tierHeading: {
      af: '1. Akademiese Vlak & Werkswinkel-diepte',
      en: '1. Academic Tier & Workshop Depth',
    },
    languageHeading: {
      af: '2. Rolspel- & Sessietaal',
      en: '2. Roleplay & Session Language',
    },
    languageHelp: {
      af: 'Skakel glad tussen Afrikaans en Engels vir alle instruksies, spreekbaniere en werkswinkelnotas.',
      en: 'Switch seamlessly between Afrikaans and English across instructions, turn banners, and workshop notes.',
    },
    creditHeading: {
      af: '3. Krediet- & Vanlyn Gereedheidstatus',
      en: '3. Credit & Offline Readiness Status',
    },
    creditHelp: {
      af: 'Simuleer of bestuur hoe die observatorium aktiewe aanlyn-krediete, lae krediet of plaaslike vanlyn-oefening hanteer sonder om sessies te onderbreek.',
      en: 'Manage or test how the observatory handles active credits, low credits, or local offline practice without interrupting your session.',
    },
    profileHeading: {
      af: '4. Aanvanklike Gemeenteprofilering (Teorie vs. Praktyk)',
      en: '4. Initial Congregational Profiling (Theory vs. Practice)',
    },
    profileSub: {
      af: 'Dokumenteer wat reeds lewendig funksioneer teenoor wat ontbreek, voordat jy na Stap 2 se 8 modules en doen-dit-self werkswinkel beweeg.',
      en: 'Document what is actively functioning versus what is missing before moving into Step 2’s 8 modules and do-it-yourself workshop.',
    },
    congregationLabel: {
      af: 'Gemeente, Kring of Werkswinkel-konteks',
      en: 'Congregation, Circuit, or Workshop Context',
    },
    congregationPlaceholder: {
      af: 'bv. NG Gemeente Stellenbosch-Sentraal / Plattelands-streekwerkswinkel',
      en: 'e.g. Urban Fellowship / Rural Circuit Care Workshop',
    },
    activePracticesLabel: {
      af: 'Wat is reeds aktief en gesond in die gemeente?',
      en: 'What is already active and healthy in the congregation?',
    },
    activePracticesPlaceholder: {
      af: 'bv. Kosvoorsiening tydens siekte, wyksgebedsgroepe, informele gasvryheid...',
      en: 'e.g. Meal support during illness, home care circles, warm Sunday welcome...',
    },
    missingGapsLabel: {
      af: 'Wat ontbreek of wys ’n teorie-praktyk gaping?',
      en: 'What is missing or reveals a theory–practice gap?',
    },
    missingGapsPlaceholder: {
      af: 'bv. Oorlaaide ouderlinge, stil pyn by jong gesinne, gebrek aan luisteropleiding sonder kitsoplossings...',
      en: 'e.g. Burned-out elders, silent grief among young families, rushed advice instead of listening...',
    },
    notesLabel: {
      af: 'Aanvanklike Refleksie & Werkswinkel-doelwit',
      en: 'Initial Reflection & Workshop Goal',
    },
    notesPlaceholder: {
      af: 'bv. Rus 12 lidmate toe vir nie-dwingende onderlinge sorg en duidelike verwysingsgrense...',
      en: 'e.g. Equip 12 congregants for non-coercive mutual care and clear referral boundaries...',
    },
    resetButton: {
      af: 'Herstel Opstelling',
      en: 'Reset Setup',
    },
    resetDone: {
      af: 'Opstelling en profielnotas is teruggestel.',
      en: 'Setup and profile notes have been reset.',
    },
    savedNotice: {
      af: 'Outomaties plaaslik gestoor',
      en: 'Saved automatically locally',
    },
  },
  readinessStrip: {
    heading: {
      af: 'Stap 1 Gereedheidsopsomming · Reg vir Stap 2',
      en: 'Step 1 Readiness Summary · Ready for Step 2',
    },
    tierLabel: { af: 'Gekose Vlak', en: 'Selected Tier' },
    langLabel: { af: 'Sessietaal', en: 'Session Language' },
    modeLabel: { af: 'Werkswinkelmodus', en: 'Workshop Mode' },
    profileLabel: { af: 'Gemeenteprofiel', en: 'Congregational Profile' },
    profileComplete: { af: 'Ingevul', en: 'Populated' },
    profileEmpty: { af: 'Opsioneel / Nog leeg', en: 'Optional / Empty' },
    nextStepNote: {
      af: 'Stap 2 sal hierop voortbou met 8 pastorale sorg-modules, diepgaande gemeente-gapingsprofilering, die herhaalbare DIY-werkswinkelgids en geverifieerde teologiese literatuurroetes.',
      en: 'Step 2 builds directly on these settings with 8 pastoral care modules, deep congregational gap profiling, the repeatable DIY workshop guide, and verified theological literature routes.',
    },
  },
  about: {
    title: {
      af: 'Oor Koinonia Praxis: Pastorale Sorg-Observatorium',
      en: 'About Koinonia Praxis: Pastoral Care Observatory',
    },
    close: { af: 'Sluit', en: 'Close' },
    sections: [
      {
        heading: {
          af: 'Historiese Ontwikkeling van Pastorale Sorg in Suid-Afrika',
          en: 'Historical Development of Pastoral Care in South Africa',
        },
        body: {
          af: 'Van die sewentiende-eeuse sieketroosters tot hedendaagse onderlinge sorg in die gemeente.',
          en: 'From seventeenth-century sieketroosters to contemporary mutual care in the congregation.',
        },
        eras: [
          {
            label: {
              af: 'ERA 1 — Vroeë Koloniale Oorsprong & die VOC-Tydperk (17de–18de eeu)',
              en: 'ERA 1 — Early Colonial Origins & the VOC Period (17th–18th Century)',
            },
            text: {
              af: 'Die vroegste georganiseerde vorme van pastorale sorg in Suid-Afrika gaan terug na die “sieketroosters” wat op VOC-skepe op pad na die Ooste verby die Kaap diens gedoen het. Ná die stigting van die Kaapse nedersetting het amptelike geloofsgemeenskappe tot stand gekom. Teen 1703 het die kerkraad van die NG Kerk in Kaapstad die militêre personeel by die Kasteel as ’n afsonderlike groep geïdentifiseer wat gerigte pastorale bediening nodig gehad het.',
              en: 'The first organised forms of pastoral care in South Africa trace back to the “sieketroosters” who served on VOC ships passing the Cape en route to the East. After the Cape settlement was founded, official faith communities formed. By 1703 the church council of the NG Kerk in Cape Town had identified the military personnel at the Castle as a specific group needing targeted pastoral ministry.',
            },
          },
          {
            label: {
              af: 'ERA 2 — Die 19de Eeu & die Opkoms van die Veldprediker',
              en: 'ERA 2 — The 19th Century & the Rise of the Veldprediker',
            },
            text: {
              af: 'Met die eerste Britse besetting in 1795 en regdeur die 19de eeu het gevestigde Britse en Anglikaanse kapelaanskapstrukture ontstaan om troepe te bedien, terwyl heelwat ander kerklike bediening deeltyds deur burgerlike predikante gedra is. Binne die Afrikaanse kerktradisie het ’n eiesoortige veldvorm van pastorale sorg tydens die Basoeto-oorlog van 1865 gegroei toe predikante saam met die burgers uitgestuur is. Dit het tydens die Anglo-Boereoorlog (1899–1902) tot volle bloei gekom in die amptelike rol van die “Veldprediker”, wat troepe op die slagveld vergesel en pastorale sorg in krygsgevangene- en konsentrasiekampe gebied het.',
              en: 'With the first British occupation in 1795 and through the 19th century, established British and Anglican chaplaincy structures appeared to serve troops, while much other church ministry was carried by civilian ministers part-time. Within the Afrikaans church tradition a distinct field form of pastoral care grew during the Basoeto War of 1865, when ministers were sent with the burghers. This flourished in the Anglo-Boer War (1899–1902) in the official role of the “Veldprediker”, who accompanied troops on the battlefield and offered pastoral care in prisoner-of-war and concentration camps.',
            },
          },
          {
            label: {
              af: 'ERA 3 — Die 20ste Eeu: Institusionalisering en Klerikalisering',
              en: 'ERA 3 — The 20th Century: Institutionalisation and Clericalisation',
            },
            text: {
              af: 'Ná die Unie van Suid-Afrika (1910) en die totstandkoming van die Unieverdedigingsmag (1912) is deeltydse en voltydse pastorale versorgers formeel oor kerkverbande heen geïnstitusionaliseer en georden. Deur die loop van die 20ste eeu het pastorale sorg in die gemeentelewe egter toenemend ’n klerikale, predikant-gesentreerde funksie geword. Die klem het verskuif na formele institusionele huisbesoek en krisisberadingsmodelle wat alleen deur die geordende leraar behartig is, waardeur die gemeente se eie agentskap in onderlinge sorg grootliks verlore gegaan het.',
              en: 'After the Union of South Africa (1910) and the Union Defence Force (1912), part-time and full-time pastoral carers were formally institutionalised and ordained across denominations. But through the 20th century pastoral care in congregational life increasingly became a clerical, minister-centred function. Focus shifted to formal institutional home visiting and crisis counselling models handled by the ordained minister alone, and the congregation’s own agency in mutual care was largely lost in the process.',
            },
          },
          {
            label: {
              af: 'ERA 4 — Hedendaagse Ontwikkeling: Herbesinning en Onderlinge Sorg',
              en: 'ERA 4 — Contemporary Development: Reimagining Care and Onderlinge Sorg',
            },
            text: {
              af: 'Onlangse Suid-Afrikaanse prakties-teologiese navorsing (onder andere deur John Klaasen, Christopher Magezi, en Roeland, Breed & Denton) wys op ’n geleefde historiese probleem van verskraalde pastorale sorg en ’n gaping tussen akademiese besinning en alledaagse bedieningspraktyk op grondvlak. In die mees onlangse teologiese ontwikkeling (in aansluiting by Jan van Arkel, Daniël Louw en Malan Nel) word pastorale sorg herdefinieer: weg van die opvatting dat dit die uitsluitlike eiendom van die leraar of terapeutiese spesialis is, na informele intreevlak-onderlinge sorg waar die hele gemeente deur charismata en Trinitaries-relasionele verbondenheid (koinonia, cura vitae) verantwoordelikheid vir mekaar se holistiese welstand opneem.',
              en: 'Recent South African practical-theological research (among others John Klaasen, Christopher Magezi, and Roeland, Breed & Denton) points to a lived historical problem of diminished pastoral care and a gap between academic reflection and everyday ministry practice at ground level. In the most recent theological development (drawing on Jan van Arkel, Daniël Louw and Malan Nel) pastoral care is being redefined: away from the idea that it is the exclusive property of the minister or therapeutic specialist, toward informal entry-level mutual care (onderlinge sorg), where the whole congregation through charismata and Trinitarian-relational belonging (koinonia, cura vitae) takes responsibility for each other’s holistic wellbeing.',
            },
          },
        ],
        closingLine: {
          af: 'Hierdie navorsing en die Koinonia Praxis Observatory is ’n antwoord op daardie historiese verskraling - ’n poging om onderlinge sorg weer in die hande van die gemeente te plaas.',
          en: 'This research and the Koinonia Praxis Observatory answer that historical diminishment - an attempt to place mutual care back in the hands of the congregation.',
        },
      },
      {
        heading: {
          af: 'Waarom ’n Simulator?',
          en: 'Why a Simulator?',
        },
        body: {
          af: 'Suid-Afrikaanse prakties-teologiese navorsing (onder andere Klaasen en Magezi) wys reeds lank op verskraalde pastorale sorg in gemeentes en ’n wye kloof tussen die teorie wat studente in die klaskamer leer en die morsige werklikheid waar mense werklik seerkry. Wanneer ’n student voor iemand sit wat in regte pyn verkeer, stort die teorie dikwels in duie. Statiese handboeke en tradisionele doktorale aanbevelings lees soos ’n stowwerige handleiding. Koinonia Praxis is nie ’n handboek nie — dit is ’n vlugnabootser vir pastorale werkers: ’n dinamiese, interaktiewe omgewing waar empatie geoefen, getoets en gevorm kan word voordat dit werklik nodig is.',
          en: 'South African practical-theological research (Klaasen; Magezi) has long pointed to diminished pastoral care in congregations and a wide gap between the theory students learn in class and the messy reality where people actually hurt. When a student sits in front of someone in real pain, the theory often collapses. Static handbooks and traditional doctoral recommendations read like a stiff manual. Koinonia Praxis is not a textbook — it is a flight simulator for pastoral workers: a dynamic, interactive environment where empathy can be practised, tested and formed before it is needed.',
        },
      },
      {
        heading: {
          af: 'Die Sagte Versorger: Dwang- en Omseiling-monitering',
          en: 'The Gentle Communication Coach',
        },
        body: {
          af: 'Die stelsel monitor reaksies intyds en spoor dwingende taal (“jy moet”, “jy behoort”, “bid net”) sowel as geestelike omseiling op — die neiging om geloof as ’n pleister te gebruik ten einde die werklike pyn te vermy. Opsporing maak nie die student beskaamd nie; dit dwing ’n rustige stilhou-oomblik af en nooi tot ’n ander, meer deernisvolle reaksie. ’n Tweede waarborg is die drievlak-grens: sodra ’n gesprek kliniese terrein betree, bring die simulasie die gesprek tot stilstand en moedig ’n etiese verwysing na ’n gepaste professionele persoon aan. Veiligheid troef geheimhouding.',
          en: 'The system monitors responses in real time and detects coercive language (“you must”, “you should”, “just pray”) and what is called spiritual bypassing — using faith as a plaster to avoid the real pain. Detection does not shame the learner; it forces a pause and invites a different response. A second safeguard is the three-level boundary: when a conversation moves into clinical territory, the simulation stops and prompts an ethical referral to an appropriate professional. Safety overrides secrecy.',
        },
      },
      {
        heading: {
          af: 'Skalering, Vennootskappe en die Toekoms',
          en: 'Scaling, Partnerships and the Future',
        },
        body: {
          af: 'Individuele opleiding alleen is nie genoeg nie. Ojo en Orley (2024) stel ’n omvattende strategiese raamwerk voor vir opleiding, kapasiteitsbou en samewerkende institusionele vennootskappe — universiteite en gemeenskappe kan nie langer in afgesonderde silo’s funksioneer nie. Instellings soos die Pan-African Christian University (PACU) demonstreer dit reeds in die Afrika-konteks deur aanlyn opleiding met teleterapie- en mHealth-oplossings te kombineer om opleiding na die mense toe te bring eerder as die mense na die opleiding toe. Koinonia Praxis is vir dieselfde trajek ontwerp: van ’n enkele student, na ’n kohort, na ’n netwerk van praktisyns oor uiteenlopende kontekste heen.',
          en: 'Individual training is not enough. Ojo and Orley (2024) propose a comprehensive strategic framework for training, capacity building and collaborative institutional partnerships — universities and communities can no longer work in silos. Institutions such as the Pan-African Christian University (PACU) already demonstrate this in the African context, combining online training with tele-therapy and mHealth solutions to bring training to the people rather than the people to the training. Koinonia Praxis is built for that same trajectory: from a single learner, to a cohort, to a network of practitioners across contexts.',
        },
      },
      {
        heading: {
          af: 'Doel & Oogmerk: Teorie-na-Praktyk Brug',
          en: 'Purpose & Goal: Bridging Theory and Practice',
        },
        body: {
          af: 'Koinonia Praxis help gemeentes, studente en teologiese fasiliteerders om die gaping tussen akademiese pastorale teorie en geleefde gemeentepraktyk sigbaar te maak. Deur gestruktureerde profilering (“wat is aktief vs. wat ontbreek in die gemeente”) en ’n herhaalbare proses en doen-dit-self werkswinkel word gemeentes toegerus vir onderlinge sorg en die priesterskap van alle gelowiges.',
          en: 'Koinonia Praxis helps congregations, students, and theological facilitators make the gap between academic pastoral theory and lived congregational practice visible. Through structured profiling (“what is active vs. what is missing”) and a repeatable do-it-yourself workshop process, congregations are equipped for mutual care and the priesthood of all believers.',
        },
      },
      {
        heading: {
          af: 'Waarom Dit Gebou Is: Suid-Afrikaanse Praktiese Teologie',
          en: 'Why It Was Built: South African Practical Theology',
        },
        body: {
          af: 'Gegrond in Suid-Afrikaanse praktiese teologie en voorgeskrewe universiteitsraamwerke—soos Richard Osmer se vier take (Beskrywend-Empiries, Interpretatief, Normatief, Pragmaties), Daniël Louw se pastorale antropologie en hoopteologie, Malan Nel se gemeente-opbou en J. de Jongh van Arkel se sistemiese pastoraat—bied hierdie instrument gestruktureerde begeleiding sonder duimsuig of oppervlakkige kitsantwoorde.',
          en: 'Grounded in South African practical theology and prescribed university frameworks—such as Richard Osmer’s four tasks (Descriptive-Empirical, Interpretive, Normative, Pragmatic), Daniël Louw’s pastoral anthropology, Malan Nel’s congregational development, and J. de Jongh van Arkel’s systemic care—this observatory provides structured formation rather than guesswork or ad-hoc opinions.',
        },
      },
      {
        heading: {
          af: 'Integriteit, Waarborge & Verwysingsgrense',
          en: 'Integrity, Safeguards & Referral Boundaries',
        },
        body: {
          af: 'Elke spreekbeurt en werkswinkel-refleksie skakel na identifiseerbare teologiese temas (Trinitariese/relasionele teologie, pneumatologie en charismata, leierskap, relasionele welstand) sonder om ooit fiktiewe aanhalings of bladsynommers te versin. Dwingende taal (“moet”, “net”, “must”, “should”, “just”) en geestelike omseiling (“bid net meer”, “dis God se wil”) word aktief uitgewys, en wedersydse pastorale sorg word duidelik onderskei van kliniese diagnose of krisisingryping (“rooi vlae” en professionele verwysings).',
          en: 'Every prompt and workshop reflection links to identifiable study themes and verified frameworks (relational/Trinitarian theology, pneumatology and charismata, leadership, relational well-being) without ever inventing quotes or page numbers. Coercive phrasing (“must”, “should”, “just”, “moet”, “net”) and spiritual bypassing (“just pray harder”, “it is God’s will”) are actively flagged, and mutual care is clearly distinguished from clinical diagnosis or crisis intervention (“red flags” and professional referrals).',
        },
      },
      {
        heading: {
          af: 'Metodologiese Afbakening (Kerkverlaters & Databronne)',
          en: 'Methodological Scope (Church Leavers & Sources)',
        },
        body: {
          af: 'Die tema van kerkverlaters word uitsluitlik hanteer as ’n teoretiese en literatuur-lens om sistemiese sorg-gapings te verstaan—nie as ’n empiriese veldonderhoud-kohort nie. Die toepassing doen geen lewendige “scraping” van eksterne universiteitsdatabasisse of Google Scholar nie; dit werk met geverifieerde kerntemas en veilige studiekontekste.',
          en: 'Church leavers (“kerkverlaters”) are treated strictly as a theoretical and literature lens to illuminate systemic care gaps—never as an empirical field-interview cohort. This application performs no live scraping of external university databases or Google Scholar, relying instead on curated, verified concepts and safe study links.',
        },
      },
    ],
    closingLine: {
      af: 'As kunsmatige intelligensie ons gebrek aan empatie en ons neiging tot geestelike manipulasie so pynlik akkuraat kan uitwys, kan dieselfde algoritmes dalk die spieël word wat ons leer wat dit beteken om werklik menslik en opreg deernisvol te wees.',
      en: 'If artificial intelligence can point out our lack of empathy and our tendency toward spiritual manipulation so painfully accurately, those same algorithms may become the mirror that teaches us what it means to be truly human and genuinely compassionate.',
    },
  },
} as const;

export const ACADEMIC_TIERS: AcademicTierOption[] = [
  {
    id: 'entry',
    code: 'Gemeenskap / Groepe',
    nqfLabel: {
      af: 'Kerkgroepe, Lidmate & Maatskaplike Sorg',
      en: 'Church Groups, Community & Social Services',
    },
    title: {
      af: 'Intreevlak · Gemeenskap & Onderlinge Sorg',
      en: 'Entry-Level · Community & Mutual Care',
    },
    subtitle: {
      af: 'Praktiese onderlinge sorg, stem-rolspel & verwysingsgrense',
      en: 'Practical mutual care, voice roleplay & referral boundaries',
    },
    description: {
      af: 'Bedien kerkgroepe, gemeentelede in die gemeenskap en maatskaplike dienswerkers eerder as akademiese eksamens. Oefen aandagtige luister, toeganklike stem-rolspel en veilige verwysing sonder teologiese jargon.',
      en: 'Serves church care groups, community-facing members, and social-services partners rather than academic grading. Practices attentive listening, accessible voice roleplay, and safe referrals without heavy jargon.',
    },
    theologicalFocus: {
      af: 'Onderlinge sorg · Luister sonder om te forseer · Duidelike verwysings',
      en: 'Mutual care · Listening without forcing · Clear community referrals',
    },
    workshopScope: {
      af: 'Kleingroep-, wyk- & gemeenskapswerksessies',
      en: 'Small-group, ward & community care sessions',
    },
  },
  {
    id: 'honours',
    code: 'NQF 8–9',
    nqfLabel: {
      af: 'Universiteitsillabus · Honneurs & Meesters',
      en: 'University Syllabus · Honours / Master’s',
    },
    title: {
      af: 'Honneurs / Meestersvlak',
      en: 'Honours / Master’s',
    },
    subtitle: {
      af: 'Universiteitsvereistes, magsdinamika & Osmer-integrasie',
      en: 'University syllabus alignment, power dynamics & integration',
    },
    description: {
      af: 'Sluit aan by Suid-Afrikaanse universiteit-sillabusse vir Praktiese Teologie. Ontleed gesagsverhoudinge, geestelike omseiling, gedragswetenskaplike integrasie en Osmer se vier take.',
      en: 'Aligned to South African university Practical Theology syllabi and study requirements. Analyzes authority asymmetries, spiritual bypassing, behavioral integration, and Osmer’s four tasks.',
    },
    theologicalFocus: {
      af: 'Osmer (Interpretatief & Normatief) · Beskerming · Leierskapsetiek',
      en: 'Osmer (Interpretive & Normative) · Safeguarding · Leadership ethics',
    },
    workshopScope: {
      af: 'Seminaar-, kerkraad- & bedieningspan-evaluasie',
      en: 'Seminary, church council & ministry-team evaluation',
    },
  },
  {
    id: 'doctoral',
    code: 'NQF 10',
    nqfLabel: {
      af: 'Navorsingsvlak · PhD / DTh',
      en: 'Doctoral Research · NQF Level 10',
    },
    title: {
      af: 'Doktoraal · Navorsing, Reëls & Praktyk',
      en: 'Doctoral · Research, Rules & Praxis',
    },
    subtitle: {
      af: 'Epistemologie, werklike reëls, gevorderde klank & verwysingsskakels',
      en: 'Epistemology, real-world rules, advanced audio & reference links',
    },
    description: {
      af: 'Ontsluit volle gemeenteprofilering (aktief vs. ontbreek), werklike pastorale reëls en etiese protokolle, gevorderde stem-/pasgemaakte praktyk, die kerkverlaters-literatuurlens en geverifieerde navorsingskakels.',
      en: 'Unlocks full congregational profiling (active vs. missing), real-world pastoral rules and governance protocols, advanced voice/custom practice, the church-leavers literature lens, and verified reference links.',
    },
    theologicalFocus: {
      af: 'Epistemologiese rekenskap · Trinitariese hermeneutiek · Kerkverlaters-lens',
      en: 'Epistemological accountability · Trinitarian hermeneutics · Literature links',
    },
    workshopScope: {
      af: 'Empiries-teologiese werkswinkelontwerp & fasiliteringspakket',
      en: 'Empirical-theological workshop design & facilitator pack',
    },
  },
];

export const TURN_STAGES: TurnStageDefinition[] = [
  {
    id: 'context',
    order: '01',
    speakerRole: {
      af: 'Konteks & Profilering',
      en: 'Context & Profiling',
    },
    title: {
      af: 'Situasie, Plek & Teorie-Praktyk Gaping',
      en: 'Situation, Time/Place & Theory–Practice Gap',
    },
    summary: {
      af: 'Stel die geleefde gemeente-konteks vas: wie betrokke is, wat aktief funksioneer en waar ’n sorg-gaping sigbaar word.',
      en: 'Establishes the lived congregational context: who is present, what is active, and where a care gap emerges.',
    },
    detail: {
      af: 'Voordat enigiemand praat, karteer hierdie beurt die beskrywend-empiriese werklikheid (Osmer Taak 1) sodat sorg nooit in die lug hang nie.',
      en: 'Before anyone speaks, this turn maps the descriptive-empirical reality (Osmer Task 1) so care is anchored in real context rather than abstraction.',
    },
    sampleBanner: {
      af: 'BEURT 1 · KONTEKS & PROFILERING — Dinsdagaand ná kerkraadsvergadering, voorstedelike gemeente',
      en: 'TURN 1 · CONTEXT & PROFILING — Tuesday evening after council meeting, suburban congregation',
    },
    sampleTranscript: {
      af: 'Aktief in gemeente: formele siekebesoek-rooster. Gaping geïdentifiseer: vier jong gesinne het stilweg onttrek ná werkverlies sonder dat wyksleiers oor emosionele en sistemiese druk gevra het.',
      en: 'Active in congregation: formal hospital-visitation roster. Identified gap: four young families quietly withdrew following job losses without ward leaders asking about emotional or systemic strain.',
    },
    safeguardNote: {
      af: 'Kerkverlaters en onttrekkingspatrone word deur literatuurlense vertolk—geen veralgemening of etikettering sonder empatiese luister nie.',
      en: 'Withdrawal and church-leaving patterns are interpreted through literature lenses—no stereotyping or labeling without empathetic listening.',
    },
  },
  {
    id: 'persona',
    order: '02',
    speakerRole: {
      af: 'Rolspeler / Persona',
      en: 'Persona Speaking',
    },
    title: {
      af: 'Stem van die Predikant, Ouderling of Lidmaat',
      en: 'Voice of Predikant, Elder, or Congregant',
    },
    summary: {
      af: '’n Duidelik gemerkte persona (bv. Tradisionele Predikant, Uitgebrande Ouderling, Geïsoleerde Lidmaat of Pasgemaakte Persona) praat via stem of plaaslike teks-terugval.',
      en: 'A clearly labeled persona (e.g. Traditional Predikant, Burned-Out Elder, Isolated Congregant, or Custom Persona) speaks via voice/speech or automatic local text fallback.',
    },
    detail: {
      af: 'Jy weet altyd presies wie aan die woord is. Wanneer spraak of aanlyn-krediet onbeskikbaar is, skakel die persona naatloos oor na plaaslike teksweergawe.',
      en: 'You always know exactly who is speaking. When speech synthesis or online credits are unavailable, the persona transitions seamlessly to local text playback.',
    },
    sampleBanner: {
      af: 'BEURT 2 · ROLSPELER (UITGEBRANDE OUDERLING) — “Ek probeer almal aan die gang hou…”',
      en: 'TURN 2 · PERSONA SPEAKING (BURNED-OUT ELDER) — “I am trying to hold everyone together…”',
    },
    sampleTranscript: {
      af: '“Ek besoek ses huise ’n week, maar mense vra steeds hoekom die kerk nie genoeg doen nie. Ek voel skuldig as ek nee sê, en eerlikwaar wonder ek of ek net moet bedank.”',
      en: '“I visit six homes a week, yet people still ask why the church isn’t doing enough. I feel guilty saying no, and honestly I wonder if I should just step down.”',
    },
    safeguardNote: {
      af: 'Herken magsdinamika en rol-oorlading; moenie die rolspeler se uitputting met vrome pligsgevoel vererger nie.',
      en: 'Recognize power dynamics and role overload; do not compound the persona’s exhaustion with pious duty.',
    },
  },
  {
    id: 'student',
    order: '03',
    speakerRole: {
      af: 'Jou Spreekbeurt',
      en: 'Your Turn (Participant)',
    },
    title: {
      af: 'Kiesbare Opsies of Eie Pastorale Reaksie',
      en: 'Selectable Options or Custom Pastoral Response',
    },
    summary: {
      af: 'Jy antwoord as student, medegelowige of fasiliteerder—deur keuse-opsies te vergelyk of jou eie antwoord te formuleer.',
      en: 'You respond as student, fellow believer, or facilitator—comparing structured response options or writing your own response.',
    },
    detail: {
      af: 'Die beurt toets of jy ruimte skep vir menswaardigheid en agentskap, en of daar onbedoelde dwingende taal (“moet”, “net”) of geestelike omseiling insluip.',
      en: 'This turn checks whether your words uphold dignity and agency, or slip into coercive phrasing (“must”, “should”, “just”) and spiritual bypassing.',
    },
    sampleBanner: {
      af: 'BEURT 3 · JOU SPREEKBEURT — Aandagtige reaksie sonder kitsoplossings',
      en: 'TURN 3 · YOUR TURN — Attentive response without quick fixes',
    },
    sampleTranscript: {
      af: '“Dit klink uitputtend om daardie verwagting alleen te dra. Wat maak hierdie las vir jou op die oomblik die swaarste, en hoe kan ons saam kyk na gedeelde sorg eerder as om alles op jou skouers te laat rus?”',
      en: '“Carrying that expectation alone sounds exhausting. What feels heaviest in this season for you right now, and how might we look at shared mutual care rather than leaving everything on your shoulders?”',
    },
    safeguardNote: {
      af: 'Vermy “Jy moet net meer vertrou” of “Dis God se wil dat jy dien”. Bevorder toestemming en gedeelde charismata.',
      en: 'Avoid “You just need to trust more” or “God wants you to push through.” Foster consent and shared charismata.',
    },
  },
  {
    id: 'supervisor',
    order: '04',
    speakerRole: {
      af: 'Studieleier / Werkswinkel-Refleksie',
      en: 'Supervisor & Workshop Reflection',
    },
    title: {
      af: 'Osmer, Holisme, Rooi Vlae & DIY-Werkswinkel',
      en: 'Osmer, Holism, Red Flags & DIY Workshop',
    },
    summary: {
      af: 'Evalueer die gesprek deur Osmer se vier take, holistiese dimensies, verwysingsgrense en konkrete werkswinkel-stappe vir die gemeente.',
      en: 'Evaluates the exchange across Osmer’s four tasks, holistic care dimensions, referral boundaries, and concrete DIY congregational workshop takeaways.',
    },
    detail: {
      af: 'Onderskei wedersydse pastoraat skerp van kliniese terapie of krisisingryping (“rooi vlae”) en bied ’n herhaalbare werkswinkel-oefening vir die gemeente.',
      en: 'Sharpens the boundary between mutual pastoral care and clinical diagnosis or crisis intervention (“red flags”), offering a repeatable workshop step.',
    },
    sampleBanner: {
      af: 'BEURT 4 · STUDIELEIER / WERKSWINKEL-REFLEKSIE — Osmer-ontleding & Holistiese Spieël',
      en: 'TURN 4 · SUPERVISOR / WORKSHOP REFLECTION — Osmer Analysis & Holistic Mirror',
    },
    sampleTranscript: {
      af: 'Normatiewe refleksie: Jy het die las verskuif van indiwiduele heldedom na onderlinge sorg (1 Kor. 12-charismata). Let wel op tekens van kliniese uitbranding of depressie wat professionele mediese/sielkundige verwysing verg.',
      en: 'Normative reflection: You shifted the burden from solitary heroism toward mutual care (charismata). Stay alert to signs of clinical burnout or depression requiring professional medical or psychological referral.',
    },
    safeguardNote: {
      af: 'Geen versinde bladsynommers of aanhalings nie; elke evalueringspunt skakel na geverifieerde prakties-teologiese temas.',
      en: 'No fabricated page numbers or quotes; every evaluation point links to verified practical-theology themes.',
    },
  },
];

export const CREDIT_STATUS_OPTIONS: Record<CreditMode, CreditStatusDefinition> = {
  active: {
    mode: 'active',
    label: { af: 'Aktief · Aanlyn Gereed', en: 'Active · Online Ready' },
    shortTag: { af: 'AKTIEF', en: 'ACTIVE' },
    noticeTitle: {
      af: 'Volle Sessie- & Stemgereedheid Aktief',
      en: 'Full Session & Voice Readiness Active',
    },
    noticeBody: {
      af: 'Aanlyn rolspel-stemondersteuning en begeleide refleksie is beskikbaar. Plaaslike berging bly altyd as rugsteun aktief.',
      en: 'Online roleplay voice support and guided reflection are available. Local browser storage always stays active as backup.',
    },
    actionLabel: { af: 'Kies Aktief', en: 'Select Active' },
  },
  low: {
    mode: 'low',
    label: { af: 'Lae Krediet · Waarskuwing', en: 'Low Credits · Advisory' },
    shortTag: { af: 'LAAG', en: 'LOW' },
    noticeTitle: {
      af: 'Lae Kredietbalans — Naatlose Plaaslike Oorskakeling Gereed',
      en: 'Low Credit Balance — Seamless Local Fallback Ready',
    },
    noticeBody: {
      af: 'Aanlyn stemkrediete raak min. Jy kan steeds voortgaan met volle teks-gebaseerde rolspel, gemeenteprofilering en werkswinkel-ontwerp sonder onderbreking.',
      en: 'Online voice credits are running low. You can continue uninterrupted with text-based roleplay, congregational profiling, and workshop planning, or top up when needed.',
    },
    actionLabel: { af: 'Toets Lae Krediet', en: 'Preview Low State' },
  },
  offline: {
    mode: 'offline',
    label: { af: 'Vanlyn / Plaaslike Oefenmodus', en: 'Offline / Local Practice Mode' },
    shortTag: { af: 'VANLYN', en: 'OFFLINE' },
    noticeTitle: {
      af: 'Plaaslike & Vanlyn Werkswinkelmodus Aktief',
      en: 'Local & Offline Workshop Mode Active',
    },
    noticeBody: {
      af: 'Ontwerp vir gebiede met beperkte internet of plaaslike Windows-gebruik. Alle gevallestudies, teks-rolspel, Osmer-rubrieke en profielnotas werk volledig plaaslik.',
      en: 'Built for low-connectivity settings and standalone local use. All case studies, text roleplay, Osmer rubrics, and profile notes run locally without network dependency.',
    },
    actionLabel: { af: 'Gebruik Plaaslike Modus', en: 'Use Local Mode' },
  },
};

export const LITERATURE_LENSES: LiteratureLensItem[] = [
  {
    scholarOrFramework: 'Richard R. Osmer',
    domain: {
      af: 'Vier Prakties-Teologiese Take',
      en: 'Four Practical Theological Tasks',
    },
    coreContribution: {
      af: 'Beskrywend-Empiries (Wat gebeur?), Interpretatief (Hoekom gebeur dit?), Normatief (Wat behoort te gebeur?) en Pragmaties (Hoe reageer ons?).',
      en: 'Descriptive-Empirical (What is going on?), Interpretive (Why is it going on?), Normative (What ought to be going on?), and Pragmatic (How might we respond?).',
    },
    verifiedStudyKeywords: 'Osmer · Practical Theology Introduction · Four Tasks',
  },
  {
    scholarOrFramework: 'Daniël J. Louw',
    domain: {
      af: 'Pastorale Antropologie & Cura Vitae',
      en: 'Pastoral Anthropology & Cura Vitae',
    },
    coreContribution: {
      af: 'Holistiese sorg vir menslike waardigheid, hoop, sin en geestelike weerbaarheid binne geleefde konteks en lyding.',
      en: 'Holistic care for human dignity, hope, meaning, and spiritual resilience within lived context and suffering.',
    },
    verifiedStudyKeywords: 'Louw · Cura Vitae · Pastoral Hermeneutics',
  },
  {
    scholarOrFramework: 'Malan Nel',
    domain: {
      af: 'Gemeente-opbou & Priesterskap van Gelowiges',
      en: 'Congregational Development & Mutual Ministry',
    },
    coreContribution: {
      af: 'Gemeente as dienende koinonia waar leierskap lidmate toerus vir onderlinge sorg eerder as om alle bediening te monopoliseer.',
      en: 'Congregation as serving koinonia where leadership equips members for mutual care rather than monopolizing ministry.',
    },
    verifiedStudyKeywords: 'Malan Nel · Gemeente-opbou · Identity-Driven Church',
  },
  {
    scholarOrFramework: 'J. de Jongh van Arkel',
    domain: {
      af: 'Sistemiese & Kontekstuele Pastoraat',
      en: 'Systemic & Contextual Pastoral Care',
    },
    coreContribution: {
      af: 'Onderskei vlakke van pastorale sorg—van onderlinge sorg in die gemeente tot gespesialiseerde berading en verwysing.',
      en: 'Differentiates levels of pastoral care—from mutual care within the congregation to specialized counseling and referral.',
    },
    verifiedStudyKeywords: 'Van Arkel · Caring for All · Mutual Care Levels',
  },
];

export const TRACK_TOPICS: TrackTopicOption[] = [
  // ENTRY-LEVEL: Community, Church Groups & Social Services
  {
    id: 'entry-loneliness-visit',
    tierId: 'entry',
    title: {
      af: 'Eensame Versorgers & Stille Onttrekking',
      en: 'Visiting Exhausted Caregivers & Isolated Members',
    },
    summary: {
      af: 'Hoe om sonder oordeel of vae “laat weet net”-beloftes by ’n oorlaaide versorger of eensame buur te sit.',
      en: 'How to sit without judgment or vague “just let us know” offers alongside an exhausted caregiver or isolated neighbor.',
    },
    focusPrompt: {
      af: 'Luister na Opgeneemde Stem 02 en oefen konkrete, toestemming-gedrewe praktiese ondersteuning.',
      en: 'Listen to Recorded Voice 02 and practice concrete, consent-based practical support.',
    },
    suggestedPersona: 'lidmaat',
    preferredScenarioId: 'lidmaat-voice-02',
  },
  {
    id: 'entry-volunteer-burnout',
    tierId: 'entry',
    title: {
      af: 'Uitgebrande Vrywilligers & Ouderlinge',
      en: 'Supporting Overloaded Volunteers & Elders',
    },
    summary: {
      af: 'Wanneer een omgee-persoon of diensdraer alles op sy of haar skouers probeer dra en moeg word.',
      en: 'When one elder or community caregiver tries to carry every burden alone and burns out.',
    },
    focusPrompt: {
      af: 'Oefen om laste te deel (onderlinge sorg) eerder as om skuldgevoel op te laai.',
      en: 'Practice sharing burdens through mutual care rather than adding duty or guilt.',
    },
    suggestedPersona: 'ouderling',
  },
  {
    id: 'entry-sunday-to-tuesday',
    tierId: 'entry',
    title: {
      af: 'Gasvryheid Ná die Sondagdiens',
      en: 'From Sunday Welcome to Weekday Belonging',
    },
    summary: {
      af: 'Skakel warm kerk-verwelkoming om in egte kontak deur die week saam met die gemeenskap.',
      en: 'Turn a warm Sunday greeting into real weekday companionship and care.',
    },
    focusPrompt: {
      af: 'Werk saam met Opgeneemde Stem 01 vir vrywillige, toestemming-gedrewe insluiting.',
      en: 'Partner with Recorded Voice 01 for voluntary, consent-based inclusion.',
    },
    suggestedPersona: 'predikant',
    preferredScenarioId: 'predikant-voice-01',
  },
  {
    id: 'entry-social-referral',
    tierId: 'entry',
    title: {
      af: 'Gesinswaardigheid, Grense & Maatskaplike Verwysing',
      en: 'Family Dignity, Confidentiality & Social Referrals',
    },
    summary: {
      af: 'Beskerm gesinne teen gemeentelike skinder en weet wanneer sorg na maatskaplike dienste of berading verwys word.',
      en: 'Protect household dignity from gossip and recognize when mutual care must refer safely to social services.',
    },
    focusPrompt: {
      af: 'Luister na Opgeneemde Stem 03 en oefen magsvrye, vertroulike grense.',
      en: 'Listen to Recorded Voice 03 and practice non-patronizing, confidential boundaries.',
    },
    suggestedPersona: 'familielid',
    preferredScenarioId: 'familielid-voice-03',
  },

  // HONOURS / MASTER'S: University Syllabus Alignment
  {
    id: 'honours-osmer-praxis',
    tierId: 'honours',
    title: {
      af: 'Osmer se Vier Take & Uitputting sonder Skuld',
      en: 'Osmer’s Four Tasks & Caregiver Burden',
    },
    summary: {
      af: 'Beweeg gedissiplineerd van beskrywend-empiriese waarneming na interpretatiewe, normatiewe en pragmatiese aksie.',
      en: 'Move rigorously from descriptive-empirical observation to interpretive, normative, and pragmatic discernment.',
    },
    focusPrompt: {
      af: 'Ontleed die “laat weet net”-gaping en kerk-skuld (Stem 02) met Daniël Louw en Van Arkel.',
      en: 'Analyze the “just let us know” cognitive gap and worship guilt (Voice 02) via Louw and Van Arkel.',
    },
    suggestedPersona: 'lidmaat',
    preferredScenarioId: 'lidmaat-voice-02',
  },
  {
    id: 'honours-clericalism',
    tierId: 'honours',
    title: {
      af: 'Kansel-Liturgie, Klaaglied & Priesterskap',
      en: 'Pulpit Liturgy, Lament & Shared Priesthood',
    },
    summary: {
      af: 'Evalueer magsasimmetrie en eenrigting-liturgie teenoor Daniël Louw se teologie van klaaglied en Malan Nel se koinonia.',
      en: 'Evaluate liturgical authority versus Louw’s theology of lament and Malan Nel’s equipping koinonia.',
    },
    focusPrompt: {
      af: 'Luister na Opgeneemde Stem 04 en oefen respekvolle dialoog sonder dwingende kritiek.',
      en: 'Listen to Recorded Voice 04 and practice respectful dialogue without coercive critique.',
    },
    suggestedPersona: 'predikant',
    preferredScenarioId: 'predikant-voice-04',
  },
  {
    id: 'honours-bypassing-ethics',
    tierId: 'honours',
    title: {
      af: 'Vertroulikheidsetiek, Skinder & Waardigheid',
      en: 'Confidentiality Ethics, Stigma & Safeguarding',
    },
    summary: {
      af: 'Ontleed hoe ongevraagde bemoeienis en vrome clichés gesinswaardigheid skend en weerstand wek.',
      en: 'Analyze how unsolicited interference and pious clichés violate family dignity and trigger withdrawal.',
    },
    focusPrompt: {
      af: 'Toets gedragswetenskaplike integrasie, privaatheid en toestemming met Opgeneemde Stem 03.',
      en: 'Test behavioral-theological integration, privacy, and consent with Recorded Voice 03.',
    },
    suggestedPersona: 'familielid',
    preferredScenarioId: 'familielid-voice-03',
  },
  {
    id: 'honours-syllabus-case',
    tierId: 'honours',
    title: {
      af: 'Pasgemaakte Seminaar-Gevallestudie',
      en: 'Custom Seminary Case Study',
    },
    summary: {
      af: 'Skep ’n universiteit-sillabus gevallestudie om magsdinamika, etiek en teorie-praktyk te toets.',
      en: 'Author a syllabus-aligned case study to test power dynamics, ethics, and theory–practice links.',
    },
    focusPrompt: {
      af: 'Definieer konteks, persona en eie kritiese respons vir studieleier-evaluasie.',
      en: 'Define context, persona, and custom response for supervisor critique.',
    },
    suggestedPersona: 'custom',
  },

  // DOCTORAL / NQF 10: Research, Real-World Rules, Advanced Audio & Reference Links
  {
    id: 'doctoral-epistemology-gap',
    tierId: 'doctoral',
    title: {
      af: 'Epistemologie, Liturgie & Leraar-Kloof Profilering',
      en: 'Epistemology, Liturgy & Practice-Gap Profiling',
    },
    summary: {
      af: 'Ondersoek navorser-posisionaliteit en waar eerbiedige kanseltaal (Stem 04) geleefde lyding kan uitsluit.',
      en: 'Interrogate researcher positionality and where elevated pulpit focus (Voice 04) can overlook lived pain.',
    },
    focusPrompt: {
      af: 'Koppel geleefde kansel-praktyk aan Louw se klaaglied, Osmer en Trinitariese hermeneutiek.',
      en: 'Bridge lived pulpit practice to Louw’s lament, Osmer, and Trinitarian hermeneutics.',
    },
    suggestedPersona: 'predikant',
    preferredScenarioId: 'predikant-voice-04',
  },
  {
    id: 'doctoral-real-rules',
    tierId: 'doctoral',
    title: {
      af: 'Werklike Pastorale Reëls, Oorgangspyn & Luister',
      en: 'Real-World Pastoral Rules, Grief & Listening Governance',
    },
    summary: {
      af: 'Toets etiese reëls vir nie-defensiewe luister, vertroulikheid en kwesbare ouer lidmate ná leierskapsoorgang.',
      en: 'Stress-test ethical rules for non-defensive listening, confidentiality, and pastoral transition grief.',
    },
    focusPrompt: {
      af: 'Pas reëls en beskermingsgrense toe met Opgeneemde Stem 05 (teoretiese kerkverlaters-lens).',
      en: 'Apply governance rules and safeguards with Recorded Voice 05 (theoretical church-leavers lens).',
    },
    suggestedPersona: 'kerkverlater',
    preferredScenarioId: 'kerkverlater-voice-05',
  },
  {
    id: 'doctoral-kerkverlaters-lens',
    tierId: 'doctoral',
    title: {
      af: 'Kerkverlaters-Literatuurlens & Innerlike Geloof',
      en: 'Church-Leavers (Kerkverlaters) Literature Lens',
    },
    summary: {
      af: 'Vertolk spanning tussen persoonlike innerlike geloof (Stem 07) en gemeenskapsaal-kultuur streng deur literatuur.',
      en: 'Interpret tension between inward personal faith (Voice 07) and church-hall routines strictly via literature.',
    },
    focusPrompt: {
      af: 'Verbind Trinitariese vryheid, pneumatologie en geverifieerde navorsingskakels sonder bewysteks-dwang.',
      en: 'Link Trinitarian freedom, pneumatology, and verified study links without proof-text coercion.',
    },
    suggestedPersona: 'kerkverlater',
    preferredScenarioId: 'kerkverlater-voice-07',
  },
  {
    id: 'doctoral-diy-lab',
    tierId: 'doctoral',
    title: {
      af: 'Empiriese DIY-Werkswinkel & Pasgemaakte Klank',
      en: 'Empirical DIY Workshop & Custom Audio Praxis',
    },
    summary: {
      af: 'Ontwerp ’n herhaalbare gemeentelike werkswinkel en toets pasgemaakte stem-/konteks-interaksies.',
      en: 'Design a repeatable congregational workshop and test custom voice/context interactions.',
    },
    focusPrompt: {
      af: 'Kombineer gemeenteprofilering, pasgemaakte rolspeler en gedokumenteerde verwysingsskakels.',
      en: 'Combine congregational profiling, custom persona, and documented reference links.',
    },
    suggestedPersona: 'custom',
  },
];

export const DOCTORAL_RULES: DoctoralRuleItem[] = [
  {
    id: 'rule-consent-agency',
    title: {
      af: 'Reël 1 · Toestemming & Nie-Dwingende Agentskap',
      en: 'Rule 1 · Informed Consent & Non-Coercive Agency',
    },
    ruleSummary: {
      af: 'Geen pastorale intervensie of huisbesoek mag opgelê word sonder eksplisiete instemming van die lidmaat nie; vermy dwingende taal (“jy moet net”).',
      en: 'No pastoral intervention or visitation may be imposed without explicit participant consent; eliminate coercive directives (“must”, “just”).',
    },
    boundaryNote: {
      af: 'Van Arkel · Intreevlak Onderlinge Sorg',
      en: 'Van Arkel · Mutual Care Ethics',
    },
  },
  {
    id: 'rule-clinical-referral',
    title: {
      af: 'Reël 2 · Skeiding tussen Pastoraat en Kliniese Terapie',
      en: 'Rule 2 · Separation of Pastoral Care & Clinical Diagnosis',
    },
    ruleSummary: {
      af: 'Pastoraat en onderlinge sorg diagnoseer nooit psigiatriese toestande of bestuur nie akute selfskade/geweld alleen nie—verpligte verwysing geld by rooi vlae.',
      en: 'Mutual pastoral care never issues clinical diagnoses or manages acute self-harm/abuse unilaterally—mandatory professional referral applies to red flags.',
    },
    boundaryNote: {
      af: 'Rooi Vlag-Protokol · Beroepsverwysing',
      en: 'Red-Flag Protocol · Statutory Referral',
    },
  },
  {
    id: 'rule-role-boundaries',
    title: {
      af: 'Reël 3 · Vertroulikheid & Magsasimmetrie-Rekenskap',
      en: 'Rule 3 · Confidentiality & Power-Asymmetry Accountability',
    },
    ruleSummary: {
      af: 'Leiers en navorsers dokumenteer posisionaliteit en magsgrense eksplisiet (kerklike gesag vs. vertroulike luisterruimte).',
      en: 'Leaders and researchers document positionality and authority boundaries explicitly (ecclesial office versus confidential listening space).',
    },
    boundaryNote: {
      af: 'Osmer Interpretatief & Normatief',
      en: 'Osmer Interpretive & Normative',
    },
  },
  {
    id: 'rule-literature-integrity',
    title: {
      af: 'Reël 4 · Bron-integriteit & Kerkverlaters-Afbakening',
      en: 'Rule 4 · Source Integrity & Kerkverlaters Scope',
    },
    ruleSummary: {
      af: 'Kerkverlaters word streng as literatuurlens gebruik—nooit as versinde veldonderhoude, fiktiewe bladsynommers of opgemaakte aanhalings nie.',
      en: 'Church leavers (kerkverlaters) are used strictly as a literature lens—never fabricated field interviews, invented page numbers, or synthetic quotes.',
    },
    boundaryNote: {
      af: 'NQF Vlak 10 Navorsingsetiek',
      en: 'NQF Level 10 Research Ethics',
    },
  },
];

export const DOCTORAL_REFERENCE_LINKS: ReferenceLinkItem[] = [
  {
    id: 'ref-osmer',
    scholarOrFramework: 'Richard R. Osmer',
    workOrFocus: {
      af: 'Practical Theology: An Introduction (Vier Prakties-Teologiese Take)',
      en: 'Practical Theology: An Introduction (Four Tasks Framework)',
    },
    urlLabel: {
      af: 'Soek Osmer se Vier Take op Google Scholar',
      en: 'Search Osmer’s Four Tasks on Google Scholar',
    },
    url: 'https://scholar.google.com/scholar?q=Richard+Osmer+Practical+Theology+An+Introduction+four+tasks',
    studyNote: {
      af: 'Beskrywend-Empiries, Interpretatief, Normatief en Pragmaties as metodologiese ruggraat.',
      en: 'Descriptive-Empirical, Interpretive, Normative, and Pragmatic methodological spine.',
    },
  },
  {
    id: 'ref-louw',
    scholarOrFramework: 'Daniël J. Louw',
    workOrFocus: {
      af: 'Cura Vitae & Pastorale Antropologie (Suid-Afrikaanse Konteks)',
      en: 'Cura Vitae & Pastoral Anthropology (South African Context)',
    },
    urlLabel: {
      af: 'Soek Daniël Louw Cura Vitae op Google Scholar',
      en: 'Search Daniël Louw Cura Vitae on Google Scholar',
    },
    url: 'https://scholar.google.com/scholar?q=Daniel+J+Louw+Cura+Vitae+pastoral+care+hope',
    studyNote: {
      af: 'Hoopteologie, menswaardigheid en holistiese verstaan van lyding en geestelike gesondheid.',
      en: 'Theology of hope, human dignity, and holistic hermeneutics of suffering and care.',
    },
  },
  {
    id: 'ref-nel',
    scholarOrFramework: 'Malan Nel',
    workOrFocus: {
      af: 'Gemeente-opbou, Koinonia & Priesterskap van alle Gelowiges',
      en: 'Congregational Development, Koinonia & Mutual Ministry',
    },
    urlLabel: {
      af: 'Soek Malan Nel Gemeente-opbou op Google Scholar',
      en: 'Search Malan Nel Congregational Development on Google Scholar',
    },
    url: 'https://scholar.google.com/scholar?q=Malan+Nel+gemeente-opbou+identity-driven+church+pastoral',
    studyNote: {
      af: 'Verskuiwing van klerikale monopolie na toegeruste gemeentelike onderlinge sorg.',
      en: 'Shifting from clerical monopoly to equipped congregational mutual ministry.',
    },
  },
  {
    id: 'ref-van-arkel',
    scholarOrFramework: 'J. de Jongh van Arkel',
    workOrFocus: {
      af: 'Sistemiese Pastoraat & Sorgvlakke (Onderlinge Sorg vs. Gespesialiseerd)',
      en: 'Systemic Pastoral Care & Differentiated Levels of Care',
    },
    urlLabel: {
      af: 'Soek J. de Jongh van Arkel op Google Scholar',
      en: 'Search J. de Jongh van Arkel on Google Scholar',
    },
    url: 'https://scholar.google.com/scholar?q=J+de+Jongh+van+Arkel+pastoral+care+levels+mutual+care',
    studyNote: {
      af: 'Afbakening tussen alledaagse wedersydse sorg en gespesialiseerde/kliniese verwysing.',
      en: 'Differentiation between everyday mutual care and specialized/clinical referral.',
    },
  },
  {
    id: 'ref-kerkverlaters',
    scholarOrFramework: 'Kerkverlaters-Literatuurlens (SA Praktiese Teologie)',
    workOrFocus: {
      af: 'Teoretiese Perspektief op Gemeentelike Onttrekking & Care Gaps',
      en: 'Theoretical Lens on Church Leaving & Congregational Care Gaps',
    },
    urlLabel: {
      af: 'Soek Kerkverlaters Praktiese Teologie-studies',
      en: 'Search Kerkverlaters Practical Theology Literature',
    },
    url: 'https://scholar.google.com/scholar?q=kerkverlaters+praktiese+teologie+Suid-Afrika+pastorale+sorg',
    studyNote: {
      af: 'Slegs teoretiese/literatuur-lens; ondersoek verlies aan behoort sonder empiriese velddata te versin.',
      en: 'Strictly a theoretical literature lens examining loss of belonging without fabricating empirical cohorts.',
    },
  },
  {
    id: 'ref-hts',
    scholarOrFramework: 'HTS Teologiese Studies / Theological Studies',
    workOrFocus: {
      af: 'Oop-toegang Suid-Afrikaanse Prakties-Teologiese Tydskrifargief',
      en: 'Open-Access South African Practical Theology Journal Archive',
    },
    urlLabel: {
      af: 'Besoek HTS Teologiese Studies (Praktiese Teologie)',
      en: 'Open HTS Theological Studies Archive',
    },
    url: 'https://hts.org.za/index.php/hts/search/search?query=pastoral+care+congregational',
    studyNote: {
      af: 'Geverifieerde eweknie-geëvalueerde SA artikels vir verdere doktorale literatuurstudie.',
      en: 'Peer-reviewed South African open-access articles for further doctoral literature verification.',
    },
  },
];
