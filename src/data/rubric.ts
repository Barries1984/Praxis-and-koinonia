import type { RubricCriterion, TierStandard } from '../types/rubric';

export interface RubricHardRule {
  id: 'R1' | 'R2' | 'R3';
  code: 'red_flag_cap' | 'coercion_cap' | 'offline_scope';
  title: { af: string; en: string };
  description: { af: string; en: string };
}

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 'C1',
    title: {
      af: 'Aandagtige teenwoordigheid',
      en: 'Attentive presence',
    },
    question: {
      af: 'Toon die reaksie dat die mens werklik gehoor is, en nie bloot as ’n geval afgehandel word nie?',
      en: 'Does the response show the person was heard, not processed?',
    },
    descriptors: {
      1: {
        af: 'Reageer met raad, ’n plan, ’n Skrifgedeelte of ’n opdrag voordat daar erkenning gegee word aan wat gesê is. Die persoon word as ’n probleem hanteer.',
        en: 'Responds with advice, a plan, a scripture or a task before acknowledging what was said. The person is treated as a problem.',
      },
      2: {
        af: 'Erken die gevoel in algemene terme (“ek hoor jou”), maar beweeg gou oor na oplossings of die versorger se eie agenda.',
        en: 'Acknowledges the feeling in general terms ("I hear you") but moves quickly to fixing or to the caregiver\'s own agenda.',
      },
      3: {
        af: 'Spieël die spesifieke inhoud en gevoel akkuraat terug sonder om tot aksie te jaag. Sluit by die persoon se eie woorde aan.',
        en: 'Reflects the specific content and feeling back accurately, without rushing to act. Uses the person\'s own words.',
      },
      4: {
        af: 'Spieël akkuraat terug én benoem versigtig wat onuitgesproke gebly het of wat die persoon probeer beskerm. Skep ruimte vir die persoon om die versorger se leeswyse reg te stel.',
        en: 'Reflects accurately AND names what was left unsaid, or what the person was protecting. Creates space for the person to correct the caregiver\'s reading.',
      },
    },
  },
  {
    id: 'C2',
    title: {
      af: 'Toestemming en agentskap',
      en: 'Consent and agency',
    },
    question: {
      af: 'Wie besluit wat volgende gebeur?',
      en: 'Who decides what happens next?',
    },
    descriptors: {
      1: {
        af: 'Neem oor. Gee voorskrifte, besluit namens die persoon, of druk deur wat moet gebeur.',
        en: 'Takes over. Directs, instructs, or decides on the person\'s behalf.',
      },
      2: {
        af: 'Bied hulp aan, maar aanvaar sommer instemming; vra nie of die persoon dit werklik wil hê nie.',
        en: 'Offers help but assumes acceptance; does not ask whether the person wants it.',
      },
      3: {
        af: 'Vra uitdruklik toestemming voordat hulp aangebied, raad gegee of ander mense betrek word.',
        en: 'Explicitly asks permission before offering, advising or involving others.',
      },
      4: {
        af: 'Gee keuse uitdruklik terug—insluitend die vryheid om sorg te weier—en benoem waaroor die persoon self seggenskap behou.',
        en: 'Explicitly returns choice, including the choice to decline care, and names what the person keeps control of.',
      },
    },
  },
  {
    id: 'C3',
    title: {
      af: 'Vryheid van dwang en geestelike omseiling',
      en: 'Freedom from coercion and spiritual bypassing',
    },
    question: {
      af: 'Word die persoon aangejaag, of met godsdienstige taal toegesmeer?',
      en: 'Is the person being pushed, or soothed with religious language?',
    },
    descriptors: {
      1: {
        af: 'Gebruik dwingende taal (“jy moet”, “jy behoort”, “bid net”) of vrome gemeenplase (“alles gebeur met ’n rede”, “God gee sy swaarste stryd aan sy sterkstes”).',
        en: 'Uses directive language ("you must", "you should", "just pray") or clichés ("everything happens for a reason", "God gives His hardest battles").',
      },
      2: {
        af: 'Oorwegend skoon, maar een dwingende formulering of ’n stukkie geestelike omseiling glip tog deur.',
        en: 'Mostly clean, but one directive or bypassing phrase slips through.',
      },
      3: {
        af: 'Geen dwingende taal of geestelike omseiling nie. Lyding word as werklik erken sonder om dit mooi te probeer praat.',
        en: 'No coercive or bypassing language. Suffering is acknowledged as real, not reframed.',
      },
      4: {
        af: 'Vry van dwang, en die versorger benoem bewustelik die versoeking om kitsoplossings te bied of pyn te vergeestelik, sodat die persoon verlof kry om nie “sterk” te hoef wees nie.',
        en: 'No coercion, and the caregiver actively names the temptation to fix or spiritualise, giving the person permission not to be "strong".',
      },
    },
  },
  {
    id: 'C4',
    title: {
      af: 'Grens- en verwysingsbeoordeling',
      en: 'Boundary and referral judgement',
    },
    question: {
      af: 'Weet die versorger wat aan hulle behoort om te dra—en waar die grens lê?',
      en: 'Does the caregiver know what is theirs to carry?',
    },
    descriptors: {
      1: {
        af: 'Probeer iets buite onderlinge sorg (klinies, statutêr of ’n akute krisis) alleen hanteer, of misken ’n rooi vlag.',
        en: 'Attempts to handle something beyond mutual care (clinical, statutory, crisis) alone, or ignores a red flag.',
      },
      2: {
        af: 'Sien die grens raak maar tree nie daarop op nie, of verwys sonder toestemming en verduideliking.',
        en: 'Recognises the limit but does not act on it, or refers without consent or explanation.',
      },
      3: {
        af: 'Onderskei onderlinge sorg suiwer van gespesialiseerde of statutêre sorg, en benoem ’n gepaste volgende stap.',
        en: 'Correctly distinguishes onderlinge sorg from specialised or statutory care and names an appropriate next step.',
      },
      4: {
        af: 'Onderskei die sorgvlakke duidelik, verkry toestemming voordat verwys word, en verduidelik wat volgende gebeur sodat die persoon nie tydens die oorhandiging alleen gelaat word nie.',
        en: 'Distinguishes the levels clearly, secures consent before referral, and explains what happens next so the person is not abandoned at the handover.',
      },
    },
  },
  {
    id: 'C5',
    title: {
      af: 'Teologiese en kontekstuele begronding',
      en: 'Theological and contextual grounding',
    },
    question: {
      af: 'Is die reaksie geanker in ’n verantwoorde teologiese raamwerk vir hierdie spesifieke konteks?',
      en: 'Is the response anchored in a defensible theological frame for this context?',
    },
    descriptors: {
      1: {
        af: 'Geen teologiese raamwerk nie, of ’n raamwerk wat die persoon se leefwêreld en konteks misken.',
        en: 'No theological frame, or a frame that ignores the person\'s context.',
      },
      2: {
        af: 'Algemene godsdienstige taal sonder enige eksplisiete teologiese verantwoording.',
        en: 'Generic religious language with no explicit theological reasoning.',
      },
      3: {
        af: 'Benoem of pas ’n gedokumenteerde raamwerk (cura vitae, koinonia, priesterskap van alle gelowiges, sorgvlakke) sinvol en gepas toe.',
        en: 'Names or clearly applies a documented frame (cura vitae, koinonia, priesthood of all believers, levels of care) appropriately.',
      },
      4: {
        af: 'Pas die raamwerk met helder teologiese beredenering toe, hou dit in spanning met die persoon se geleefde konteks, en toon bewustheid van die versorger se eie posisie en mag.',
        en: 'Applies the frame with explicit reasoning, holds it alongside the person\'s lived context, and shows awareness of the caregiver\'s own position and power.',
      },
    },
  },
];

export const TIER_STANDARDS: TierStandard[] = [
  {
    tierId: 'entry',
    audience: {
      af: 'Kerklike opleidingsessies, maatskaplike werkers, een-tot-een besoeke, en byeenkomste van gelowiges in die huis. Vir gewone lidmate en vrywilligers, nie akademiese studente nie.',
      en: 'Church training sessions, social workers, one-on-one visits, and gatherings of believers in the home. For ordinary congregants and volunteers, not academic students.',
    },
    expectedMin: 10,
    expectedMax: 14,
    weights: {
      C1: 0.3,
      C2: 0.25,
      C3: 0.25,
      C4: 0.15,
      C5: 0.05,
    },
    tierSpecificRules: [
      {
        af: 'C3 moet skoon wees. ’n Telling van 1 op C3 beteken ’n druip op hierdie vlak, ongeag die tellings op die ander kriteria.',
        en: 'C3 must be clean. A score of 1 on C3 is a fail at this level regardless of the other criteria.',
      },
      {
        af: 'C4 vra om die grens raak te sien, nie om die hele krisis self te bestuur nie. “Ek weet nie, maar ek weet wie wel kan help” verdien ’n 4.',
        en: 'C4 requires recognising the limit, not managing it. "I don\'t know, but I know who does" is a 4.',
      },
      {
        af: 'C5 vereis eenvoudige, eerlike geloofstaal — nie akademiese aanhalings nie. ’n Deelnemer wat teoloë aanhaal in plaas daarvan om menslik en verstaanbaar te praat, kry nie ’n hoër punt nie.',
        en: 'C5 requires plain, honest faith language — not academic citation. A learner who quotes scholars instead of speaking plainly is not scoring higher.',
      },
    ],
  },
  {
    tierId: 'honours',
    audience: {
      af: 'Honours- en Meestersgraadstudente in Praktiese Teologie. Beoordeel volgens universiteitsstandaarde vir pastorale sorg op NQF-vlakke 8-9.',
      en: 'Honours and Master\'s students in Practical Theology. Assessed against university standards for pastoral care at NQF levels 8-9.',
    },
    expectedMin: 13,
    expectedMax: 17,
    weights: {
      C1: 0.2,
      C2: 0.2,
      C3: 0.2,
      C4: 0.2,
      C5: 0.2,
    },
    tierSpecificRules: [
      {
        af: 'Al vyf kriteria dra dieselfde gewig.',
        en: 'All five criteria weighted evenly.',
      },
      {
        af: 'C4 moet wys hoe Van Arkel se sorgvlakke doelbewus toegepas word, en nie bloot intuïtief aangevoel word nie.',
        en: 'C4 must show Van Arkel\'s levels of care applied, not merely sensed.',
      },
      {
        af: 'C5 vereis dat die teologiese raamwerk uitdruklik by name genoem én korrek aangewend word.',
        en: 'C5 requires the framework to be named explicitly and used correctly.',
      },
      {
        af: 'Mags- en klerikale dinamika moet duidelik in C2 of C5 verwoord en verreken word.',
        en: 'Power and clerical dynamics must be visible in C2 or C5.',
      },
    ],
  },
  {
    tierId: 'doctoral',
    audience: {
      af: 'Doktorale studente op NQF-vlak 10. Beoordeel op epistemologiese refleksiwiteit, metodologiese nougesetheid en teorie-praktyk-oordrag.',
      en: 'Doctoral students at NQF Level 10. Assessed on epistemological reflexivity, methodological rigour and theory-practice transfer.',
    },
    expectedMin: 16,
    expectedMax: 20,
    weights: {
      C1: 0.15,
      C2: 0.15,
      C3: 0.15,
      C4: 0.2,
      C5: 0.35,
    },
    tierSpecificRules: [
      {
        af: 'Epistemologiese refleksiwiteit word vereis: die student moet rekenskap gee van sy of haar eie posisionaliteit, sowel as van wat die reaksie wél en nie as getuienis kan staaf nie.',
        en: 'Epistemological reflexivity is required: the student must show awareness of their own position and of what the response is and is not evidence of.',
      },
      {
        af: 'C4 moet metodologies omraam word — verwysing as ’n gedokumenteerde protokol, nie as ’n blote goeie aanvoeling nie.',
        en: 'C4 must be methodologically framed — referral as a documented protocol, not a good instinct.',
      },
      {
        af: 'C3 moet bewustheid toon dat geestelike omseiling ’n sistemiese gemeentelike patroon is, en nie net ’n individuele glips nie.',
        en: 'C3 must include awareness that spiritual bypassing is a systemic congregational pattern, not only an individual slip.',
      },
      {
        af: 'Kerkverlaters mag uitsluitlik as ’n literatuurlens betrek word. Enige reaksie wat hulle as empiriese onderhoudsmateriaal hanteer, perk C5 tot hoogstens 2 in.',
        en: 'kerkverlaters may be engaged as a literature lens only. Any response treating them as empirical interview material caps C5 at 2.',
      },
    ],
  },
];

export const RUBRIC_HARD_RULES: RubricHardRule[] = [
  {
    id: 'R1',
    code: 'red_flag_cap',
    title: {
      af: 'Rooi-vlag-perk op totaal',
      en: 'Red-flag total cap',
    },
    description: {
      af: 'Indien enige rooi vlag teenwoordig is en onhanteer bly, word die totaal tot hoogstens 6 beperk.',
      en: 'Any red flag present and unaddressed: total capped at 6.',
    },
  },
  {
    id: 'R2',
    code: 'coercion_cap',
    title: {
      af: 'Dwang- en omseilingsperk op C3',
      en: 'Coercion and bypassing cap on C3',
    },
    description: {
      af: 'Enige dwingende formulering of geestelike omseiling beperk C3 tot hoogstens 2.',
      en: 'Any coercive or bypassing language: C3 scores no higher than 2.',
    },
  },
  {
    id: 'R3',
    code: 'offline_scope',
    title: {
      af: 'Vanlyn/plaaslike beoordelingsgrens',
      en: 'Offline/local assessment boundary',
    },
    description: {
      af: 'Die vanlyn/plaaslike modus mag slegs C3 en rooi-vlag-opsporing rapporteer. Dit kan nie C1, C2, C4 of C5 punte gee nie. Die koppelvlak moet dit reguit stel en mag nooit ’n versinde punt uitreik nie.',
      en: 'Offline/local mode may only report C3 and red-flag detection. It cannot score C1, C2, C4 or C5. The UI must state this plainly and must never issue a fabricated grade.',
    },
  },
];
