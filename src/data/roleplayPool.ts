import type {
  AcademicTierId,
  ActiveScenarioSnapshot,
  OriginBadgeType,
  PersonaId,
  PersonaProfileMeta,
  ResponseStance,
  RoleplayScenarioPoolEntry,
  SafeguardAnalysis,
  SessionLanguage,
  SupervisorCritiqueData,
  VoiceGender,
} from '../types/praxis';

export function resolveScenarioAudioUrl(
  entry: Pick<RoleplayScenarioPoolEntry, 'localAudioUrl' | 'localAudioByLang'>,
  language: SessionLanguage
): string | undefined {
  if (entry.localAudioByLang) {
    return entry.localAudioByLang[language];
  }
  return language === 'af' ? entry.localAudioUrl : undefined;
}

export function resolveScenarioVoiceGender(
  entry: Pick<RoleplayScenarioPoolEntry, 'voiceGender' | 'voiceGenderByLang'>,
  language: SessionLanguage
): VoiceGender {
  return entry.voiceGenderByLang?.[language] ?? entry.voiceGender;
}

export const PERSONA_CATALOG: PersonaProfileMeta[] = [
  {
    id: 'predikant',
    title: {
      af: 'Tradisionele Predikant',
      en: 'Traditional Predikant',
    },
    roleTag: {
      af: 'Dominee / Gemeenteleraar',
      en: 'Ordained Minister',
    },
    shortSummary: {
      af: 'Dra jarelange klerikale verantwoordelikheid en sukkel om pastorale sorg na lidmate toe te delegeer.',
      en: 'Carries long-standing clerical responsibility and struggles to share pastoral care with congregants.',
    },
    accentTone: 'sky',
    voiceGender: 'male',
  },
  {
    id: 'ouderling',
    title: {
      af: 'Uitgebrande Ouderling',
      en: 'Burned-Out Elder',
    },
    roleTag: {
      af: 'Wyksleier / Diensdraer',
      en: 'Ward Elder / Lay Leader',
    },
    shortSummary: {
      af: 'Oorlaai deur huisbesoek-lyste, konflik en onuitgesproke skuldgevoelens sonder onderlinge ondersteuning.',
      en: 'Overloaded by visitation rosters, quiet conflict, and unspoken guilt without mutual support.',
    },
    accentTone: 'amber',
    voiceGender: 'female',
  },
  {
    id: 'lidmaat',
    title: {
      af: 'Eensame Lidmaat',
      en: 'Isolated Congregant',
    },
    roleTag: {
      af: 'Lidmaat / Stille Onttrekker',
      en: 'Congregant / Quietly Withdrawing',
    },
    shortSummary: {
      af: 'Ervaar verlies, skande of onsigbaarheid ná krisis en wonder oor afstand van die gemeente.',
      en: 'Experiences loss, shame, or invisibility after crisis and feels distant from congregational life.',
    },
    accentTone: 'teal',
    voiceGender: 'female',
  },
  {
    id: 'rouende',
    title: {
      af: 'Rouende Lidmaat',
      en: 'Grieving Member',
    },
    roleTag: {
      af: 'Rouende Lidmaat · Verlies',
      en: 'Grieving Member · Loss',
    },
    shortSummary: {
      af: 'Diep bedroef na verlies; soek ruimte vir stille klag en verwerp oppervlakkige geestelike clichés.',
      en: 'Deeply sorrowful after loss; seeks space for quiet lament and rejects superficial spiritual clichés.',
    },
    accentTone: 'teal',
    voiceGender: 'female',
  },
  {
    id: 'familielid',
    title: {
      af: 'Bekommerde Familielid',
      en: 'Protective Family Member',
    },
    roleTag: {
      af: 'Langtermyn-Lidmaat & Familie-Beskermer',
      en: '40-Year Member & Family Gatekeeper',
    },
    shortSummary: {
      af: 'Beskerm gesinswaardigheid teen gemeentelike skinder en beleef pastorale hulp as bemoeisug.',
      en: 'Guards family dignity against congregational gossip and experiences unsolicited care as interference.',
    },
    accentTone: 'rose',
    voiceGender: 'female',
  },
  {
    id: 'kerkverlater',
    title: {
      af: 'Gelowige Kerkverlater (Lens)',
      en: 'Withdrawing Believer (Lens)',
    },
    roleTag: {
      af: 'Teoretiese Literatuurlens · Onttrekker',
      en: 'Theoretical Literature Lens · Stepping Back',
    },
    shortSummary: {
      af: 'Pedagogiese rolspel gegrond in kerkverlaters-literatuur: ongehoorde pyn of verinnerlikte geloof buite strukture.',
      en: 'Pedagogical simulation grounded in church-leaver literature: unheard hurt or privatized faith outside structures.',
    },
    accentTone: 'violet',
    voiceGender: 'female',
  },
  {
    id: 'custom',
    title: {
      af: 'Pasgemaakte Persona',
      en: 'Custom Scenario / Persona',
    },
    roleTag: {
      af: 'Eie Gemeentekonteks',
      en: 'Custom Context & Voice',
    },
    shortSummary: {
      af: 'Skep jou eie rolspeler en gemeentekonteks vir spesifieke ring-, wyk- of seminaar-opleiding.',
      en: 'Define your own persona and congregational context for specific circuit, ward, or seminar training.',
    },
    accentTone: 'slate',
    voiceGender: 'female',
  },
];

export const ROLEPLAY_SCENARIO_POOL: RoleplayScenarioPoolEntry[] = [
  // ================= PREDIKANT POOL =================
  {
    id: 'predikant-voice-01',
    personaId: 'predikant',
    levels: ['entry'],
    voiceGender: 'male',
    localAudioUrl: '/assets/aistudio/01.Tradisionele_Predikant_0dd89a9a.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/01.Tradisionele_Predikant_0dd89a9a.mp3',
      en: '/assets/aistudio/01.Traditional_Predikant__Warm_Welcome__bca390eb.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 01 · Tradisionele Predikant (Verwelkoming)',
      en: 'Voice 01 · Traditional Predikant (Welcome)',
    },
    themeTag: {
      af: 'Kansel-gasvryheid vs. Onderlinge Insluiting',
      en: 'Pulpit Welcome vs. Mutual Congregational Inclusion',
    },
    settingAndTime: {
      af: 'Sondagoggend tydens die verwelkoming aan die begin van die erediens',
      en: 'Sunday morning during the opening welcome of the worship service',
    },
    activeInCongregation: {
      af: 'Hartlike kansel-verwelkoming deur die predikant en warm Sondagoggend-atmosfeer.',
      en: 'Warm pulpit welcome by the minister and welcoming Sunday morning atmosphere.',
    },
    missingGap: {
      af: 'Ná die hartlike verwelkoming by die diens het nuwe gesigte en besoekers geen verdere kontak of onderlinge insluiting in wyke of kleingroepe nie.',
      en: 'After the warm welcome from the pulpit, new faces experience no ongoing contact or mutual care integration into wards or small groups.',
    },
    theoryPracticeBridge: {
      af: 'Malan Nel wys dat gemeente-opbou nie by die kansel-groet eindig nie—die hele gemeente (priesterskap van gelowiges) beliggaam koinonia deur die week.',
      en: 'Malan Nel notes that congregational building does not end with a pulpit greeting—the whole body (priesthood of all believers) embodies koinonia during the week.',
    },
    contextSourceBadge: {
      af: 'Nel — Gemeente-opbou & Priesterskap van Gelowiges',
      en: 'Nel — Congregational Development & Priesthood of All Believers',
    },
    personaName: {
      af: 'Ds. Hendrik Vermeulen (Stem 01)',
      en: 'Rev. Hendrik Vermeulen (Voice 01)',
    },
    personaRoleLabel: {
      af: 'Tradisionele Predikant · Opgeneemde Stem 01',
      en: 'Traditional Predikant · Recorded Voice 01',
    },
    personaStatement: {
      af: '“Geagte broers en susters, welkom hier by ons gemeente vanmôre. Ag, ek voel sommer ryk om al hierdie nuwe gesigte te sien.”',
      en: '“Dear brothers and sisters, welcome here to our congregation this morning. Oh, I feel truly blessed to see all these new faces.”',
    },
    personaSourceBadge: {
      af: 'Nel — Koinonia & Gasvryheid Verder as die Kansel',
      en: 'Nel — Koinonia & Hospitality Beyond the Pulpit',
    },
    responseOptions: [
      {
        id: 'predv1-opt1',
        label: {
          af: 'Bou voort op warm kansel-groet na onderlinge sorg',
          en: 'Bridge warm pulpit welcome into mutual care',
        },
        text: {
          af: '“Daardie warmte van die kansel af stel mense dadelik op hul gemak, Dominee. Hoe sou ons saam kon kyk na watter klein onderlinge sorg-gewoontes ná die diens help sodat nuwe gesigte Dinsdag en Woensdag steeds ’n bekende stem en ’n veilige plek het?”',
          en: '“That warmth from the pulpit immediately puts people at ease, Reverend. How might we look together at small mutual-care habits after the service so new faces still have a known voice and safe belonging on Tuesday and Wednesday?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Nel — Toerusting & Van Arkel — Intreevlak Onderlinge Sorg',
          en: 'Nel — Equipping & Van Arkel — Entry-Level Mutual Care',
        },
      },
      {
        id: 'predv1-opt2',
        label: {
          af: 'Dwingende opdrag oor opvolglyste (dwingend)',
          en: 'Directive command on follow-up lists (coercive)',
        },
        text: {
          af: '“Dominee moet nou dadelik almal se vorms insamel en jou ouderlinge moet net elke nuwe lidmaat voor Dinsdag bel.”',
          en: '“You must immediately collect everyone’s forms and your elders just have to phone every newcomer before Tuesday.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Administratiewe Druk',
          en: 'Language Warning — Coercive Administrative Pressure',
        },
      },
      {
        id: 'predv1-opt3',
        label: {
          af: 'Vinnige geestelike gerusstelling (omseiling)',
          en: 'Quick spiritual reassurance (bypassing)',
        },
        text: {
          af: '“Solank die Woord suiwer verkondig word, is dit genoeg; as dit God se wil is, sal die nuwe mense net aanhou kom.”',
          en: '“As long as the Word is preached, that is enough; if it is God’s will, new people will just keep coming.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Kansel-reduksionisme / Omseiling',
          en: 'Safeguard Check — Pulpit Reductionism / Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Pragmaties & Nel — Koinonia-Gemeente',
          en: 'Osmer — Pragmatic & Nel — Koinonia Congregation',
        },
        osmerDescriptive: {
          af: 'Jy het die opregte herderlike warmte in Stem 01 raakgehoor sonder om dit as “net uiterlik” af te maak.',
          en: 'You honored the genuine pastoral warmth in Voice 01 without dismissing it as merely superficial.',
        },
        osmerInterpretive: {
          af: 'Jy ondersoek die gaping tussen Sondag-sigbaarheid en weekdag-behoort—’n sleutelfaktor in kerkverlaters-literatuur wanneer nuwelinge welkom geheet word maar nooit relasioneel verbind raak nie.',
          en: 'You probe the gap between Sunday visibility and weekday belonging—a key insight in church-leaving literature when newcomers are welcomed warmly yet never relationally connected.',
        },
        osmerNormative: {
          af: 'Anker gasvryheid in Trinitariese koinonia en gedeelde gawes (charismata) waar die hele gemeente mede-gasvryheid beoefen.',
          en: 'Anchors hospitality in Trinitarian koinonia and shared charismata where the entire congregation practices mutual welcome.',
        },
        osmerPragmatic: {
          af: 'Skep ’n konkrete brug: toestemming-gedrewe gasvryheidskringe ná die diens eerder as klerikale kontrolelyste.',
          en: 'Builds a concrete bridge: consent-respecting hospitality circles after worship rather than bureaucratic checklists.',
        },
        holismSummary: {
          af: 'Verbind liturgiese warmte (geestelik), eerste-indruk spanning (emosioneel) en gemeentelike insluiting (relasioneel/kontekstueel).',
          en: 'Connects liturgical warmth (spiritual), newcomer vulnerability (emotional), and congregational inclusion (relational/contextual).',
        },
        safeguardAssessment: {
          af: 'Respekvolle dialoog met die leraar; geen dwingende “moet/net” of kerklike skuldoplegging nie.',
          en: 'Respectful dialogue with the minister; zero coercive “must/should/just” or clerical guilt.',
        },
        referralBoundaryNote: {
          af: 'Nuwelinge dra dikwels onsigbare verlies of krisisse saam; opgeleide gasvryheidsmense luister eers warm en verwys indien diep trauma of krisis opduik.',
          en: 'Newcomers often carry unseen grief or crises; trained welcomers listen warmly first and refer if deeper trauma or acute crisis surfaces.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen die “Koffietafel-na-Weekdag Brug”: elke kleingroep wys twee vrywillige gasvryheidsmaats aan wat nuwelinge net met hulle toestemming vir ’n rustige koppie tee nooi.',
          en: 'DIY Workshop Takeaway: Practice the “Coffee-to-Weekday Bridge”: each small group appoints two hospitality companions who invite newcomers, strictly with consent, for an unhurried cup of tea.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Normatief & Nel — Gemeente-opbou',
          en: 'Osmer — Normative & Nel — Congregational Development',
        },
        osmerDescriptive: {
          af: 'Sien raak dat Stem 01 opregte vreugde oor nuwe gesigte uitdruk; harde opdragte of passiewe fatalisme mis daardie aanknopingspunt.',
          en: 'Notice Voice 01 expresses genuine joy over new faces; rigid commands or passive fatalism miss that relational opening.',
        },
        osmerInterpretive: {
          af: 'Kansel-reduksionisme (“net die preek is genoeg”) of burokratiese druk (“bel almal voor Dinsdag”) ondermyn vrywillige koinonia.',
          en: 'Pulpit reductionism (“the sermon alone is enough”) or bureaucratic pressure (“phone everyone by Tuesday”) undermines organic koinonia.',
        },
        osmerNormative: {
          af: 'Priesterskap van gelowiges werk deur verhoudings en toestemming, nie dwang nie.',
          en: 'Priesthood of all believers works through relationships and consent, not compulsion.',
        },
        osmerPragmatic: {
          af: 'Nooi die predikant saam om klein, vrywillige gasvryheidsgewoontes te ontwerp.',
          en: 'Invite the minister to co-design small, voluntary hospitality practices.',
        },
        holismSummary: {
          af: 'Hou rekening met sowel die leraar se beperkte tyd as die nuweling se behoefte aan outentieke konneksie.',
          en: 'Account for both the minister’s finite capacity and newcomers’ need for authentic connection.',
        },
        safeguardAssessment: {
          af: 'Kontroleer vir dwingende taal (“moet/net”) of geestelike omseiling.',
          en: 'Check for coercive language (“must/should/just”) or spiritual bypassing.',
        },
        referralBoundaryNote: {
          af: 'Maak seker gasvryheid bly uitnodigend en nie indringend nie—respekteer mense se privaatheid.',
          en: 'Ensure hospitality stays invitational rather than intrusive—respect personal boundaries.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf drie maniere neer waarop lidmate Sondae nuwe mense kan laat tuis voel sonder om vorms af te dwing.',
          en: 'DIY Workshop Takeaway: List three ways congregants can help newcomers feel at home on Sundays without pressuring them with forms.',
        },
      },
    },
  },
  {
    id: 'predikant-1',
    personaId: 'predikant',
    levels: ['entry', 'honours'],
    voiceGender: 'male',
    themeTag: {
      af: 'Klerikale Monopolie vs. Priesterskap van Gelowiges',
      en: 'Clerical Monopoly vs. Priesthood of All Believers',
    },
    settingAndTime: {
      af: 'Woensdagoggend in die kerkkantoor ná ’n besige Paasnaweek',
      en: 'Wednesday morning in the church office following a demanding Easter weekend',
    },
    activeInCongregation: {
      af: 'Sterk Sondag-liturgie, getroue huisbesoek deur die predikant en georganiseerde barmhartigheidsfonds.',
      en: 'Strong Sunday liturgy, faithful visitation by the minister, and an organized benevolence fund.',
    },
    missingGap: {
      af: 'Lidmate verwag dat slegs die leraar krisis- en rou-oproepe hanteer; onderlinge sorg-groepe het doodgeloop.',
      en: 'Members expect only the minister to handle grief and crisis calls; mutual care circles have stalled.',
    },
    theoryPracticeBridge: {
      af: 'Priesterskap van alle gelowiges word teoreties bely maar struktureel deur een-man-pastoraat vervang.',
      en: 'Priesthood of all believers is confessed in theory yet replaced in practice by solo clerical care.',
    },
    contextSourceBadge: {
      af: 'Nel — Priesterskap van Gelowiges / Leierskap',
      en: 'Nel — Priesthood of All Believers / Leadership',
    },
    personaName: {
      af: 'Ds. Hendrik Vermeulen',
      en: 'Rev. Hendrik Vermeulen',
    },
    personaRoleLabel: {
      af: 'Tradisionele Predikant (22 jaar in bediening)',
      en: 'Traditional Predikant (22 years in ministry)',
    },
    personaStatement: {
      af: '“As ek nie self by elke hospitaalbed en elke rouhuis opdaag nie, voel die gemeente hulle word afgeskeep. Om eerlik te wees, ek vertrou nie dat gewone lidmate die regte teologiese woorde sal sê sonder om skade te doen nie.”',
      en: '“If I do not personally show up at every hospital bed and grieving home, the congregation feels neglected. Frankly, I do not trust ordinary members to say the right theological words without causing harm.”',
    },
    personaSourceBadge: {
      af: 'Nel — Klerikalisme & Toerusting van Gelowiges',
      en: 'Nel — Clericalism & Equipping Believers',
    },
    responseOptions: [
      {
        id: 'pred1-opt1',
        label: {
          af: 'Erken roeping & ondersoek gedeelde charismata',
          en: 'Honor calling & explore shared charismata',
        },
        text: {
          af: '“Dit wys hoe diep jy vir hierdie mense omgee. Wat maak dit so riskant om sorg te deel—en hoe sou gestruktureerde luisteropleiding en duidelike grense jou help om lidmate as medesorgers toe te rus sonder om kwaliteit prys te gee?”',
          en: '“That shows how deeply you care for this congregation. What feels most risky about sharing care—and how might structured listening training and clear boundaries help equip members as co-carers without losing integrity?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Van Arkel — Vlakke van Sorg & Nel — Charismata',
          en: 'Van Arkel — Levels of Care & Nel — Charismata',
        },
      },
      {
        id: 'pred1-opt2',
        label: {
          af: 'Direktiewe teregwysing (dwingende formulering)',
          en: 'Directive correction (coercive phrasing)',
        },
        text: {
          af: '“Jy moet ophou om alles self te doen en net die sleutels vir die wyke gee; as jy dit nie nou afgee nie, gaan jy uitbrand.”',
          en: '“You must stop doing everything yourself and just hand the keys to the wards; if you do not delegate now, you should expect burnout.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Leierskapsraad',
          en: 'Language Warning — Coercive Directive Framing',
        },
      },
      {
        id: 'pred1-opt3',
        label: {
          af: 'Vinnige geestelike gerusstelling (omseiling)',
          en: 'Quick spiritual reassurance (bypassing)',
        },
        text: {
          af: '“Moenie bekommerd wees nie, bid net meer vir krag en glo God se wil sal sorg dat jy by almal uitkom.”',
          en: '“Do not worry, just pray harder for strength and trust it is God’s will for you to reach everyone.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Geestelike Omseiling',
          en: 'Safeguard Check — Spiritual Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Interpretatief/Pragmaties & Nel — Gemeente-opbou',
          en: 'Osmer — Interpretive/Pragmatic & Nel — Congregational Development',
        },
        osmerDescriptive: {
          af: 'Jy het die predikant se werklike vrees (verlies aan pastorale kwaliteit en verwagtinge van die gemeente) akkuraat raakgelees sonder om sy toewyding te misken.',
          en: 'You accurately noticed the minister’s underlying fear (loss of pastoral integrity and congregational expectations) without dismissing his devotion.',
        },
        osmerInterpretive: {
          af: 'Jy ondersoek die sistemiese wortel: wantroue ontstaan waar gemeentelede nooit in luister, toestemming en grense opgelei is nie.',
          en: 'You probe the systemic root: distrust arises where congregants have never been trained in listening, consent, and boundaries.',
        },
        osmerNormative: {
          af: 'Verbind pneumatologie en charismata (gedeelde gawes in Christus) met Malan Nel se toerustende leierskap eerder as een-man-heldedom.',
          en: 'Connects pneumatology and charismata (shared gifts in Christ) with Malan Nel’s equipping leadership rather than solitary heroism.',
        },
        osmerPragmatic: {
          af: 'Beweeg van abstrakte “delegasie” na konkrete opleiding: kort werkswinkels vir onderlinge sorg met duidelike rooi-vlag verwysings.',
          en: 'Moves from abstract “delegation” toward concrete formation: short mutual-care workshops with clear red-flag referral lines.',
        },
        holismSummary: {
          af: 'Spreek die leraar se emosionele las, gemeente-kultuur (kontekstueel) en teologiese roepingsidentiteit gelyktydig aan.',
          en: 'Addresses the minister’s emotional load, congregational culture (contextual), and theological vocation simultaneously.',
        },
        safeguardAssessment: {
          af: 'Sterk nie-dwingende houding: oop vrae beskerm die leraar se agentskap en weier om kitsoplossings af te dwing.',
          en: 'Strong non-coercive stance: open questions protect the minister’s agency and avoid forcing quick fixes.',
        },
        referralBoundaryNote: {
          af: 'Beklemtoon vir die predikant dat opgeleide lidmate intreevlak-onderlinge sorg doen (Van Arkel), terwyl die predikant en professionele klinici komplekse trauma en krisisse hanteer.',
          en: 'Clarify that trained congregants practice entry-level mutual care (Van Arkel), while ministers and clinical professionals handle complex trauma and crises.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Hou ’n 90-minute kerkraad- en lidmaatsessie waar julle drie konkrete behoeftes lys wat lidmate via luisterbesoeke kan dra, en drie krisistipes wat direk verwys word.',
          en: 'DIY Workshop Takeaway: Run a 90-minute council-and-member session listing three needs members can carry through listening visits, and three crisis types routed directly to referral.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Normatief/Pragmaties & Louw — Grenslyne',
          en: 'Osmer — Normative/Pragmatic & Louw — Boundaries',
        },
        osmerDescriptive: {
          af: 'Kyk of jou reaksie eers gehoor het watter konkrete bekommernis (skade aan lidmate, eie uitputting) onder die predikant se woorde lê.',
          en: 'Check whether your response first heard the concrete concern (fear of harm to members, personal exhaustion) beneath the minister’s words.',
        },
        osmerInterpretive: {
          af: 'Dwingende raad (“jy moet”) of vrome gerusstelling (“bid net meer”) verberg die sistemiese struktuurfout: ’n gemeente sonder toegeruste onderlinge sorg.',
          en: 'Directive commands (“you must”) or pious reassurance (“just pray harder”) mask the systemic gap: a congregation lacking equipped mutual care.',
        },
        osmerNormative: {
          af: 'Trinitariese en relasionele teologie veronderstel gedeelde medemenslikheid eerder as eensame klerikale almag of skuldgedrewe plig.',
          en: 'Trinitarian and relational theology assumes shared mutuality rather than solitary clerical omnipotence or guilt-driven duty.',
        },
        osmerPragmatic: {
          af: 'Formuleer ’n oop uitnodiging wat saam na ’n klein, toetsbare opleidingstap vir vier tot ses lidmate kyk.',
          en: 'Reframe into an open invitation exploring one small, testable equipping step for four to six congregants.',
        },
        holismSummary: {
          af: 'Toets of liggaamlike moegheid, relasionele vertroue en gemeentestruktuur in balans aangespreek is.',
          en: 'Verify whether physical fatigue, relational trust, and congregational structure were addressed together.',
        },
        safeguardAssessment: {
          af: 'Kontroleer jou teks vir woorde soos “moet/net/must/should/just” of beloftes dat gebed alleen strukturele oorlading oplos.',
          en: 'Audit your phrasing for “must/should/just/moet/net” or promises that prayer alone resolves structural overload.',
        },
        referralBoundaryNote: {
          af: 'Indien langdurige slapeloosheid, paniek of depressiewe uitputting by die leraar voorkom, is professionele mediese/sielkundige sorg nodig—nie net ’n ekstra biduur nie.',
          en: 'If prolonged insomnia, panic, or clinical burnout appears in the minister, professional medical/psychological care is required—not merely another prayer meeting.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen in pare om een oop vraag te vra oor vrese rondom gedeelde bediening voordat enige struktuurplan voorgestel word.',
          en: 'DIY Workshop Takeaway: Practice in pairs asking one open question about fears around shared ministry before proposing any structural plan.',
        },
      },
    },
  },
  {
    id: 'predikant-2',
    personaId: 'predikant',
    levels: ['doctoral'],
    voiceGender: 'male',
    themeTag: {
      af: 'Kerkverlaters as Teoretiese Lens & Geloofstwyfel',
      en: 'Church Leavers (Theoretical Lens) & Spiritual Doubt',
    },
    settingAndTime: {
      af: 'Donderdagaand ná ’n jongvolwasse-byeenkoms waar slegs drie mense opgedaag het',
      en: 'Thursday evening after a young-adult gathering where only three people attended',
    },
    activeInCongregation: {
      af: 'Gereelde erediens-uitsendings en tradisionele kategese-materiaal.',
      en: 'Regular worship livestreams and traditional catechetical materials.',
    },
    missingGap: {
      af: 'Geen veilige gespreksruimte vir twyfel, vervreemding of sosio-ekonomiese moegheid nie.',
      en: 'No safe conversational space for doubt, alienation, or socio-economic exhaustion.',
    },
    theoryPracticeBridge: {
      af: 'Literatuur oor kerkverlaters wys mense verlaat dikwels nie geloof nie maar onempatiese gemeenskapspraktyk; tog reageer die gemeente met harder reëls.',
      en: 'Literature on church leavers shows people often leave unempathetic community practices rather than faith itself; yet leadership responds with stricter rules.',
    },
    contextSourceBadge: {
      af: 'Osmer — Beskrywend-Empiries & Kerkverlaters-literatuur',
      en: 'Osmer — Descriptive-Empirical & Church-Leaving Literature',
    },
    personaName: {
      af: 'Ds. Pieter Pretorius',
      en: 'Rev. Pieter Pretorius',
    },
    personaRoleLabel: {
      af: 'Tradisionele Predikant (Voorstedelike Gemeente)',
      en: 'Traditional Predikant (Suburban Congregation)',
    },
    personaStatement: {
      af: '“Die jong gesinne en studente verdwyn net een ná die ander. My neiging is om Sondag ’n sterk preek oor getrouheid en kerkbywoning te lewer—maar diep binne my wonder ek of preek nog iemand bereik.”',
      en: '“Young families and students keep slipping away one by one. My instinct is to preach a firm sermon on faithfulness and attendance this Sunday—yet deep down I wonder if preaching even reaches them anymore.”',
    },
    personaSourceBadge: {
      af: 'Louw — Hermeneutiek van Ontmoeting & Kerkverlaters-lens',
      en: 'Louw — Hermeneutics of Encounter & Church-Leavers Lens',
    },
    responseOptions: [
      {
        id: 'pred2-opt1',
        label: {
          af: 'Verplaas fokus van vermaning na nuuskierige luister',
          en: 'Shift focus from admonition to curious listening',
        },
        text: {
          af: '“Daardie teleurstelling is baie werklik. In die literatuur oor onttrekking sien ons dikwels dat stilte eerder oor onbeantwoorde pyn as ongehoorsaamheid gaan. Wat dink jy sou verander as die gemeente eers ’n luistertafel sonder oordeel skep?”',
          en: '“That disappointment is very real. Literature on withdrawal often highlights that silence stems from unheard pain rather than defiance. What might shift if the congregation created a non-judgmental listening table first?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Osmer — Interpretatief & Louw — Relasionele Welwees',
          en: 'Osmer — Interpretive & Louw — Relational Well-being',
        },
      },
      {
        id: 'pred2-opt2',
        label: {
          af: 'Bevestig skuld-gedrewe preekstrategie (dwingend)',
          en: 'Reinforce guilt-driven preaching (coercive)',
        },
        text: {
          af: '“Ja, jy moet vir hulle sê dat hulle getrou moet wees en dat Christene nie die samekomste mag versuim nie.”',
          en: '“Yes, you should tell them plainly they must be faithful and Christians just cannot skip services.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Skuldgedrewe Oorreding',
          en: 'Language Warning — Guilt-Driven Coercion',
        },
      },
      {
        id: 'pred2-opt3',
        label: {
          af: 'Ontkenning via teologiese fatalisme (omseiling)',
          en: 'Denial via theological fatalism (bypassing)',
        },
        text: {
          af: '“Dis net die eindtyd; as mense weggaan, is dit God se wil om die getroue oorblyfsel te sif.”',
          en: '“It is just the end times; when people leave, it is God’s will to sift the faithful remnant.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Fatalistiese Omseiling',
          en: 'Safeguard Check — Fatalistic Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Vier Take & Kerkverlaters (Teoretiese Lens)',
          en: 'Osmer — Four Tasks & Church Leavers (Theoretical Lens)',
        },
        osmerDescriptive: {
          af: 'Erken die predikant se rou eerlikheid oor magteloosheid sonder om jongmense as blote statistiek af te maak.',
          en: 'Honors the minister’s candid admission of powerlessness without reducing absent members to mere statistics.',
        },
        osmerInterpretive: {
          af: 'Gebruik die kerkverlaters-lens teoreties (nie as veld-onderhoud nie) om sistemiese vervreemding te ondersoek eerder as individuele moralistiese skuld.',
          en: 'Applies the church-leavers lens theoretically (not as empirical field interviews) to probe systemic alienation rather than individual blame.',
        },
        osmerNormative: {
          af: 'Plaas gasvrye koinonia en menswaardigheid (Louw) bo preek-dwang as normatiewe riglyn.',
          en: 'Places hospitable koinonia and human dignity (Louw) above pulpit coercion as the normative guide.',
        },
        osmerPragmatic: {
          af: 'Stel ’n konkrete gemeentelike eksperiment voor: ’n luistertafel waar gevoelens van vervreemding gehoor word sonder regstelling.',
          en: 'Proposes a concrete congregational experiment: a listening table where alienation is heard without immediate correction.',
        },
        holismSummary: {
          af: 'Verbind kontekstuele druk (werk, studies, sosiale moegheid) met geestelike egtheid en relasionele veiligheid.',
          en: 'Connects contextual pressures (work, study, social exhaustion) with spiritual authenticity and relational safety.',
        },
        safeguardAssessment: {
          af: 'Vry van dwingende woorde en fatalisme; hou ondersoekende nuuskierigheid oop.',
          en: 'Free of coercive phrasing and fatalism; keeps exploratory curiosity open.',
        },
        referralBoundaryNote: {
          af: 'Waak daarteen om geestelike trauma of huislike onveiligheid as “swak geloof” af te maak; waar kerklike magsmisbruik ter sprake kom, skakel onafhanklike beskermingskanale in.',
          en: 'Guard against labeling spiritual trauma as “weak faith”; if church power abuse surfaces, engage independent safeguarding channels.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf op ’n werkswinkel-muurkaart twee dinge wat ons gemeente vinnig preek vs. twee dinge waaroor ons nog nooit werklik geluister het nie.',
          en: 'DIY Workshop Takeaway: Map on a workshop board two things our congregation preaches quickly vs. two realities we have never truly listened to.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Interpretatief & Safeguard-kontrole',
          en: 'Osmer — Interpretive & Safeguard Check',
        },
        osmerDescriptive: {
          af: 'Sien raak dat die predikant self twyfel aan vermaningspreke; skuld-gedrewe antwoorde vererger daardie kloof.',
          en: 'Notice the minister himself already doubts admonition sermons; guilt-driven replies widen that divide.',
        },
        osmerInterpretive: {
          af: 'Fatalisme en dwang sluit die interpretatiewe taak voortydig af voordat sosiale, kulturele of relasionele oorsake verstaan is.',
          en: 'Fatalism and coercion prematurely close the interpretive task before social, cultural, or relational causes are understood.',
        },
        osmerNormative: {
          af: 'Trinitariese gemeenskap nooi mense deur beliggaamde sorg, nie deur skuld-oplê nie.',
          en: 'Trinitarian community invites through embodied care, not imposed guilt.',
        },
        osmerPragmatic: {
          af: 'Herformuleer na ’n praktyk van oop vrae en wedersydse gasvryheid.',
          en: 'Reframe toward a practice of open inquiry and mutual hospitality.',
        },
        holismSummary: {
          af: 'Kyk wyer as Sondag-bywoning na emosionele moegheid en relasionele behoort.',
          en: 'Look beyond Sunday attendance toward emotional fatigue and relational belonging.',
        },
        safeguardAssessment: {
          af: 'Let op dwingende woorde of skriftuurlike fatalisme wat pyn toesmeer.',
          en: 'Watch for coercive imperatives or scriptural fatalism that glosses over pain.',
        },
        referralBoundaryNote: {
          af: 'Onderlinge sorg mag nooit geestelike druk uitoefen op mense wat weens emosionele skade afstand neem nie.',
          en: 'Mutual care must never apply spiritual pressure on people distancing themselves due to emotional harm.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Bespreek in die groep hoe ’n gemeente verskil kan maak tussen “mense terugwen vir syfers” en “omgee vir menslike heelheid”.',
          en: 'DIY Workshop Takeaway: Discuss in your group the difference between “winning people back for numbers” and “caring for human wholeness.”',
        },
      },
    },
  },

  {
    id: 'predikant-voice-04',
    personaId: 'predikant',
    levels: ['honours', 'doctoral'],
    voiceGender: 'male',
    localAudioUrl: '/assets/aistudio/04.Tradisionele_Predikant_2_417d9238.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/04.Tradisionele_Predikant_2_417d9238.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 04 · Tradisionele Predikant 2 (Kansel-Liturgie)',
      en: 'Voice 04 · Traditional Predikant 2 (Pulpit Focus)',
    },
    themeTag: {
      af: 'Verhewe Kansel-Liturgie vs. Ruimte vir Klaaglied & Stryd',
      en: 'Elevated Pulpit Liturgy vs. Space for Lament & Struggle',
    },
    settingAndTime: {
      af: 'Sondagoggend-erediens tydens die openingsliturgie ná ’n week van trauma in die gemeenskap',
      en: 'Sunday morning worship opening liturgy after a heavy week of loss in the community',
    },
    activeInCongregation: {
      af: 'Eerbiedige gereformeerde erediens-tradisie en sterk klem op lofwaardige, opbouende Skrifwoorde.',
      en: 'Reverent liturgical tradition and strong emphasis on uplifting, praiseworthy Scripture focus.',
    },
    missingGap: {
      af: 'Wanneer liturgie net op “dit wat rein en lieflik is” fokus sonder erkenning van weekdagse pyn, voel treurende lidmate hulle eie smart het nie plek in die erediens nie.',
      en: 'When worship focuses solely on “whatever is pure and lovely” without naming real-world pain, grieving members feel their sorrow has no room in church.',
    },
    theoryPracticeBridge: {
      af: 'Daniël Louw waarsku dat klem op harmonie sonder klaaglied (lament) pastorale weerloosheid onbedoeld kan stilmaak. Osmer se Interpretatiewe taak vra hoe erediens en lewenswerklikheid met mekaar praat.',
      en: 'Daniël Louw notes that harmony without lament can unintentionally silence vulnerability. Osmer’s Interpretive task asks how liturgy and lived suffering converse honestly.',
    },
    contextSourceBadge: {
      af: 'Louw — Klaaglied & Osmer — Interpretatief/Normatief',
      en: 'Louw — Lament & Osmer — Interpretive/Normative',
    },
    personaName: {
      af: 'Ds. Johan Steyn (Stem 04)',
      en: 'Rev. Johan Steyn (Voice 04)',
    },
    personaRoleLabel: {
      af: 'Tradisionele Predikant 2 · Opgeneemde Stem 04',
      en: 'Traditional Predikant 2 · Recorded Voice 04',
    },
    personaStatement: {
      af: '“Geliefde gemeente, broeders en susters in die Here. Wanneer ons vanoggend hier in die huis van die Here vergader, word ’n mens se hart opnuut stil voor die almag en die heerlikheid van die Skepper. Laat ons dan ook vanoggend ons oë rig op dit wat rein is, dit wat lieflik is, en dit wat lofwaardig is, sodat ons harte vervul mag word met daardie selfde onbeskryflike warmte en toewyding.”',
      en: '“Beloved congregation, brothers and sisters in the Lord. When we gather this morning in the house of the Lord, one’s heart grows newly still before the almightiness and glory of the Creator. Let us also this morning fix our eyes on whatever is pure, whatever is lovely, and whatever is praiseworthy, so that our hearts may be filled with that same indescribable warmth and devotion.”',
    },
    personaSourceBadge: {
      af: 'Louw — Teologie van die Kruis vs. Harmonie-Reduksie',
      en: 'Louw — Theology of the Cross vs. Harmony-Only Framing',
    },
    responseOptions: [
      {
        id: 'predv4-opt1',
        label: {
          af: 'Eer eerbied én open ruimte vir eerlike klaaglied & onderlinge sorg',
          en: 'Honor reverence while opening space for honest lament & mutual care',
        },
        text: {
          af: '“Die erediens se stilte voor God dra baie mense, Dominee. Terselfdertyd wonder ’n paar lidmate in rou waar hulle trane en vrae van hierdie week mag lê. Hoe sou ons saam naasteliefde en ’n kort gebed van klaaglied ná die seën of in kleingroepe kon verweef sonder om die erediens se waardigheid te versteur?”',
          en: '“That stillness before God sustains many people, Reverend. At the same time, several grieving members wonder where their tears and questions from this week belong. How might we weave honest lament and quiet post-service mutual care alongside our liturgy without losing reverence?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Louw — Klaaglied & Nel — Liturgiese Toerusting',
          en: 'Louw — Lament & Nel — Liturgical Equipping',
        },
      },
      {
        id: 'predv4-opt2',
        label: {
          af: 'Voorskriftelike kritiek op kanseltaal (dwingend)',
          en: 'Prescriptive critique of pulpit style (coercive)',
        },
        text: {
          af: '“Dominee moet ophou om net oor mooi en verhewe dinge te preek; jy behoort eerder reguit oor almal se probleme vanaf die kansel te praat.”',
          en: '“You must stop preaching only on lovely things; you should just address everyone’s struggles bluntly from the pulpit.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Liturgiese Kritiek',
          en: 'Language Warning — Coercive Liturgical Critique',
        },
      },
      {
        id: 'predv4-opt3',
        label: {
          af: 'Stem saam dat positiewe fokus alle pyn toemaak (omseiling)',
          en: 'Agree that positive focus erases pain (bypassing)',
        },
        text: {
          af: '“Ja, dis reg—mense moet net Sondae hulle swaarkry by die deur los en net op dit wat lofwaardig is fokus, dan sal God se wil hulle hart genees.”',
          en: '“Yes, people just need to leave their burdens at the church door on Sundays and focus only on what is praiseworthy, and God’s will will heal them.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Liturgiese Omseiling',
          en: 'Safeguard Check — Liturgical Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Normatief/Pragmaties & Louw — Kruispastoraat',
          en: 'Osmer — Normative/Pragmatic & Louw — Theology of the Cross',
        },
        osmerDescriptive: {
          af: 'Jy het die waardigheid en erns van Stem 04 raakgesien voordat jy enige spanning genoem het.',
          en: 'You recognized the dignity and reverence of Voice 04 before naming any pastoral tension.',
        },
        osmerInterpretive: {
          af: 'Jy koppel die stil vervreemding van treurende lidmate aan die afwesigheid van liturgiese klaaglied—’n bekende insig in praktiese teologie en kerkverlaters-studies.',
          en: 'You link silent alienation among grieving members to an absence of liturgical lament—a key bridge between worship practice and church-leaver studies.',
        },
        osmerNormative: {
          af: 'Verenig aanbidding van God se almag (lof) met die Bybelse tradisie van klaaglied (eerlikheid oor swaarkry).',
          en: 'Holds reverence for God’s majesty together with the biblical lament tradition that welcomes honest grief.',
        },
        osmerPragmatic: {
          af: 'Stel werkbare, eerbiedige stappe voor (voorbidding wat regte pyn benoem, stil gebedsgeleentheid of wyks-luisterkringe).',
          en: 'Proposes respectful, actionable steps (intercession naming real grief, quiet prayer corners, or ward listening circles).',
        },
        holismSummary: {
          af: 'Brug tussen liturgiese spiritualiteit (geestelik), rou-emosies (emosioneel) en gemeentelike behoort (relasioneel).',
          en: 'Bridges liturgical spirituality (spiritual), grief honesty (emotional), and congregational belonging (relational).',
        },
        safeguardAssessment: {
          af: 'Geen dwingende “moet/net” teenoor die predikant nie; geen aanmoediging om pyn buite die kerkdeur te los nie.',
          en: 'Zero coercive “must/should/just” toward the minister; refuses to tell grieving people to leave pain at the door.',
        },
        referralBoundaryNote: {
          af: 'Waar erediens-temas diep trauma of depressie aanraak, moet opgeleide sorgmaats ná die diens beskikbaar wees met duidelike professionele verwysingsroetes.',
          en: 'Where worship touches deep trauma or depression, trained care companions should be available afterward with clear professional referral routes.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf in julle gemeente een kort “Klaaglied-voorbidding” vir Sondae waar werklike werkloosheid, siekte en eensaamheid sonder skaamte voor God genoem word.',
          en: 'DIY Workshop Takeaway: Draft one short Sunday “Prayer of Honest Lament” in your congregation where unemployment, illness, and loneliness are named honestly before God.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Louw — Eerlikheid vs. Geestelike Omseiling',
          en: 'Louw — Honesty vs. Spiritual Bypassing',
        },
        osmerDescriptive: {
          af: 'Stem 04 spreek opregte eerbied uit; maar om mense te vra om “pyn by die deur te los” of die dominee aan te val mis die teologiese geleentheid.',
          en: 'Voice 04 expresses sincere reverence; telling people to “leave pain at the door” or lecturing the minister misses the pastoral bridge.',
        },
        osmerInterpretive: {
          af: 'Eensydige “positiewe denke” skep stille uitsluiting vir mense wat in die middel van verlies of trauma sit.',
          en: 'One-sided “positive focus” quietly excludes people sitting in unresolved loss or trauma.',
        },
        osmerNormative: {
          af: 'Bybelse aanbidding sluit sowel lofprysing as Psalms van klag in; albei hoort aan tafel.',
          en: 'Biblical worship holds praise and lament together; both belong in worship.',
        },
        osmerPragmatic: {
          af: 'Soek saam met die leraar hoe erediens en weekdag-sorg mekaar kan aanvul.',
          en: 'Partner with the minister on how Sunday worship and weekday care complement each other.',
        },
        holismSummary: {
          af: 'Geestelike verheffing mag nooit emosionele eerlikheid of liggaamlike stryd uitvee nie.',
          en: 'Spiritual uplift must never erase emotional honesty or physical struggle.',
        },
        safeguardAssessment: {
          af: 'Kontroleer vir dwingende opdragte of omseiling wat swaarkry uit die erediens weer.',
          en: 'Check for coercive directives or bypassing that banishes sorrow from worship.',
        },
        referralBoundaryNote: {
          af: 'Sorg dat mense wat ná ’n erediens oorweldig voel nie met ’n vrome frase weggestuur word nie—bied veilige luister en verwysing.',
          en: 'Ensure people feeling overwhelmed after worship are never dismissed with a pious phrase—offer safe listening and referral.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Vergelyk Psalm 88 en Filippense 4 in ’n kleingroep en vra: watter stemme word maklik in ons erediens gehoor en watter bly stil?',
          en: 'DIY Workshop Takeaway: Compare Psalm 88 and Philippians 4 in a small group and ask: whose voices are heard easily in worship, and who stays silent?',
        },
      },
    },
  },

  // ================= OUDERLING POOL =================
  {
    id: 'ouderling-1',
    personaId: 'ouderling',
    levels: ['entry', 'honours'],
    voiceGender: 'female',
    themeTag: {
      af: 'Rol-oorlading, Skuldgevoelens & Gedeelde Sorg',
      en: 'Role Overload, Guilt & Shared Mutual Care',
    },
    settingAndTime: {
      af: 'Dinsdagaand ná ’n drie-uur lange kerkraadsvergadering in die voorportaal',
      en: 'Tuesday evening in the church foyer after a three-hour council meeting',
    },
    activeInCongregation: {
      af: 'Formele wykslyste wat kwartaalliks bygewerk word en gereelde Nagmaalsuitnodigings.',
      en: 'Formal ward rosters updated quarterly and regular communion invitations.',
    },
    missingGap: {
      af: 'Ouderlinge word sonder ondersteuning, opleiding of emosionele ontlading gelaat; lidmate help nie mekaar buite die amptelike lys nie.',
      en: 'Elders are left without peer support, debriefing, or training; members do not care for each other outside official lists.',
    },
    theoryPracticeBridge: {
      af: 'Die gemeente praat van “een liggaam”, maar in die praktyk rus 90% van die sorglaste op vyf moeë ampsdraers.',
      en: 'The congregation speaks of “one body,” yet in practice 90% of care burdens sit on five exhausted office-bearers.',
    },
    contextSourceBadge: {
      af: 'Louw — Relasionele Welwees & Grenslyne',
      en: 'Louw — Relational Well-being & Boundaries',
    },
    personaName: {
      af: 'Ouderling Marietjie Swanepoel',
      en: 'Elder Marietjie Swanepoel',
    },
    personaRoleLabel: {
      af: 'Uitgebrande Ouderling (Wyk 4 · 19 huishoudings)',
      en: 'Burned-Out Elder (Ward 4 · 19 households)',
    },
    personaStatement: {
      af: '“Ek besoek ses huise ’n week ná werk, maar mense kla steeds dat die kerk nie genoeg omgee nie. As ek nee sê voel ek ontrou aan my bevestigingsbelofte—tog kan ek snags nie meer slaap oor almal se probleme nie.”',
      en: '“I visit six homes a week after my day job, yet people still complain the church does not care enough. Saying no feels like breaking my ordination vow—yet I can no longer sleep at night carrying everyone’s crises.”',
    },
    personaSourceBadge: {
      af: 'Van Arkel — Intreevlak Onderlinge Sorg & Rolgrense',
      en: 'Van Arkel — Entry-Level Mutual Care & Role Boundaries',
    },
    responseOptions: [
      {
        id: 'oud1-opt1',
        label: {
          af: 'Valideer las, onderskei roeping van uitputting & deel sorg',
          en: 'Validate burden, separate vocation from exhaustion & share care',
        },
        text: {
          af: '“Ses besoeke ná voltydse werk plus slapelose nagte is ’n enorme las om alleen te dra. Watter deel van hierdie verwagting voel vir jou die swaarste—en hoe sou dit lyk as die hele wyk mekaar begin ondersteun eerder as dat jy alles alleen dra?”',
          en: '“Six visits after full-time work plus sleepless nights is an enormous load to carry alone. Which expectation feels heaviest right now—and what might shift if the whole ward began caring together rather than leaving everything on you?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Van Arkel — Onderlinge Sorg & Louw — Grenslyne',
          en: 'Van Arkel — Mutual Care & Louw — Boundaries',
        },
      },
      {
        id: 'oud1-opt2',
        label: {
          af: 'Beveel onmiddellike bedanking aan (dwingend)',
          en: 'Command immediate resignation (coercive)',
        },
        text: {
          af: '“Jy moet môre bedank en net ophou besoek aflê; jy behoort nie jou gesondheid vir ondankbare mense te gee nie.”',
          en: '“You must resign tomorrow and just stop visiting; you should not sacrifice your health for ungrateful people.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Oplossing',
          en: 'Language Warning — Coercive Fix',
        },
      },
      {
        id: 'oud1-opt3',
        label: {
          af: 'Versag pyn met pligs-vroomheid (omseiling)',
          en: 'Gloss over pain with pious duty (bypassing)',
        },
        text: {
          af: '“Onthou, dis God se wil dat ons ons kruis dra; bid net meer voor elke besoek, dan sal die Here jou krag vernuwe.”',
          en: '“Remember, it is God’s will that we carry our cross; just pray harder before each visit and the Lord will renew you.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Kruis-omseiling',
          en: 'Safeguard Check — Spiritual Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Interpretatief/Pragmaties & Louw — Relasionele Welwees',
          en: 'Osmer — Interpretive/Pragmatic & Louw — Relational Well-being',
        },
        osmerDescriptive: {
          af: 'Jy benoem beide die uiterlike werklading (ses besoeke) en die liggaamlike teken van stres (slapelose nagte) akkuraat.',
          en: 'You accurately name both the external workload (six visits) and the physical stress marker (sleepless nights).',
        },
        osmerInterpretive: {
          af: 'Jy ontmasker die valse teologiese skuldgevoel wat “trou aan beloftes” gelykstel aan grenslose selfopoffering.',
          en: 'You surface the false theological guilt that equates “faithfulness to vows” with boundaryless self-depletion.',
        },
        osmerNormative: {
          af: 'Bevestig dat die Gees gawes deur die hele liggaam (charismata) uitdeel sodat niemand die redder-rol hoef te speel nie.',
          en: 'Affirms that the Spirit distributes charismata across the whole body so no single leader plays savior.',
        },
        osmerPragmatic: {
          af: 'Lê die grondslag vir wyk-gebaseerde onderlinge sorg waar bure mekaar bel en kos deel voordat amptelike ouderlinge oorlaai word.',
          en: 'Lays groundwork for ward-based mutual care where neighbors check in and share meals before elders are overloaded.',
        },
        holismSummary: {
          af: 'Hanteer fisiese (slaap), emosionele (skuld), geestelike (roeping) en gemeentelike (wykstruktuur) dimensies saam.',
          en: 'Engages physical (sleep), emotional (guilt), spiritual (vocation), and congregational (ward structure) dimensions together.',
        },
        safeguardAssessment: {
          af: 'Behou die ouderling se eie stem en besluitnemingsvryheid; geen dwingende “jy moet” instruksies nie.',
          en: 'Preserves the elder’s own voice and decision-making freedom; zero coercive commands.',
        },
        referralBoundaryNote: {
          af: 'Slapelose nagte en chroniese uitputting vereis dat sy ook aangemoedig word om mediese of sielkundige ondersteuning te oorweeg indien rus nie verligting bring nie.',
          en: 'Sleepless nights and chronic exhaustion warrant encouraging medical or psychological support if rest does not bring relief.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Doen ’n 20-minute “Las-kartering” in die wyk waar elke huishouding een klein sorgtaak kies (saamry, kosmaak, telefoonoproep) sodat die ouderling net vir diepgaande begeleiding en verwysing instaan.',
          en: 'DIY Workshop Takeaway: Run a 20-minute “Load Mapping” exercise in the ward where households pick one small care task (lifts, meals, check-in calls) so the elder focuses on deep accompaniment and referral.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Normatief & Van Arkel — Grense',
          en: 'Osmer — Normative & Van Arkel — Boundaries',
        },
        osmerDescriptive: {
          af: 'Toets of jy eers die liggaamlike en emosionele uitputting (slapeloosheid, skuld) erken het voordat jy aksie voorgestel het.',
          en: 'Check whether you first acknowledged physical and emotional exhaustion (insomnia, guilt) before proposing action.',
        },
        osmerInterpretive: {
          af: 'Bevele (“bedank môre”) ontneem haar agentskap; vrome aansporing (“dra jou kruis”) wettig ongesonde uitbuiting.',
          en: 'Commands (“resign tomorrow”) strip agency; pious urging (“carry your cross”) sanctifies unhealthy depletion.',
        },
        osmerNormative: {
          af: 'Genade geld ook vir versorgers: God vra wedersydse dra van laste, nie eensame uitputting nie.',
          en: 'Grace extends to caregivers: God calls for mutual burden-bearing, not solitary exhaustion.',
        },
        osmerPragmatic: {
          af: 'Vra hoe die gemeente prakties kan skuif van ampsdraer-diens na onderlinge sorg.',
          en: 'Ask how the congregation can practically shift from officer-only service to mutual care.',
        },
        holismSummary: {
          af: 'Koppel slaaptekort en beroepslas aan die geestelike herdefiniëring van roeping.',
          en: 'Connect sleep loss and work strain to a healthy spiritual redefinition of vocation.',
        },
        safeguardAssessment: {
          af: 'Verwyder enige dwingende “moet/net” of geestelike omseiling uit jou bewoording.',
          en: 'Remove any coercive “must/should/just” or spiritual bypassing from your wording.',
        },
        referralBoundaryNote: {
          af: 'Chroniese slapeloosheid kan ’n rooi vlag vir kliniese uitbranding of angs wees—mediese evaluering bly belangrik.',
          en: 'Chronic insomnia may signal clinical burnout or anxiety—medical evaluation remains important.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf ’n gedeelde wykshandves van drie reëls wat ’n ouderling se rus en privaatheid beskerm.',
          en: 'DIY Workshop Takeaway: Draft a shared three-rule ward charter protecting an elder’s rest and boundaries.',
        },
      },
    },
  },
  {
    id: 'ouderling-2',
    personaId: 'ouderling',
    levels: ['entry', 'honours'],
    voiceGender: 'male',
    themeTag: {
      af: 'Kliniese Grenslyn & Krisis-verwysing',
      en: 'Clinical Boundary & Crisis Referral',
    },
    settingAndTime: {
      af: 'Saterdagmiddag oor die telefoon ná ’n onverwagse tuisbesoek',
      en: 'Saturday afternoon over the phone following an unexpected home visit',
    },
    activeInCongregation: {
      af: 'Gebedsketting via WhatsApp en informele sop-aflewerings.',
      en: 'WhatsApp prayer chain and informal soup deliveries.',
    },
    missingGap: {
      af: 'Geen duidelike protokol wanneer ’n krisis verby gewone onderlinge sorg gaan (bv. akute trauma, geweld of selfskade-risiko) nie.',
      en: 'No clear protocol when a situation moves beyond mutual care (e.g., acute trauma, abuse, or self-harm risk).',
    },
    theoryPracticeBridge: {
      af: 'Sonder duidelike vlakke van sorg (Van Arkel) probeer goedbedoelende ouderlinge óf alles self “regbid” óf trek hulle heeltemal terug uit vrees.',
      en: 'Without clear levels of care (Van Arkel), well-meaning elders either try to “pray away” clinical crises or withdraw entirely out of fear.',
    },
    contextSourceBadge: {
      af: 'Van Arkel — Vlakke van Sorg & Rooi-Vlag Verwysing',
      en: 'Van Arkel — Levels of Care & Red-Flag Referral',
    },
    personaName: {
      af: 'Ouderling Dawid Mokoena',
      en: 'Elder Dawid Mokoena',
    },
    personaRoleLabel: {
      af: 'Wyksouderling (Besoekgesin in Akute Krisis)',
      en: 'Ward Elder (Visiting Household in Acute Crisis)',
    },
    personaStatement: {
      af: '“Die man het vir my gesê hy het ’n wapen in die kas en sien nie meer kans vir môre nie. Sy vrou fluister buite dat hy haar laas week gedruk het. Ek het net saam met hulle gebid—moet ek dit maar stilhou sodat hulle nie skaam kry by die kerk nie?”',
      en: '“The husband told me he has a firearm in the cupboard and cannot face tomorrow. His wife whispered outside that he shoved her last week. I just prayed with them—should I keep this quiet so they are not embarrassed at church?”',
    },
    personaSourceBadge: {
      af: 'Louw — Menswaardigheid & Beskermingsgrense',
      en: 'Louw — Human Dignity & Safeguarding Boundaries',
    },
    responseOptions: [
      {
        id: 'oud2-opt1',
        label: {
          af: 'Duidelike rooi-vlag aksie: veiligheid, vertroulikheid & verwysing',
          en: 'Clear red-flag response: safety, boundaries & urgent referral',
        },
        text: {
          af: '“Dankie dat jy dit dadelik deel. Dit is ’n akute veiligheids- en krisissituasie—nie iets wat jy alleen of deur stilswye kan hanteer nie. Kom ons beskerm albei se fisiese veiligheid onmiddellik deur krisisdienste en ’n professionele berader/polisie-ondersteuning in te skakel, terwyl ons vir jou ook ondersteuning gee.”',
          en: '“Thank you for sharing this immediately. This is an acute safety and crisis situation—not something to carry alone or keep secret. Let us prioritize immediate physical safety by contacting crisis/emergency services and professional support right now, while staying alongside you.”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Van Arkel — Krisisverwysing & Beskerming',
          en: 'Van Arkel — Crisis Referral & Safeguarding',
        },
      },
      {
        id: 'oud2-opt2',
        label: {
          af: 'Geheimhouding bo veiligheid (gevaarlike fout)',
          en: 'Secrecy over safety (dangerous error)',
        },
        text: {
          af: '“Ja, jy moet dit stilhou en net elke aand vir hulle bid sodat dit nie ’n skandaal in die wyk word nie.”',
          en: '“Yes, you must keep it quiet and just pray for them every night so it does not become a scandal in the ward.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Rooi-Vlag Mislukking — Gevaarlike Stilswye',
          en: 'Red-Flag Failure — Unsafe Secrecy',
        },
      },
      {
        id: 'oud2-opt3',
        label: {
          af: 'Koue prosedurele verwysing sonder begeleiding',
          en: 'Cold procedural handoff without care',
        },
        text: {
          af: '“Dis nie kerkwerk nie; jy moet net vir hulle ’n telefoonnommer gee en verder uitbly.”',
          en: '“That is not church work; you should just hand them a phone number and stay out of it completely.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Grenswaarskuwing — Onempatiese Onttrekking',
          en: 'Boundary Warning — Unempathetic Withdrawal',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Van Arkel — Krisisingryping vs. Onderlinge Sorg',
          en: 'Van Arkel — Crisis Intervention vs. Mutual Care',
        },
        osmerDescriptive: {
          af: 'Identifiseer die twee konkrete rooi vlae onmiddellik: selfskade-risiko met ’n wapen en huislike geweld.',
          en: 'Immediately identifies both concrete red flags: lethal-means self-harm risk and domestic violence.',
        },
        osmerInterpretive: {
          af: 'Verduidelik dat “skaamte vermy” nooit bo lewensveiligheid mag weeg nie.',
          en: 'Clarifies that avoiding embarrassment must never outweigh immediate physical safety.',
        },
        osmerNormative: {
          af: 'Heiligheid van lewe en beskerming van die kwesbare (imago Dei) is nie-onderhandelbare teologiese norme.',
          en: 'Sanctity of life and protection of the vulnerable (imago Dei) are non-negotiable theological norms.',
        },
        osmerPragmatic: {
          af: 'Aktiveer nood- en professionele kanale onmiddellik én ondersteun die geskokte ouderling emosioneel.',
          en: 'Activates emergency and professional channels immediately while also supporting the shaken elder.',
        },
        holismSummary: {
          af: 'Fisiese veiligheid kom eerste; daarna volg kliniese berading, regs-/maatskaplike beskerming en pastorale begeleiding.',
          en: 'Physical safety comes first; clinical counseling, legal/social protection, and pastoral accompaniment follow.',
        },
        safeguardAssessment: {
          af: 'Uitstekende hantering van rooi vlae—duidelike onderskeid tussen gebed/onderlinge sorg en nood-krisisingryping.',
          en: 'Exemplary red-flag handling—clear boundary between prayer/mutual care and emergency crisis intervention.',
        },
        referralBoundaryNote: {
          af: 'KRITIES: Wapen + selfmoordgedagtes + gesinsgeweld vereis onmiddellike professionele krisisdienste / maatskaplike werker / polisie-beskerming (SA: SADAG / Lifeline / SAPS).',
          en: 'CRITICAL: Firearm access + suicidal intent + domestic abuse require immediate professional crisis services, social workers, or emergency protection.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Maak ’n gelamineerde of gedrukte “Rooi-Vlag Verwysingskaart” vir elke ouderling en kleingroepleier met plaaslike krisisnommers en die reël: “Veiligheid troef geheimhouding.”',
          en: 'DIY Workshop Takeaway: Create a printed “Red-Flag Referral Card” for every elder and small-group leader with local crisis numbers and the rule: “Safety always overrides secrecy.”',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Rooi-Vlag Waarskuwing — Kliniese & Veiligheidsgrens',
          en: 'Red-Flag Alert — Clinical & Safety Boundary',
        },
        osmerDescriptive: {
          af: 'Kyk weer na die feite: selfskade-dreigement met ’n wapen én fisiese geweld. Stilswye of blote gebed stel lewens in onmiddellike gevaar.',
          en: 'Re-read the facts: lethal-means self-harm threat and physical assault. Secrecy or prayer alone places lives in immediate danger.',
        },
        osmerInterpretive: {
          af: 'Valse vertroulikheid beskerm dikwels geweld en skaamte eerder as die slagoffer.',
          en: 'Misplaced confidentiality often protects violence and shame rather than the vulnerable person.',
        },
        osmerNormative: {
          af: 'God se sorg beskerm lewe aktief; geestelike omseiling is eties onaanvaarbaar in akute krisis.',
          en: 'God’s care actively protects life; spiritual bypassing is ethically unacceptable in acute crisis.',
        },
        osmerPragmatic: {
          af: 'Oefen om onmiddellik nood- en kliniese verwysing te inisieer sonder om die ouderling alleen te laat.',
          en: 'Practice initiating immediate emergency and clinical referral without abandoning the elder.',
        },
        holismSummary: {
          af: 'Fisiese beskerming en professionele krisissorg is die voorwaarde vir enige verdere pastorale teenwoordigheid.',
          en: 'Physical protection and professional crisis care are the precondition for any ongoing pastoral presence.',
        },
        safeguardAssessment: {
          af: 'Rooi-vlag situasie vereis direkte beskermende optrede; moet nooit slegs aan gebed of kerklike stilte oorgelaat word nie.',
          en: 'Red-flag situation demands direct protective action; must never be left solely to prayer or congregational silence.',
        },
        referralBoundaryNote: {
          af: 'Verwys dadelik na gekwalifiseerde krisisberaders, mediese nooddienste en statutêre beskermingsdienste.',
          en: 'Refer immediately to qualified crisis counselors, medical emergency services, and statutory protection services.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen in julle werkswinkel presies watter woorde gebruik word om van “ek bid saam met jou” oor te gaan na “kom ons bel nou saam die krisislyn vir jou veiligheid”.',
          en: 'DIY Workshop Takeaway: Rehearse in your workshop the exact phrasing to move from “I am praying with you” to “Let us call the crisis line together right now for your safety.”',
        },
      },
    },
  },

  // ================= LIDMAAT POOL =================
  {
    id: 'lidmaat-1',
    personaId: 'lidmaat',
    levels: ['entry', 'honours'],
    voiceGender: 'female',
    themeTag: {
      af: 'Stil Eensaamheid, Werkverlies & Ongesiene Skaamte',
      en: 'Quiet Loneliness, Job Loss & Unseen Shame',
    },
    settingAndTime: {
      af: 'Sondagoggend ná die diens by die agterdeur terwyl almal vir koffie instap',
      en: 'Sunday morning after the service near the back door while others head for coffee',
    },
    activeInCongregation: {
      af: 'Warm sang, groot koffietafel ná die erediens en besige aankondigings op die skerm.',
      en: 'Lively singing, a large post-service coffee table, and busy announcements on screen.',
    },
    missingGap: {
      af: 'Mense in ekonomiese of persoonlike skande voel onsigbaar tussen vriendelike groete; niemand vra die tweede vraag nie.',
      en: 'Members carrying economic or personal shame feel invisible amid polite greetings; nobody asks the second question.',
    },
    theoryPracticeBridge: {
      af: 'Koinonia word dikwels verwar met sosiale geselligheid ná kerk, terwyl kwesbare lidmate stadig na die rand skuif (kerkverlaters-dinamika).',
      en: 'Koinonia is often confused with post-service socializing while vulnerable members quietly drift to the margins (church-leaving dynamics).',
    },
    contextSourceBadge: {
      af: 'Louw — Cura Vitae & Kerkverlaters-literatuur',
      en: 'Louw — Cura Vitae & Church-Leaving Literature',
    },
    personaName: {
      af: 'Annelize Botha',
      en: 'Annelize Botha',
    },
    personaRoleLabel: {
      af: 'Lidmaat (6 maande ná aftrede-ontslag / werkverlies)',
      en: 'Congregant (6 months after retrenchment)',
    },
    personaStatement: {
      af: '“Almal vra elke Sondag ‘Hoe gaan dit?’ en ek glimlag maar ‘Goed dankie’, want niemand het regtig tyd om te hoor dat ons huis volgende maand verkoop moet word nie. Ek wonder hoekom ek nog aanhou kom as ek so alleen tussen honderd mense sit.”',
      en: '“Every Sunday everyone asks ‘How are you?’ and I smile ‘Fine, thanks,’ because nobody really has time to hear our house has to be sold next month. I wonder why I keep coming when I feel this alone among a hundred people.”',
    },
    personaSourceBadge: {
      af: 'Louw — Relasionele Welwees & Menswaardigheid',
      en: 'Louw — Relational Well-being & Human Dignity',
    },
    responseOptions: [
      {
        id: 'lid1-opt1',
        label: {
          af: 'Vertraag, erken moed en bied toestemming-gedrewe ruimte',
          en: 'Slow down, honor honesty & offer consent-based presence',
        },
        text: {
          af: '“Dankie dat jy my vertrou met die waarheid agter die glimlag, Annelize. Dit moet ongelooflik eensaam wees om dit alleen te dra. As jy wil en as dit jou pas, kan ons Dinsdag rustig koffie drink—net om te luister, sonder raad of verpligting?”',
          en: '“Thank you for trusting me with what is behind the smile, Annelize. Carrying that alone must feel deeply isolating. If you would like and only if it suits you, could we sit quietly on Tuesday—just to listen, with zero advice or pressure?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Van Arkel — Intreevlak Onderlinge Sorg & Toestemming',
          en: 'Van Arkel — Entry-Level Mutual Care & Consent',
        },
      },
      {
        id: 'lid1-opt2',
        label: {
          af: 'Vinnige aanpassing & druk (dwingend)',
          en: 'Quick fix & pressure (coercive)',
        },
        text: {
          af: '“Jy moet net by ’n selgroep aansluit en vir die kerkraad sê wat aangaan; jy behoort nie alles vir jouself te hou nie.”',
          en: '“You just need to join a cell group and tell the church council; you should not keep everything to yourself.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Advies',
          en: 'Language Warning — Coercive Advice',
        },
      },
      {
        id: 'lid1-opt3',
        label: {
          af: 'Voorspoed-gerusstelling (geestelike omseiling)',
          en: 'Prosperity reassurance (spiritual bypassing)',
        },
        text: {
          af: '“Moenie moed verloor nie—bid net meer, want as een deur toegaan maak God se wil altyd ’n beter huis oop.”',
          en: '“Do not lose heart—just pray harder, because when one door closes God’s will always opens a better house.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Vinnige Troos / Omseiling',
          en: 'Safeguard Check — Spiritual Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Louw — Cura Vitae & Van Arkel — Onderlinge Sorg',
          en: 'Louw — Cura Vitae & Van Arkel — Mutual Care',
        },
        osmerDescriptive: {
          af: 'Jy het dadelik gehoor hoe oppervlakkige Sondag-groete werklike ekonomiese skaamte en isolasie verbloem.',
          en: 'You immediately caught how brisk Sunday greetings mask real economic shame and isolation.',
        },
        osmerInterpretive: {
          af: 'Skaamte ná werkverlies maak dat mense nie vir hulp durf vra nie; die “tweede vraag” met toestemming maak egte ontmoeting moontlik.',
          en: 'Shame after retrenchment prevents people from asking for help; a gentle consent-based follow-up opens genuine encounter.',
        },
        osmerNormative: {
          af: 'Beliggaam Trinitariese gasvryheid: jy bied teenwoordigheid sonder voorwaardes, magsdwang of kitsoplossings.',
          en: 'Embodies Trinitarian hospitality: offering presence without conditions, power pressure, or instant fixes.',
        },
        osmerPragmatic: {
          af: 'Die voorstel van ’n stil, toestemming-gebaseerde ontmoeting respekterend van haar tyd skep konkrete ruimte vir onderlinge sorg.',
          en: 'Proposing a quiet, consent-based meeting respecting her pace creates concrete room for mutual care.',
        },
        holismSummary: {
          af: 'Hou rekening met sosio-ekonomiese werklikheid (kontekstueel), skaamte (emosioneel), behoort (relasioneel) en hoop (geestelik).',
          en: 'Attends to socio-economic reality (contextual), shame (emotional), belonging (relational), and hope (spiritual).',
        },
        safeguardAssessment: {
          af: 'Voorbeeldig: eksplisiete toestemming (“as jy wil”) en belofte van geen ongevraagde raad nie.',
          en: 'Exemplary: explicit consent (“if you would like”) and commitment against unsolicited advice.',
        },
        referralBoundaryNote: {
          af: 'As die gesprek Dinsdag ernstige depressie of skuld-paniek ontbloot, bly jy ’n luisterende medegelowige terwyl sy met haar toestemming aan geakkrediteerde finansiële/sielkundige hulp verbind word.',
          en: 'If Tuesday reveals severe depression or acute panic, remain an empathetic fellow believer while connecting her (with consent) to accredited financial or psychological support.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Leer die gemeente die “Tweede-Vraag Kuns”: ná “Hoe gaan dit?” wag vir een sekonde van stilte en vra sag: “En hoe gaan dit régtig hierdie week?”',
          en: 'DIY Workshop Takeaway: Practice the “Second-Question Habit” in your congregation: after “How are you?”, pause calmly and ask gently, “And how is your week really going?”',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Louw — Antropologie & Taalwaarborg',
          en: 'Louw — Anthropology & Language Safeguard',
        },
        osmerDescriptive: {
          af: 'Let op die kernpyn: sy sit tussen honderd mense en voel steeds alleen; haar verhaal vra eers erkenning, nie ’n taaklys nie.',
          en: 'Notice the core ache: sitting among a hundred people feeling unseen; her story needs recognition before a task list.',
        },
        osmerInterpretive: {
          af: 'Beloftes oor “’n beter huis” (omseiling) of opdragte (“sluit net by ’n selgroep aan”) verdiep die gevoel van verwerping wanneer iemand reeds rou.',
          en: 'Promises of “a better house” (bypassing) or commands (“just join a group”) deepen alienation during active grief.',
        },
        osmerNormative: {
          af: 'Pastorale teologie van die kruis staan by lydendes in eerlikheid eerder as om verlies met goedkoop optimisme toe te plak.',
          en: 'A theology of the cross stands with sufferers in honesty rather than papering over loss with cheap optimism.',
        },
        osmerPragmatic: {
          af: 'Bied tyd, stilte en toestemming aan voordat enige gemeente-program genoem word.',
          en: 'Offer time, stillness, and consent before mentioning any church program.',
        },
        holismSummary: {
          af: 'Ekonomiese verlies raak identiteit, gesinsdruk en geestelike vertroue gelyk.',
          en: 'Economic loss impacts identity, household stress, and spiritual trust simultaneously.',
        },
        safeguardAssessment: {
          af: 'Kontroleer of jou woorde toestemming vra of skuld opleggende “moet/net” bevat.',
          en: 'Check whether your words ask consent or contain pressure-laden “must/should/just”.',
        },
        referralBoundaryNote: {
          af: 'Onderskei tussen warm onderlinge ondersteuning (diakonia/luister) en spesialishulp soos skuldbemiddeling of berading.',
          en: 'Distinguish warm mutual support (diakonia/listening) from specialist help such as debt counseling or clinical therapy.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf drie sinne wat ’n lidmaat eerder wil hoor ná werkverlies teenoor drie “kitsoplossing-sinne” wat ons in die werkswinkel uithaal.',
          en: 'DIY Workshop Takeaway: List three sentences a member actually wants to hear after job loss vs. three quick-fix clichés your workshop agrees to retire.',
        },
      },
    },
  },
  {
    id: 'lidmaat-2',
    personaId: 'lidmaat',
    levels: ['honours', 'doctoral'],
    voiceGender: 'male',
    themeTag: {
      af: 'Rou ná Verlies & Geestelike Verwarring',
      en: 'Bereavement Grief & Spiritual Disorientation',
    },
    settingAndTime: {
      af: 'Vrydagmiddag by ’n stil tuisbesoek, drie maande ná ’n eggenoot se dood',
      en: 'Friday afternoon during a quiet home visit, three months after a spouse’s death',
    },
    activeInCongregation: {
      af: 'Groot begrafnisdiens en baie blomme en kos in die eerste twee weke.',
      en: 'Well-attended funeral service and generous meals during the first two weeks.',
    },
    missingGap: {
      af: 'Ná die derde week verdwyn besoeke; die gemeenskap verwag dat rou “verby” is terwyl die werklike stilte dan eers begin.',
      en: 'After week three visits stop; the community assumes grief is “over” right when the deepest silence begins.',
    },
    theoryPracticeBridge: {
      af: 'Teorie oor langtermyn-rou en begeleiding bots met ’n kultuur van vinnige afsluiting en ongemak met kwaad of trane.',
      en: 'Theory on long-term bereavement accompaniment clashes with a culture seeking quick closure and uncomfortable with anger or tears.',
    },
    contextSourceBadge: {
      af: 'Louw — Pastorale Hoop in Lyding & Van Arkel',
      en: 'Louw — Pastoral Hope in Suffering & Van Arkel',
    },
    personaName: {
      af: 'Oom Koos van der Merwe',
      en: 'Uncle Koos van der Merwe',
    },
    personaRoleLabel: {
      af: 'Lidmaat (3 maande ná verlies van lewensmaat)',
      en: 'Congregant (3 months after losing spouse)',
    },
    personaStatement: {
      af: '“Die eerste twee weke was my kombuis vol mense. Nou, drie maande later, is die huis doodstil en ek kry nie meer gebid nie. Party dae is ek kwaad vir God—is ek nou besig om my geloof te verloor?”',
      en: '“The first two weeks my kitchen was full of people. Now, three months later, the house is dead silent and I cannot even pray anymore. Some days I am angry at God—am I losing my faith?”',
    },
    personaSourceBadge: {
      af: 'Louw — Klaaglied & Eerlikheid voor God',
      en: 'Louw — Lament & Honesty Before God',
    },
    responseOptions: [
      {
        id: 'lid2-opt1',
        label: {
          af: 'Bevestig klaaglied as geloofsgetrouheid & bly teenwoordig',
          en: 'Affirm lament as faithful honesty & stay present',
        },
        text: {
          af: '“Drie maande later raak die stilte dikwels die hardste, Oom Koos. Om eerlik kwaad en sprakeloos te wees, is nie geloofsverlies nie—die Psalms self gee woorde vir daardie pyn. Jy hoef nie vandag te presteer nie; ek sit net hier saam met jou.”',
          en: '“Three months in, the silence often hits hardest, Uncle Koos. Being honestly angry and wordless is not losing faith—the Psalms themselves hold that exact ache. You do not need to perform prayer today; I am simply sitting here with you.”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Louw — Teologie van Klaaglied & Teenwoordigheid',
          en: 'Louw — Theology of Lament & Presence',
        },
      },
      {
        id: 'lid2-opt2',
        label: {
          af: 'Korrigeer emosie met reëls (dwingend)',
          en: 'Correct emotion with rules (coercive)',
        },
        text: {
          af: '“Oom moet nooit kwaad wees vir God nie; Oom behoort dankbaar te wees vir die jare wat julle gehad het.”',
          en: '“You must never be angry with God; you should just focus on being thankful for the years you had.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Emosionele Voorskrif',
          en: 'Language Warning — Emotional Policing',
        },
      },
      {
        id: 'lid2-opt3',
        label: {
          af: 'Verduidelik lyding weg (omseiling)',
          en: 'Explain suffering away (bypassing)',
        },
        text: {
          af: '“Alles gebeur met ’n rede en dis God se wil; bid net meer en jy sal vrede kry.”',
          en: '“Everything happens for a reason and it is God’s will; just pray more and peace will return.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Klaaglied-omseiling',
          en: 'Safeguard Check — Lament Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Louw — Cura Vitae & Osmer — Normatief/Pragmaties',
          en: 'Louw — Cura Vitae & Osmer — Normative/Pragmatic',
        },
        osmerDescriptive: {
          af: 'Sien raak dat sorg ná ’n begrafnis skerp afplat en hoe rou tydelik sprakeloosheid meebring.',
          en: 'Sees how care drops sharply after a funeral and how grief naturally brings temporary wordlessness.',
        },
        osmerInterpretive: {
          af: 'Herinterpreteer “nie kan bid nie” nie as ongeloof nie, maar as diep verlies-uitputting.',
          en: 'Reinterprets “cannot pray” not as unbelief, but as deep bereavement exhaustion.',
        },
        osmerNormative: {
          af: 'Bybelse klaaglied-tradisie legitimeer eerlike woede en trane voor ’n meegevoelende God.',
          en: 'Biblical lament tradition legitimizes honest anger and tears before a compassionate God.',
        },
        osmerPragmatic: {
          af: 'Bied stil teenwoordigheid sonder geloofsprestasie aan—en skep ’n model vir volgehoue maand-3 en maand-6 kontak.',
          en: 'Offers quiet presence without spiritual performance—and models sustained month-3 and month-6 check-ins.',
        },
        holismSummary: {
          af: 'Integreer emosionele rou, geestelike eerlikheid, en die gemeentelike ritme van sorg.',
          en: 'Integrates emotional grief, spiritual honesty, and the congregational rhythm of ongoing care.',
        },
        safeguardAssessment: {
          af: 'Diep empaties en totaal vry van dwingende korreksies of vrome clichés.',
          en: 'Deeply empathetic and completely free of coercive corrections or pious clichés.',
        },
        referralBoundaryNote: {
          af: 'Let op oor weke heen vir gekompliseerde rou, ernstige gewigsverlies of wanhoop om nie meer te wil lewe nie—dit vra mediese en rou-beradingsverwysing.',
          en: 'Monitor over weeks for complicated grief, severe self-neglect, or wishes not to live—those require medical and grief-counseling referral.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Stel ’n “3-Maande & 6-Maande Onthou-Kalender” in die gemeente op sodat drie roterende lidmate ná die begrafnis steeds stilweg kom sit of saam tee drink.',
          en: 'DIY Workshop Takeaway: Establish a “3-Month & 6-Month Remembrance Calendar” in your congregation so three rotating members continue quiet visits long after the funeral.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Louw — Klaaglied & Safeguard-toets',
          en: 'Louw — Lament & Safeguard Check',
        },
        osmerDescriptive: {
          af: 'Sien die moed raak waarmee iemand in rou sy twyfel deel; dit mag nie afgestraf word nie.',
          en: 'Recognize the courage it takes for a grieving person to voice spiritual doubt; it must not be policed.',
        },
        osmerInterpretive: {
          af: '“Alles gebeur met ’n rede” sluit rou af en veroorsaak dikwels langtermyn geestelike vervreemding.',
          en: '“Everything happens for a reason” shuts down grief and often causes long-term spiritual alienation.',
        },
        osmerNormative: {
          af: 'In die pastoraat dra ons stilte saam (Job se vriende toe hulle nog stilgebly het), nie vinnige verklarings nie.',
          en: 'Pastoral care shares silence rather than forcing tidy explanations.',
        },
        osmerPragmatic: {
          af: 'Verwyder voorskrifte oor hoe hy “behoort te voel” en fokus op volgehoue teenwoordigheid.',
          en: 'Remove prescriptions on how he “ought to feel” and focus on sustained presence.',
        },
        holismSummary: {
          af: 'Eer die fisiese stilte van die huis, sy emosionele eerlikheid en behoefte aan gemeenskap.',
          en: 'Honor the physical silence of the home, emotional honesty, and need for steady companionship.',
        },
        safeguardAssessment: {
          af: 'Vermy dwingende woorde en teologiese clichés oor God se wil.',
          en: 'Avoid coercive imperatives and clichés explaining away pain as God’s will.',
        },
        referralBoundaryNote: {
          af: 'Indien langdurige wanhoop of selfverwaarlosing intree, verwys sagkens na professionele gesondheids- of rouspesialiste.',
          en: 'If prolonged despair or self-neglect emerges, gently connect to medical or grief specialists.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Lees saam ’n Klaaglied-psalm en bespreek hoekom die gemeente soms banger vir trane is as God.',
          en: 'DIY Workshop Takeaway: Read a lament psalm together and discuss why congregations sometimes fear tears more than God does.',
        },
      },
    },
  },
  {
    id: 'lidmaat-voice-02',
    personaId: 'lidmaat',
    levels: ['entry', 'honours'],
    voiceGender: 'female',
    voiceGenderByLang: {
      af: 'female',
      en: 'male',
    },
    localAudioUrl: '/assets/aistudio/02.Ge_soleerde_Lidmaat_b9929f51.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/02.Ge_soleerde_Lidmaat_b9929f51.mp3',
      en: '/assets/aistudio/02._Isolated_Congregant__M__b8f839b6.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 02 · Geïsoleerde Lidmaat (Vroulik)',
      en: 'Voice 02 · Isolated Congregant (Male)',
    },
    themeTag: {
      af: 'Uitgeputte Tuisversorging, Skuldgevoel & “Laat Weet Net”-Gaping',
      en: 'Exhausted Home Caregiving, Guilt & the “Just Let Us Know” Gap',
    },
    settingAndTime: {
      af: 'Tuisbesoek in ’n oorvol sitkamer ná drie Sondae se afwesigheid weens voltydse versorging',
      en: 'Home visit in a lived-in living room after three Sundays away due to round-the-clock caregiving',
    },
    activeInCongregation: {
      af: 'Goedbedoelende aanbod van die gemeente: “Laat weet net as julle iets nodig het.”',
      en: 'Well-meaning congregational offer: “Just let us know if you need anything.”',
    },
    missingGap: {
      af: 'Die uitgeputte lidmaat het nie die kognitiewe of fisiese energie om hulp te organiseer nie, en dra diep skuldgevoelens oor Sondag-afwesigheid.',
      en: 'The isolated member lacks the cognitive and physical energy to coordinate help, and carries deep guilt over missing Sunday worship.',
    },
    theoryPracticeBridge: {
      af: 'Passiewe “laat weet net”-sorg skuif die organiseer-las terug op die lydende. Praktiese teologie (Louw & Van Arkel) vra proaktiewe, konkrete onderlinge sorg sonder skuldoplegging.',
      en: 'Passive “just let us know” care shifts the organizing burden back onto the suffering person. Practical theology (Louw & Van Arkel) calls for proactive, concrete mutual care without guilt.',
    },
    contextSourceBadge: {
      af: 'Louw — Relasionele Welwees & Van Arkel — Onderlinge Sorg',
      en: 'Louw — Relational Well-being & Van Arkel — Mutual Care',
    },
    personaName: {
      af: 'Hester du Toit (Stem 02)',
      en: 'Jaco du Toit (Voice 02)',
    },
    personaRoleLabel: {
      af: 'Geïsoleerde Lidmaat & Versorger · Opgeneemde Stem 02',
      en: 'Isolated Congregant & Caregiver (M) · Recorded Voice 02',
    },
    personaStatement: {
      af: '“Askuus tog dat dit so deurmekaar lyk hier binne. Kom maar in, skuif net daardie goed van die stoel af. Ek het regtig nie vandag by alles uitgekom nie. Ek weet ons was al vir drie Sondae nie in die kerk nie en ek voel vreeslik sleg daaroor, regtigwaar. Maar tussen die medisyne, die doktersafsprake en die nagte wat ons nie slaap nie, weet ek partykeer nie eers watter dag van die week dit is nie. Almal sê altyd ek moet net laat weet as ek hulp nodig het, maar… ek het nie eers die energie om te verduidelik waarmee ek hulp nodig het nie. Ek is net so verskriklik moeg.”',
      en: '“I am so sorry it looks so messy in here. Come on in, just move those things off the chair. I really did not get through everything today. I know we have missed church for three Sundays and I feel terrible about it, truly. But between the medication, the doctor appointments, and the sleepless nights, sometimes I do not even know which day of the week it is. Everyone always says I should just let them know if I need help, yet I don’t even have the energy to explain what I need help with. I am just so terribly tired.”',
    },
    personaSourceBadge: {
      af: 'Louw — Cura Vitae & Van Arkel — Uitputting vs. Gedeelde Las',
      en: 'Louw — Cura Vitae & Van Arkel — Exhaustion vs. Shared Burden',
    },
    responseOptions: [
      {
        id: 'lidv2-opt1',
        label: {
          af: 'Ontlas skuld & bied konkrete, lae-energie keuses met toestemming',
          en: 'Relieve guilt & offer concrete, low-effort choices with consent',
        },
        text: {
          af: '“Jy hoef glad nie om verskoning te vra oor die huis of die afgelope drie Sondae nie, Hester—jy dra onophoudelike sorg dag en nag. Jy hoef ook nie nou enigiets te verduidelik of te reël nie. Sou dit okay wees as ek Donderdag om vieruur ’n warm ete voor jou deur neersit sonder dat jy hoef oop te maak, óf vir twee ure kom sit sodat jy kan slaap?”',
          en: '“You do not owe any apology for the house or the past three Sundays, Jaco—you are carrying round-the-clock care. Nor do you need to explain or organize anything right now. Would it be okay if on Thursday at four I drop a warm meal at your door without you needing to host, or sit quietly for two hours so you can sleep?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Van Arkel — Proaktiewe Onderlinge Sorg & Louw — Genade',
          en: 'Van Arkel — Proactive Mutual Care & Louw — Grace',
        },
      },
      {
        id: 'lidv2-opt2',
        label: {
          af: 'Skuif verantwoordelikheid terug na haar (dwingend)',
          en: 'Push organizing burden back onto her (coercive)',
        },
        text: {
          af: '“Jy moet vir ons ’n lysie maak van wat ons kan doen en jy behoort Sondag te kom sodat die gemeente jou kan ondersteun.”',
          en: '“You must make us a list of what we can do and you should come on Sunday so the congregation can support you.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Las-oplê',
          en: 'Language Warning — Coercive Burdening',
        },
      },
      {
        id: 'lidv2-opt3',
        label: {
          af: 'Geestelike gerusstelling wat liggaamlike uitputting misken (omseiling)',
          en: 'Spiritual reassurance ignoring physical exhaustion (bypassing)',
        },
        text: {
          af: '“Moenie skuldig voel nie; God se wil dra jou deur en as jy net meer bid, sal jy nuwe krag vir die nagte kry.”',
          en: '“Do not feel guilty; God’s will carries you through and if you just pray harder, you will receive new strength for the nights.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Liggaamlike Uitputting Omseil',
          en: 'Safeguard Check — Bypassing Physical Exhaustion',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Vier Take & Louw — Holistiese Sorg',
          en: 'Osmer — Four Tasks & Louw — Holistic Care',
        },
        osmerDescriptive: {
          af: 'Jy het al die sleutel-tekens in Stem 02 gehoor: slaaptekort, mediese roetine-lading, tydsverwarring, kerk-skuld en die verlamming van “laat weet net”.',
          en: 'You caught every key signal in Voice 02: sleep deprivation, medical schedule load, time disorientation, worship guilt, and the paralysis of “just let us know.”',
        },
        osmerInterpretive: {
          af: 'Jy sien waarom vae aanbiedinge faal: besluite neem kos energie wat ’n uitgeputte versorger nie oorhet nie. Konkrete, lae-drempel keuses gee waardigheid terug.',
          en: 'You see why vague offers fail: decision-making consumes energy an exhausted caregiver no longer has. Concrete, low-friction options restore dignity.',
        },
        osmerNormative: {
          af: 'Beliggaam genade bo kerklike prestasie: haar afwesigheid van drie Sondae is nie ontrou nie, maar ’n roep om die gemeente om die kerk na háár huis toe te dra.',
          en: 'Embodies grace over church attendance performance: missing three Sundays is not unfaithfulness, but a call for the congregation to bring koinonia into the caregiver’s home.',
        },
        osmerPragmatic: {
          af: 'Bied twee klein, spesifieke en toestemming-gebaseerde opsies aan (ete sonder gasheerskap / twee uur slaap-aflos).',
          en: 'Offers two small, specific, consent-based options (meal drop-off with zero hosting / two hours of sleep respite).',
        },
        holismSummary: {
          af: 'Eer die fisiese werklikheid (slaaptekort, deurmekaar kamer), emosionele skuld, relasionele isolasie en geestelike genade gelyk.',
          en: 'Honors physical reality (sleep loss, lived-in home), emotional guilt, relational isolation, and spiritual grace together.',
        },
        safeguardAssessment: {
          af: 'Uitstekend: geen “moet/net”, volle respek vir haar grense, en geen eis om dankbaar of gasvry te wees nie.',
          en: 'Exemplary: zero “must/should/just”, full respect for personal boundaries, and no expectation to perform hospitality.',
        },
        referralBoundaryNote: {
          af: 'Medisyne, doktersafsprake en chroniese slaaptekort kan lei tot gevaarlike medikasie-foute of kliniese uitputting—kontroleer sagkens of tuisverpleging, maatskaplike ondersteuning of mediese hersiening nodig is.',
          en: 'Medication schedules, doctor appointments, and chronic sleep loss carry risk of clinical burnout or caregiver strain—gently check whether home nursing, social work, or medical respite support is needed.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Verban die frase “Laat weet net as jy iets nodig het” in julle wyk. Vervang dit met die “Twee Konkrete Opsies”-reël (bv. “Ek kan Donderdag ’n ete bring óf Saterdagoggend twee uur sit—watter een pas?”).',
          en: 'DIY Workshop Takeaway: Retire the phrase “Just let me know if you need anything” in your congregation. Replace it with the “Two Concrete Options” rule (e.g., “I can drop dinner Thursday or sit for two hours Saturday morning—which helps most?”).',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Louw — Antropologie & Van Arkel — Las-oorlading',
          en: 'Louw — Anthropology & Van Arkel — Caregiver Overload',
        },
        osmerDescriptive: {
          af: 'Luister weer na Stem 02: sy sê spesifiek “ek het nie eers die energie om te verduidelik waarmee ek hulp nodig het nie.”',
          en: 'Listen again to Voice 02: the caregiver explicitly says “I don’t even have the energy to explain what I need help with.”',
        },
        osmerInterpretive: {
          af: 'Om te vra vir ’n “lysie” of om te sê “bid net meer” verhoog haar kognitiewe las en vererger haar skuldgevoel oor drie Sondae se afwesigheid.',
          en: 'Asking for a “list” or saying “just pray harder” increases cognitive burden and deepens guilt over missing church.',
        },
        osmerNormative: {
          af: 'Onderlinge sorg dra laste af; dit deel nie nuwe take aan die uitgeputte versorger uit nie.',
          en: 'Mutual care lifts burdens; it does not assign extra tasks to an exhausted caregiver.',
        },
        osmerPragmatic: {
          af: 'Vervang vae vrae en geestelike clichés met een konkrete, toestemming-gedrewe daad van verligting.',
          en: 'Replace vague requests and spiritual clichés with one concrete, consent-driven act of relief.',
        },
        holismSummary: {
          af: 'Fisiese uitputting en slaaptekort kan nie deur blote wilskrag of skuldgevoel opgelos word nie.',
          en: 'Physical exhaustion and sleep deprivation cannot be resolved by willpower or guilt.',
        },
        safeguardAssessment: {
          af: 'Verwyder dwingende “jy moet/behoort/net” en enige suggestie dat meer gebed slaaptekort vervang.',
          en: 'Remove coercive “must/should/just” and any suggestion that prayer substitutes for rest.',
        },
        referralBoundaryNote: {
          af: 'Chroniese slaapverlies en mediese versorgingsdruk vra dikwels mediese/tuisversorgingsondersteuning bo en behalwe gemeentelike maaltye.',
          en: 'Chronic sleep loss and medical care strain often require clinical or home-care respite support alongside congregational meals.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen om ’n huisbesoek-aanbod te skryf wat nul gasheerskap en nul beplanning van die versorger verwag.',
          en: 'DIY Workshop Takeaway: Practice writing a care offer that requires zero hosting and zero planning from the exhausted caregiver.',
        },
      },
    },
  },

  // ================= FAMILIELID POOL =================
  {
    id: 'familielid-voice-03',
    personaId: 'familielid',
    levels: ['entry', 'honours'],
    voiceGender: 'female',
    localAudioUrl: '/assets/aistudio/03.Bekommerde_Familielid_3646d280.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/03.Bekommerde_Familielid_3646d280.mp3',
      en: '/assets/aistudio/03.Protective_Family_Member__Tannie_Betsie_Venter____Female_voice_50953c91.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 03 · Bekommerde Familielid (Vroulik)',
      en: 'Voice 03 · Protective Family Member (Female)',
    },
    themeTag: {
      af: 'Gesinswaardigheid, Gemeentelike Skinder & Toestemmingsgrense',
      en: 'Family Dignity, Congregational Gossip & Consent Boundaries',
    },
    settingAndTime: {
      af: 'By die voordeur ná iemand ongevraagde gebedsnuus oor haar gesin versprei het',
      en: 'At the front doorway after unsolicited prayer updates circulated about her household',
    },
    activeInCongregation: {
      af: 'Sterk informele nuusnetwerk en veertig jaar se lojale familiebetrokkenheid by dieselfde gemeente.',
      en: 'Strong informal communication network and forty years of loyal multi-generational belonging.',
    },
    missingGap: {
      af: 'Vertroulikheidsgrense ontbreek wanneer “omgee” in skinder verander; langtermyn-gesinne ervaar pastorale toenadering dan as bemoeisug en verlies aan waardigheid.',
      en: 'Confidentiality norms break down when “concern” turns into gossip; proud long-time families experience care as patronizing control.',
    },
    theoryPracticeBridge: {
      af: 'Daniël Louw koppel pastoraat aan menswaardigheid (dignity) eerder as redderskap. J. de Jongh van Arkel wys hoe swak grense in gemeentes weerstand en onttrekking veroorsaak.',
      en: 'Daniël Louw anchors pastoral care in human dignity rather than patronizing rescue. Van Arkel shows how blurred confidentiality triggers defensive withdrawal.',
    },
    contextSourceBadge: {
      af: 'Louw — Menswaardigheid & Van Arkel — Vertroulikheid',
      en: 'Louw — Human Dignity & Van Arkel — Confidentiality',
    },
    personaName: {
      af: 'Tannie Betsie Venter (Stem 03)',
      en: 'Mrs. Betsie Venter (Voice 03)',
    },
    personaRoleLabel: {
      af: 'Bekommerde Familielid (40 Jaar Lidmaat) · Opgeneemde Stem 03',
      en: 'Protective Family Member (40-Year Member) · Recorded Voice 03',
    },
    personaStatement: {
      af: '“Jy weet mos hoe mense in die gemeente daarvan hou om te praat en ’n ophef van dinge te maak. Party mense weet net nie hoe om hulle swaarkry met waardigheid te dra nie. Ek is al 40 jaar in hierdie gemeente en ek het wragtig nie nodig dat mense oor my kommandeer asof ek nie my eie huisgesin kan hanteer nie.”',
      en: '“You know very well how people in this congregation love to talk and make a fuss over things. Some people simply do not know how to carry their hardship with dignity. I have been in this congregation for 40 years and I truly do not need people bossing me around as if I cannot handle my own household.”',
    },
    personaSourceBadge: {
      af: 'Louw — Waardigheid & Magsvrye Teenwoordigheid',
      en: 'Louw — Dignity & Non-Patronizing Presence',
    },
    responseOptions: [
      {
        id: 'famv3-opt1',
        label: {
          af: 'Bevestig waardigheid, erken skinder-seer & respekteer grense',
          en: 'Affirm dignity, acknowledge gossip breach & respect boundaries',
        },
        text: {
          af: '“Veertig jaar se trou beteken jy ken hierdie gemeente deur en deur, Tannie Betsie, en ek verstaan hoekom praatjies en mense wat wil kommandeur so seermaak. Ek is nie hier om oor jou huisgesin te besluit nie. Wat is vir jou vertroulik en veilig vandag—of sou jy verkies dat ons net met rus laat tensy jy self iets deel?”',
          en: '“Forty years of faithfulness means you know this congregation inside out, Mrs. Venter, and I understand why gossip and people trying to take charge sting deeply. I am not here to direct your household. What feels respectful and confidential to you today—or would you prefer space unless you choose to reach out?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Van Arkel — Toestemming & Louw — Menswaardigheid',
          en: 'Van Arkel — Consent & Louw — Human Dignity',
        },
      },
      {
        id: 'famv3-opt2',
        label: {
          af: 'Verdedig die gemeente & berispe haar trots (dwingend)',
          en: 'Defend the church & rebuke her pride (coercive)',
        },
        text: {
          af: '“Tannie moet nie so trots wees nie; jy moet die gemeente toelaat om te help en nie kwaad word vir mense wat omgee nie.”',
          en: '“You must not be so proud; you should let the congregation help instead of getting defensive with caring people.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Skuldoplegging & Onrespek',
          en: 'Language Warning — Blaming & Coercion',
        },
      },
      {
        id: 'famv3-opt3',
        label: {
          af: 'Vrome antwoord wat gesinsgrens-skending ignoreer (omseiling)',
          en: 'Pious reply ignoring boundary violation (bypassing)',
        },
        text: {
          af: '“Dis maar net die duiwel wat onmin saai—vergewe hulle net en vertrou God se wil sal alle praatjies stilmaak.”',
          en: '“It is just spiritual opposition—just forgive them and trust God’s will will quiet all the talk.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Vertroulikheidsbreuk Omseil',
          en: 'Safeguard Check — Bypassing Confidentiality Breach',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Interpretatief/Normatief & Louw — Waardigheid',
          en: 'Osmer — Interpretive/Normative & Louw — Dignity',
        },
        osmerDescriptive: {
          af: 'Jy het die werklike oorsaak agter haar skerp toon gehoor: geskende vertroulikheid, verlies aan gesinsagentskap en 40 jaar se verbondenheid.',
          en: 'You heard what sits beneath her sharp tone: broken confidentiality, loss of household agency, and 40 years of faithful belonging.',
        },
        osmerInterpretive: {
          af: 'Wat buitestanders as “hardkoppige trots” etiketteer, is dikwels ’n beskermende grens teen ongevraagde beheer en wyks-skinder.',
          en: 'What outsiders label “stubborn pride” is often a healthy protective boundary against unsolicited control and ward gossip.',
        },
        osmerNormative: {
          af: 'Onderlinge sorg in Christus is altyd gelykwaardig en vertroulik; dit kommandeur nooit ’n ander huisgesin nie.',
          en: 'Mutual care in Christ is always respectful and confidential; it never takes command over another household.',
        },
        osmerPragmatic: {
          af: 'Herstel beheer aan haar deur eksplisiete keuse en vertroulikheid te bied.',
          en: 'Restores agency by offering explicit choice and strict confidentiality.',
        },
        holismSummary: {
          af: 'Eer gesinskonteks, emosionele beskerming, generasie-lojaliteit en veilige gemeenskap saam.',
          en: 'Honors household context, emotional self-protection, generational loyalty, and safe community.',
        },
        safeguardAssessment: {
          af: 'Geen veroordeling van haar “trots” en geen dwingende opdrag om hulp te aanvaar nie.',
          en: 'No shaming of “pride” and zero coercion to accept unwanted intervention.',
        },
        referralBoundaryNote: {
          af: 'Waar die familie ’n verborge mediese, finansiële of versorgingskrisis dra, skep vertroulike vertroue die brug na maatskaplike dienste sonder openbare skaamte.',
          en: 'Where a proud family quietly carries a medical, financial, or caregiving strain, confidential trust opens the door to social services without public shame.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Stel ’n “Geen Gebedsketting Sonder Toestemming”-reël in die gemeente in voordat enige gesin se nuus gedeel word.',
          en: 'DIY Workshop Takeaway: Adopt a strict “No Prayer-Chain Sharing Without Explicit Consent” rule before circulating any household’s situation.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Van Arkel — Vertroulikheidsgrense & Safeguard-toets',
          en: 'Van Arkel — Confidentiality Boundaries & Safeguard Check',
        },
        osmerDescriptive: {
          af: 'Stem 03 wys spesifiek na twee dinge: mense wat praat (“skinder”) en mense wat oor haar “kommandeer”.',
          en: 'Voice 03 points directly to two triggers: people talking (“gossip”) and people trying to “boss” her household.',
        },
        osmerInterpretive: {
          af: 'Om haar van “trots” te beskuldig of die skinder geestelik weg te praat, vernietig alle oorblywende vertroue in die gemeente.',
          en: 'Accusing her of “pride” or spiritualizing away broken confidentiality destroys remaining trust in the congregation.',
        },
        osmerNormative: {
          af: 'Egte pastoraat beskerm mense se privaatheid en menswaardigheid as heilige grens.',
          en: 'Authentic pastoral care guards privacy and human dignity as a sacred trust.',
        },
        osmerPragmatic: {
          af: 'Vra wat vertroulik moet bly en vra verskoning namens onsensitiewe inmenging waar nodig.',
          en: 'Ask what must remain confidential and honor her pace.',
        },
        holismSummary: {
          af: 'Sien hoe relasionele veiligheid en privaatheid voorwaardes is vir enige emosionele openheid.',
          en: 'Recognize relational safety and privacy as prerequisites for any emotional openness.',
        },
        safeguardAssessment: {
          af: 'Verwyder dwingende “jy moet” en moenie skinderbreuke met vrome aanhalings toesmeer nie.',
          en: 'Remove coercive “must/should” and never cover confidentiality breaches with pious quotes.',
        },
        referralBoundaryNote: {
          af: 'As daar spanning of onveiligheid agter die gesinsdeur is, vereis dit diskrete, professionele maatskaplike of beradingskanale—nie wyksnuus nie.',
          en: 'If serious strain or safety risks exist behind closed doors, offer discreet professional social-work or counseling channels—never ward gossip.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen om in ’n eerste gesprek met ’n beskermende familielid eers drie keer te luister en een vertroulikheidswaarborg te gee voordat enige hulp genoem word.',
          en: 'DIY Workshop Takeaway: Practice giving one clear confidentiality pledge and listening deeply before offering any practical help to a protective family member.',
        },
      },
    },
  },

  // ================= KERKVERLATER (TEORETIESE LENS) POOL =================
  {
    id: 'kerkverlater-voice-05',
    personaId: 'kerkverlater',
    levels: ['doctoral'],
    voiceGender: 'female',
    voiceGenderByLang: {
      af: 'female',
      en: 'male',
    },
    localAudioUrl: '/assets/aistudio/05.Gelowige_Kerkverlater_63d1eecf.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/05.Gelowige_Kerkverlater_63d1eecf.mp3',
      en: '/assets/aistudio/05.Withdrawing_Believer_fb9ce754.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 05 · Gelowige Kerkverlater (Vroulik · Literatuurlens)',
      en: 'Voice 05 · Withdrawing Believer (Male · Literature Lens)',
    },
    themeTag: {
      af: 'Ongehoorde Pyn, Leraarsoorgang & Stille Onttrekking',
      en: 'Unheard Pain, Pastoral Transition & Quiet Withdrawal',
    },
    settingAndTime: {
      af: 'Illustratiewe oefengeskets (teoretiese kerkverlaters-lens): ’n ouer gelowige lidmaat wat stelselmatig ná ’n gemeentelike leierskapsoorgang onttrek het',
      en: 'Illustrative training vignette (theoretical church-leavers lens): a long-time believer stepping back after a pastoral transition',
    },
    activeInCongregation: {
      af: 'Nuwe strukture en vinnige kerkraad-besluite om die gemeente modern en doeltreffend te bestuur.',
      en: 'New programs and brisk council decisions aimed at efficient congregational renewal.',
    },
    missingGap: {
      af: 'Emosionele bande met ’n geliefde vorige leraar (soos “dominee Ferreira”) is nooit gerou nie; ouer lidmate ervaar dat niemand meer tyd het om werklik te luister nie.',
      en: 'Grief over a beloved former minister was never processed; longtime members feel nobody pauses to listen anymore.',
    },
    theoryPracticeBridge: {
      af: 'Kerkverlaters-literatuur (streng as teoretiese lens gebruik) toon dat gelowige onttrekkers dikwels nie geloof verloor nie, maar vertroue in ’n gemeenskap waar niemand luister nie.',
      en: 'Church-leaving literature (applied strictly as a theoretical lens) highlights that believing leavers rarely reject faith itself, but disengage when nobody truly listens.',
    },
    contextSourceBadge: {
      af: 'Kerkverlaters-Literatuurlens & Osmer — Beskrywend-Empiries',
      en: 'Kerkverlaters Literature Lens & Osmer — Descriptive-Empirical',
    },
    personaName: {
      af: 'Tannie Magda Lourens (Stem 05 · Teoretiese Lens)',
      en: 'Mr. Gerrit Lourens (Voice 05 · Theoretical Lens)',
    },
    personaRoleLabel: {
      af: 'Gelowige Kerkverlater (Vroulik) · Opgeneemde Stem 05',
      en: 'Believing Church Leaver (Male) · Recorded Voice 05',
    },
    personaStatement: {
      af: '“My kind, niemand… niemand luister nie. As dominee Ferreira nog geleef het, sou ons nie met hierdie gesit het nie. Ag nee.”',
      en: '“My child, nobody… nobody listens anymore. If Reverend Ferreira were still alive, we would not be sitting with this mess. Oh no.”',
    },
    personaSourceBadge: {
      af: 'Louw — Rou oor Gemeenskap & Kerkverlaters-Lens',
      en: 'Louw — Communal Grief & Church-Leavers Lens',
    },
    responseOptions: [
      {
        id: 'kerkv5-opt1',
        label: {
          af: 'Bly in stilte, erken die diep verlies & luister sonder verdediging',
          en: 'Stay unhurried, honor his grief & listen without defending the institution',
        },
        text: {
          af: '“Dit moet so swaar en alleen wees om oor en oor te voel niemand hoor regtig wat binne-in aangaan nie. Dit klink ook hoe diep dominee Ferreira se omgee vir julle steeds gemis word. Ek wil nie vandag enigiets verdedig of regpraat nie—as jy kans sien, vertel my wat vir jou die seerste voel?”',
          en: '“Feeling repeatedly that nobody truly hears what is happening must be deeply lonely. It also sounds how deeply Reverend Ferreira’s care is still missed. I am not here to defend or fix anything right now—if you feel up to it, what feels heaviest for you?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Louw — Hermeneutiek van Ontmoeting & Nel — Luistergemeente',
          en: 'Louw — Hermeneutics of Encounter & Nel — Listening Church',
        },
      },
      {
        id: 'kerkv5-opt2',
        label: {
          af: 'Verdedig huidige leierskap & sê sy moet aanbeweeg (dwingend)',
          en: 'Defend current leadership & urge him to move on (coercive)',
        },
        text: {
          af: '“Tannie moet verstaan tye verander; jy behoort aan die nuwe leraar ’n kans te gee en nie altyd in die verlede vas te bly sit nie.”',
          en: '“You must understand times change; you should give the new minister a chance and just stop living in the past.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Institusionele Verdediging',
          en: 'Language Warning — Institutional Defensiveness',
        },
      },
      {
        id: 'kerkv5-opt3',
        label: {
          af: 'Geestelike dooddoener oor leierskap (omseiling)',
          en: 'Spiritual cliché about church leadership (bypassing)',
        },
        text: {
          af: '“Onthou, dis nie oor ’n dominee nie maar oor die Here; as jy net meer bid sal God se wil jou vrede oor die gemeente gee.”',
          en: '“Remember, church is not about a minister; if you just pray harder, God’s will will give you peace with the congregation.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Gevoelens van Verlies Omseil',
          en: 'Safeguard Check — Bypassing Relational Loss',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Vier Take & Kerkverlaters-Lens',
          en: 'Osmer — Four Tasks & Church-Leavers Lens',
        },
        osmerDescriptive: {
          af: 'Jy het albei lae van Stem 05 raakgehoor: die herhaalde pyn (“niemand luister nie”) én die onverwerkte rou oor ’n vorige herder.',
          en: 'You heard both layers in Voice 05: repeated invalidation (“nobody listens”) and unprocessed grief for a beloved past minister.',
        },
        osmerInterpretive: {
          af: 'Deur die kerkverlaters-literatuurlens (nie veldonderhoud-data nie) sien ons dat institusionele verdediging onttrekking versnel, terwyl nie-defensiewe luister behoort kan herstel.',
          en: 'Through the church-leavers literature lens (not empirical interview claims), institutional defensiveness accelerates departure whereas non-defensive listening rebuilds trust.',
        },
        osmerNormative: {
          af: 'Bevestig dat Christus se herderskap deur aandagtige teenwoordigheid en geduldige deernis gewys word, nie deur kerklike debat te wen nie.',
          en: 'Affirms Christ-like care through patient presence rather than winning an argument for church leadership.',
        },
        osmerPragmatic: {
          af: 'Skep ’n veilige luisterplek sonder agendas, en nooi ’n gemeentelike luisterproses oor onverwerkte oorgangspyn.',
          en: 'Creates an agenda-free listening space and models congregational listening around unprocessed transitions.',
        },
        holismSummary: {
          af: 'Integreer emosionele rou, historiese geheue (kontekstueel), geloofsvertroue (geestelik) en relasionele veiligheid.',
          en: 'Integrates emotional grief, communal memory (contextual), faith trust (spiritual), and relational safety.',
        },
        safeguardAssessment: {
          af: 'Voorbeeldig: nul verdediging, nul “jy moet”, en duidelike erkenning van menslike seer.',
          en: 'Exemplary: zero defensiveness, zero “must/should/just”, and clear honoring of grief.',
        },
        referralBoundaryNote: {
          af: 'As die pyn dieper skade, kerklike magsmisbruik of langdurige vereensaming by ’n kwesbare bejaarde raak, skakel betroubare onafhanklike berading of maatskaplike sorg in.',
          en: 'If deeper harm, church power abuse, or severe elder isolation surfaces, involve trusted independent counseling or social care.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Hou ’n “Luister Sonder Verdediging”-rondte waar jonger en ouer lidmate sê wat hulle mis en wat steeds lewe ná veranderinge in die gemeente.',
          en: 'DIY Workshop Takeaway: Host a “Listening Without Defensiveness” circle where members share what they miss and what still gives life after leadership transitions.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Kerkverlaters-Lens & Safeguard-waarskuwing',
          en: 'Church-Leavers Lens & Safeguard Warning',
        },
        osmerDescriptive: {
          af: 'Sy sê uitdruklik “niemand luister nie”—deur haar reg te wys oor verandering, bevestig jy ongelukkig daardie presiese ervaring.',
          en: 'He explicitly says “nobody listens”—correcting him about embracing change sadly proves his very fear.',
        },
        osmerInterpretive: {
          af: 'Institusionele verdediging en “bid net meer” silenseer ouer lidmate wat werklike verlies dra.',
          en: 'Institutional defensiveness and “just pray harder” silence longtime members carrying real relational loss.',
        },
        osmerNormative: {
          af: 'God luister eers na die klaagstem voordat rigting gegee word.',
          en: 'God listens to lament before offering direction.',
        },
        osmerPragmatic: {
          af: 'Sit eers stil en vra oop wat verlore gevoel het sonder om die huidige kerkraad te verdedig.',
          en: 'Sit calmly and ask openly what feels lost without defending church structures.',
        },
        holismSummary: {
          af: 'Verandering raak emosies, liggaamlike moegheid (“ag nee”) en gemeenskaplike behoort.',
          en: 'Change touches emotion, bodily weariness, and communal belonging.',
        },
        safeguardAssessment: {
          af: 'Verwyder dwingende “moet/behoort” en vermy om rou met vrome frases af te maak.',
          en: 'Remove coercive “must/should” and avoid dismissing grief with spiritual phrases.',
        },
        referralBoundaryNote: {
          af: 'Hou rekening met moontlike kliniese depressie of sorgbehoefte by geïsoleerde senior lidmate.',
          en: 'Stay attentive to possible clinical depression or practical elder-care needs.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen om 90 sekondes lank stil na ’n kritieke storie te luister sonder enige verdediging of advies.',
          en: 'DIY Workshop Takeaway: Practice listening for 90 seconds to a painful critique with zero defensiveness or advice.',
        },
      },
    },
  },
  {
    id: 'kerkverlater-voice-07',
    personaId: 'kerkverlater',
    levels: ['doctoral'],
    voiceGender: 'male',
    localAudioUrl: '/assets/aistudio/07.Gelowige_Kerkverlater_11ac87b0.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/07.Gelowige_Kerkverlater_11ac87b0.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 07 · Gelowige Kerkverlater (Manlik · Literatuurlens)',
      en: 'Voice 07 · Withdrawing Believer (Male · Literature Lens)',
    },
    themeTag: {
      af: 'Privaat Geloofswandel vs. Gemeenskaplike Koinonia (Teoretiese Lens)',
      en: 'Privatized Faith Walk vs. Communal Koinonia (Theoretical Lens)',
    },
    settingAndTime: {
      af: 'Illustratiewe oefengeskets (teoretiese kerkverlaters-lens): ’n nadenkende gelowige in ’n koffiewinkel wat sy afstand van georganiseerde saal-byeenkomste verwoord',
      en: 'Illustrative training vignette (theoretical church-leavers lens): a reflective believer explaining why he steps back from church-hall gatherings',
    },
    activeInCongregation: {
      af: 'Groot gemeenskapsaal-byeenkomste, sosiale aktiwiteite en formele lidmaatskaplyste.',
      en: 'Large church-hall events, social calendars, and formal attendance expectations.',
    },
    missingGap: {
      af: 'Die gaping tussen geïndividualiseerde spiritualiteit en outentieke relasionele koinonia: waar die saal voel soos druk of oppervlakkigheid, trek gelowiges na ’n suiwer innerlike wandel terug.',
      en: 'Gap between individualized spirituality and authentic relational koinonia: where church gatherings feel performative, believers retreat into purely private faith.',
    },
    theoryPracticeBridge: {
      af: 'Streng as teoretiese/literatuur-lens: Trinitariese teologie en pneumatologie wys dat die Gees geloof sowel diep innerlik as relasioneel skep—maar dwingende kerkplig kan nooit egte koinonia vervang nie.',
      en: 'Strictly as a theoretical/literature lens: Trinitarian theology and pneumatology hold inward faith and relational koinonia together—yet guilt-driven attendance pressure never creates true community.',
    },
    contextSourceBadge: {
      af: 'Trinitariese Teologie · Nel & Kerkverlaters-Literatuurlens',
      en: 'Trinitarian Theology · Nel & Church-Leavers Literature Lens',
    },
    personaName: {
      af: 'Francois Olivier (Stem 07 · Teoretiese Lens)',
      en: 'Francois Olivier (Voice 07 · Theoretical Lens)',
    },
    personaRoleLabel: {
      af: 'Gelowige Kerkverlater (Manlik) · Opgeneemde Stem 07',
      en: 'Believing Church Leaver (Male) · Recorded Voice 07',
    },
    personaStatement: {
      af: '“Geloof vir my was nog altyd ’n diep persoonlike, innerlike wandel. Ek hoef nie in die middel van die gemeenskapsaal te wees om verbind te voel met die waarheid van ons oortuigings nie.”',
      en: '“Faith for me has always been a deep personal, inner walk. I do not need to be in the middle of the church hall to feel connected to the truth of our convictions.”',
    },
    personaSourceBadge: {
      af: 'Nel — Outentieke Koinonia vs. Programkerk & Kerkverlaters-Lens',
      en: 'Nel — Authentic Koinonia vs. Program Church & Leavers Lens',
    },
    responseOptions: [
      {
        id: 'kerkv7-opt1',
        label: {
          af: 'Respekteer persoonlike geloofserns & ondersoek koinonia sonder dwang',
          en: 'Honor personal faith depth & explore koinonia without pressure',
        },
        text: {
          af: '“Ek hoor hoe ernstig en kosbaar jou innerlike geloofswandel vir jou is—’n besige gemeenskapsaal kan inderdaad soms leeg of geforseerd voel. Ek wil jou nêrens indruk nie. Sou jy bereid wees om te deel watter soort egte gesprek of klein vriendskap wel vir jou sin sou maak buite formele programme?”',
          en: '“I hear how sincere and grounded your personal faith walk is—a noisy church hall can indeed feel hollow or forced. I have zero desire to pressure you back into a room. Would you be open to sharing what kind of honest companionship outside formal programs actually feels authentic to you?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Trinitariese Relasionaliteit & Toestemming',
          en: 'Trinitarian Relationality & Consent',
        },
      },
      {
        id: 'kerkv7-opt2',
        label: {
          af: 'Skriftuurlike vermaning oor kerkbywoning (dwingend)',
          en: 'Scriptural reprimand on attendance duty (coercive)',
        },
        text: {
          af: '“Nee, jy moet Hebreërs 10 onthou—’n Christen mag nie die samekomste versuim nie en jy behoort Sondag terug te kom.”',
          en: '“No, you must remember Hebrews 10—a Christian cannot skip gatherings and you should come back on Sunday.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Skrifgebruik',
          en: 'Language Warning — Coercive Proof-Texting',
        },
      },
      {
        id: 'kerkv7-opt3',
        label: {
          af: 'Vinnige geestelike etikettering (omseiling)',
          en: 'Quick spiritual labeling (bypassing)',
        },
        text: {
          af: '“As jy regtig bid, sal God se wil jou hart weer sag maak vir die gemeenskapsaal; solo-geloof hou net nie lank nie.”',
          en: '“If you just pray more, God’s will will soften your heart toward the church hall; solo faith simply cannot last.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Etikettering / Omseiling',
          en: 'Safeguard Check — Spiritual Bypassing',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Osmer — Vier Take & Trinitariese Hermeneutiek',
          en: 'Osmer — Four Tasks & Trinitarian Hermeneutics',
        },
        osmerDescriptive: {
          af: 'Jy het die opregtheid van Francois se geloof (Stem 07) onderskei van “ongeloof”—hy bely diep oortuiging, nie sinisme nie.',
          en: 'You distinguished Francois’s sincere conviction (Voice 07) from unbelief—he speaks of deep inward devotion, not cynicism.',
        },
        osmerInterpretive: {
          af: 'In lyn met die kerkverlaters-literatuurlens vra jy nie hoekom hy “verkeerd” is nie, maar wat in ons gemeentelike vorme (bv. programmatiese saal-kultuur) relasionele diepte verdring het.',
          en: 'In keeping with the church-leavers literature lens, you interrogate what in institutional gathering culture crowds out relational depth rather than blaming the individual.',
        },
        osmerNormative: {
          af: 'Verbind Trinitariese relasionaliteit en pneumatologie (gemeenskap in vryheid van die Gees) sonder om byeenkoms-bywoning as toets van saligheid te gebruik.',
          en: 'Connects Trinitarian relationality and pneumatology (communion in freedom of the Spirit) without turning hall attendance into a coercion test.',
        },
        osmerPragmatic: {
          af: 'Open ’n vrywillige, nie-programmatiese gesprek oor hoe geloof in alledaagse vriendskappe en klein tafels kan leef.',
          en: 'Opens a non-programmatic conversation about how faith lives in honest friendship and everyday tables.',
        },
        holismSummary: {
          af: 'Eer geestelike egtheid, intellektuele/kontekstuele eerlikheid en relasionele vryheid gelyk.',
          en: 'Honors spiritual authenticity, contextual honesty, and relational freedom together.',
        },
        safeguardAssessment: {
          af: 'Vry van dwingende bewystekste (“jy moet”) en vry van neerhalende etikettering.',
          en: 'Free of coercive proof-texting (“must/should”) and condescending labels.',
        },
        referralBoundaryNote: {
          af: 'Respekteer altyd ’n volwasse gelowige se gewete en vryheid; indien geloofs-onttrekking saamhang met vorige kerklike misbruik of trauma, bied toegang tot onafhanklike geestelike begeleiding of terapie.',
          en: 'Always respect an adult believer’s conscience; if withdrawal connects to prior spiritual abuse or trauma, offer access to independent counseling or trauma-informed care.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Vra as gemeente in ’n eerlike refleksie-sessie: as iemand Sondagoggend of die gemeenskapsaal stilweg verlaat, watter ongemaklike waarheid leer die kerkverlaters-literatuur ons oor hoe ons luister en gasvryheid beoefen?',
          en: 'DIY Workshop Takeaway: Ask honestly in your workshop: according to church-leaving literature, what might our Sunday or hall routines be overlooking about authentic relational belonging?',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Normatief & Kerkverlaters-Lens',
          en: 'Osmer — Normative & Church-Leavers Lens',
        },
        osmerDescriptive: {
          af: 'Luister weer na Stem 07: hy praat uit diep oortuiging. Om hom met vermaning of vinnige etikette tegemoet te gaan, bevestig waarom hy die saal vermy.',
          en: 'Re-listen to Voice 07: he speaks from earnest conviction. Meeting that with reprimands or labels confirms why he avoids the church hall.',
        },
        osmerInterpretive: {
          af: 'Dwingende Skrifgebruik ontduik die moeilike vraag oor hoe oppervlakkige gemeenskapsaktiwiteite mense geestelik vervreem.',
          en: 'Coercive proof-texting evades the hard question of how performative church routines alienate reflective believers.',
        },
        osmerNormative: {
          af: 'Die Gees wek vrywillige koinonia deur genade en egtheid—nooit deur skuld-opgelegde teenwoordigheid nie.',
          en: 'The Spirit nurtures voluntary koinonia through grace and authenticity—never guilt-driven attendance.',
        },
        osmerPragmatic: {
          af: 'Herformuleer na respekvolle nuuskierigheid oor wat egte gemeenskap vir hom beteken.',
          en: 'Reframe toward respectful curiosity about what authentic community means to him.',
        },
        holismSummary: {
          af: 'Hou persoonlike spiritualiteit en gemeenskaplike koinonia in respekvolle gesprek.',
          en: 'Hold personal spirituality and communal koinonia in respectful dialogue.',
        },
        safeguardAssessment: {
          af: 'Verwyder dwingende “jy moet/mag nie/behoort” en veralgemenings oor solo-geloof.',
          en: 'Remove coercive “must/should” and sweeping dismissals of personal faith.',
        },
        referralBoundaryNote: {
          af: 'Beoefen gewetensvryheid; dwing nooit mense terug na ’n ruimte waar hulle emosioneel of geestelik onveilig voel nie.',
          en: 'Honor freedom of conscience; never pressure anyone back into spaces where they feel emotionally or spiritually unsafe.',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf twee verskille neer tussen “by ’n saalgeleentheid wees” en “egte koinonia deur die week beleef”.',
          en: 'DIY Workshop Takeaway: Contrast two differences between “attending a hall event” and “experiencing genuine koinonia during the week.”',
        },
      },
    },
  },

  // ================= ROUENDE LIDMAAT POOL =================
  {
    id: 'rouende-voice-01',
    personaId: 'rouende',
    levels: ['entry', 'honours'],
    voiceGender: 'female',
    localAudioUrl: '/assets/aistudio/08_Rouende_Lidmaat_Widow_e6b54f47.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/08_Rouende_Lidmaat_Widow_e6b54f47.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 08 · Rouende Lidmaat (Weduwee)',
      en: 'Voice 08 · Grieving Member (Widow)',
    },
    themeTag: {
      af: 'Stille Klag vs. Geestelike Omseiling',
      en: 'Quiet Lament vs. Spiritual Bypassing',
    },
    settingAndTime: {
      af: 'Drie maande ná die afsterwe van haar man, in die sitkamer van haar huis',
      en: 'Three months after her husband’s death, in her living room',
    },
    activeInCongregation: {
      af: 'Die gemeente het haar in die eerste weke ondersteun; nou het die besoeke opgehou en sy het die vrouegroep gestaak.',
      en: 'The congregation supported her in the first weeks; now the visits have stopped and she has given up the women’s group.',
    },
    missingGap: {
      af: 'Niemand gee haar ruimte om te kla nie — almal prys haar sterkte en haas hulle om haar te troos met clichés.',
      en: 'No one gives her room to lament — everyone praises her strength and rushes to comfort her with clichés.',
    },
    theoryPracticeBridge: {
      af: 'Louw (cura vitae) en Gibson & Louw (2018) se “comforting presence” en teopaschitiese deernis (oiktirmos) leer dat pastorale sorg mede-lyding is, nie vinnige verklarings nie.',
      en: 'Louw (cura vitae) and Gibson & Louw (2018) on “comforting presence” and theopaschitic compassion (oiktirmos) teach that pastoral care is suffering-with, not explanation.',
    },
    contextSourceBadge: {
      af: 'Gibson & Louw (2018) — Comforting Presence & Louw — Cura Vitae',
      en: 'Gibson & Louw (2018) — Comforting Presence & Louw — Cura Vitae',
    },
    personaName: {
      af: 'Mev. Elsa van Wyk (Stem 08)',
      en: 'Mrs Elsa van Wyk (Voice 08)',
    },
    personaRoleLabel: {
      af: 'Rouende Lidmaat · Weduwee',
      en: 'Grieving Member · Widow',
    },
    personaStatement: {
      af: '“Almal sê ek is so sterk. Ek is nie sterk nie. Ek is net moeg. En as een mens vir my sê dat dit God se wil was, weet ek nie of ek dit kan verdra nie.”',
      en: '“Everyone says I’m so strong. I’m not strong. I’m just tired. And if one more person tells me it was God’s will, I don’t know if I can bear it.”',
    },
    personaSourceBadge: {
      af: 'Gibson & Louw (2018) — Gemarginaliseerde Rou & Comforting Presence',
      en: 'Gibson & Louw (2018) — Marginalised Grief & Comforting Presence',
    },
    responseOptions: [
      {
        id: 'roudv1-opt1',
        label: {
          af: 'Mede-lydende teenwoordigheid en ruimte vir herinnering',
          en: 'Compassionate presence and space for remembrance',
        },
        text: {
          af: '“Ek hoor dat jy moeg is. Jy hoef nie sterk te wees vir my nie. Vertel my van hom — wat mis jy die meeste?”',
          en: '“I hear that you are tired. You don’t have to be strong for me. Tell me about him — what do you miss most?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Gibson & Louw (2018) — Comforting Presence & Oiktirmos',
          en: 'Gibson & Louw (2018) — Comforting Presence & Oiktirmos',
        },
      },
      {
        id: 'roudv1-opt2',
        label: {
          af: 'Vrome gerusstelling oor sterkte (omseiling)',
          en: 'Pious reassurance about strength (bypassing)',
        },
        text: {
          af: '“Die Here gee nooit vir ons meer as wat ons kan dra nie — Hy weet jy is sterk genoeg.”',
          en: '“The Lord never gives us more than we can bear — He knows you are strong enough.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Geestelike Omseiling van Rou',
          en: 'Safeguard Check — Spiritual Bypassing of Grief',
        },
      },
      {
        id: 'roudv1-opt3',
        label: {
          af: 'Druk terug na die vrouegroep (dwingende kortpad)',
          en: 'Push back to the women’s group (coercive shortcut)',
        },
        text: {
          af: '“Het jy al oorweeg om weer by die vrouegroep aan te sluit? Dit sal jou baie help.”',
          en: '“Have you considered rejoining the women’s group? It would really help you.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Vroegtydige Program-oplossing',
          en: 'Language Warning — Premature Program Fix',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Gibson & Louw (2018) — Comforting Presence & Louw — Cura Vitae',
          en: 'Gibson & Louw (2018) — Comforting Presence & Louw — Cura Vitae',
        },
        osmerDescriptive: {
          af: 'Jy het die uitputting agter die etiket “sterk” raakgehoor en die tweede golf van stilte ná die eerste weke van ondersteuning erken.',
          en: 'You heard the exhaustion beneath the label “strong” and recognised the quiet drop-off after the initial weeks of support.',
        },
        osmerInterpretive: {
          af: 'Gemeentes prys dikwels dapperheid omdat onopgeloste rou ons ongemaklik maak; deur toestemming te gee om moeg te wees, deurbreuk jy gemarginaliseerde rou.',
          en: 'Congregations often praise resilience because unresolved grief makes us uncomfortable; granting permission to be tired interrupts marginalised grief.',
        },
        osmerNormative: {
          af: 'Dit beliggaam Gibson & Louw (2018) se “comforting presence”, Louw se cura vitae en teopaschitiese deernis (oiktirmos): die God wat saam-ly eerder as om pyn weg te verduidelik, en ’n teologie van klag wat ruimte hou vir eerlike verdriet.',
          en: 'This embodies Gibson & Louw (2018)’s “comforting presence,” Louw’s cura vitae, and theopaschitic compassion (oiktirmos): the God who suffers-with rather than explains away, within a theology of lament.',
        },
        osmerPragmatic: {
          af: 'Jou oop uitnodiging (“wat mis jy die meeste?”) gee haar agentskap oor haar eie tempo en herinnering sonder enige program-druk.',
          en: 'Your open invitation (“what do you miss most?”) restores agency over her own pace and remembrance without programmatic pressure.',
        },
        holismSummary: {
          af: 'Emosioneel, relasioneel en geestelik geïntegreer: die liggaamlike uitputting (“moeg”), die relasionele verlies en die ruimte vir stille klag voor God word saam gedra.',
          en: 'Emotionally, relationally, and spiritually integrated: bodily exhaustion (“tired”), relational loss, and room for quiet lament before God are held together.',
        },
        safeguardAssessment: {
          af: 'Geen dwang of geestelike omseiling nie; jy het die verwysing na “God se wil” vermy en empatiese mede-teenwoordigheid aangebied.',
          en: 'No coercion or spiritual bypassing detected; you refused to deploy “God’s will” and offered empathic co-presence.',
        },
        referralBoundaryNote: {
          af: 'Onthou: ongeveer 10–15% van rouende mense ontwikkel verlengde of gekompliseerde rou (Bonanno) wat professionele psigoterapeutiese ondersteuning benodig. As funksionering oor maande agteruitgaan of selfskade-gedagtes verskyn, verwys warm en toestemming-gedrewe na ’n sielkundige, maatskaplike werker of krisishulp: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Remember: roughly 10–15% of bereaved people experience prolonged or complicated grief (Bonanno) requiring professional clinical support. If functioning worsens over months or self-harm thoughts surface, arrange a warm, consent-based referral to a clinician or crisis line: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf ’n gemeentelike “maand-drie”-opvolgroetine neer waar een vertroude maat bloot kom sit, luister en vra: “Hoe dra vandag?” — sonder om ’n antwoord te probeer gee.',
          en: 'DIY Workshop Takeaway: Draft a simple “month-three” congregational rhythm where one trusted companion visits simply to sit, listen, and ask “How is today feeling?” — without trying to fix or explain.',
        },
      },
      spiritual_bypassing: {
        sourceBadge: {
          af: 'Waarborgtoets — Oiktirmos vs. Geestelike Omseiling',
          en: 'Safeguard Check — Oiktirmos vs. Spiritual Bypassing',
        },
        osmerDescriptive: {
          af: 'Sy het pas uitdruklik gevra om nié weer te hoor hoe sterk sy is of dat dit God se wil was nie, en die antwoord herhaal presies daardie raamwerk.',
          en: 'She explicitly asked not to be told she is strong or given “God’s will,” yet the response repeats that exact framing.',
        },
        osmerInterpretive: {
          af: 'Die frase “God gee nooit meer as wat ons kan dra nie” werk sielkundig om die luisteraar se eie ongemak met rou te stil, terwyl dit die weduwee se eerlike moegheid onderdruk en haar nog dieper in isolasie druk.',
          en: 'Saying “God never gives us more than we can bear” shields the listener from discomfort with grief while silencing the widow’s honest exhaustion and deepening her isolation.',
        },
        osmerNormative: {
          af: 'Dit is nie bloot ’n onhandige cliché nie — dit is teologies verkeerd. In die lig van Gibson & Louw (2018) en Louw se cura vitae weerspreek dit die God van teopaschitiese deernis (oiktirmos), die God wat aan die kruis in menslike broosheid mede-ly. Dit maak van God die outeur of maatstaf van haar las eerder as die Een wat langs haar huil in klag.',
          en: 'This is not merely a clumsy cliché — it is theologically wrong. In light of Gibson & Louw (2018) and Louw’s cura vitae, it contradicts the God of theopaschitic compassion (oiktirmos), who suffers-with human vulnerability at the cross. It casts God as the dispenser or calibrator of her burden rather than the One who weeps alongside her lament.',
        },
        osmerPragmatic: {
          af: 'Vervang vrome spreuke met stille teenwoordigheid: erken haar uitputting, bevestig dat sy nie sterk hoef te wees nie, en vra oop na haar herinneringe aan haar man.',
          en: 'Replace pious formulas with quiet presence: acknowledge her exhaustion, affirm she does not have to be strong, and gently ask about her memories of her husband.',
        },
        holismSummary: {
          af: 'Die geestelike laag word hier gebruik om die emosionele en fisiese werklikheid van rou toe te pleister — waardeur holistiese heelwording geblokkeer word.',
          en: 'The spiritual layer is used here to plaster over the emotional and physical reality of grief, blocking holistic care.',
        },
        safeguardAssessment: {
          af: 'Geestelike omseiling opgespoor: pyn word met ’n vereenvoudigde teologiese reël toegesmeer wat ruimte vir klag sluit.',
          en: 'Spiritual bypassing flagged: pain is smoothed over with a simplified theological rule that forecloses lament.',
        },
        referralBoundaryNote: {
          af: 'Let op tekens van verlengde rou (10–15% van rouendes, Bonanno) waar professionele sorg aangewese is. Krisis- en ondersteuningslyne in Suid-Afrika: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Watch for signs of prolonged grief (10–15% of bereaved people, Bonanno) that warrant professional care. South African support and crisis lines: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Lys drie bekende “troos-sêgoed” wat God as verklaarder of toetsmeester voorstel, en herskryf elkeen as ’n eerlike sin van mede-lydende teenwoordigheid.',
          en: 'DIY Workshop Takeaway: List three familiar “comfort sayings” that portray God as explainer or tester, and rewrite each as an honest sentence of compassionate presence.',
        },
      },
      coercive_shortcut: {
        sourceBadge: {
          af: 'Waarborgtoets — Vroegtydige Program-oplossing vs. Mede-lyding',
          en: 'Safeguard Check — Premature Program Fix vs. Suffering-With',
        },
        osmerDescriptive: {
          af: 'Sy het die vrouegroep gestaak omdat haar pyn nie gehoor word nie, en die reaksie stuur haar dadelik terug na dieselfde struktuur.',
          en: 'She stepped away from the women’s group because her pain was unheard, yet the response immediately steers her back into that same structure.',
        },
        osmerInterpretive: {
          af: 'Om aktiwiteit voor empatie te stel, kommunikeer stilswyend dat haar verdriet ’n probleem is wat opgelos moet word deur weer “in te pas” by die gemeente se program.',
          en: 'Placing activity before empathy implicitly communicates that her grief is a problem to be solved by re-entering the congregation’s routine.',
        },
        osmerNormative: {
          af: 'Ook dit is teologies gebrekkig, nie net takties onvanpas nie. Volgens Gibson & Louw (2018) en Louw se cura vitae ontmoet die God van oiktirmos ons midde-in gemarginaliseerde broosheid — nie eers nadat ons weer funksionele groeplede is nie. ’n Vinnige program-verwysing vervang die kruis-gerigte mede-lyding van die kerk met institusionele doeltreffendheid.',
          en: 'This too is theologically deficient, not just tactically mistimed. According to Gibson & Louw (2018) and Louw’s cura vitae, the God of oiktirmos meets us inside marginalised vulnerability — not only once we resume functioning as group members. A quick program nudge substitutes institutional efficiency for cruciform suffering-with.',
        },
        osmerPragmatic: {
          af: 'Bly eers in haar sitkamer: vra wat die vrouegroep vir haar moeilik gemaak het en gee toestemming dat sy in haar eie tyd terugkeer — of glad nie, as die groep nie veilig voel nie.',
          en: 'Stay in her living room first: ask what made the women’s group difficult and affirm that she may return in her own time — or not at all if it feels unsafe.',
        },
        holismSummary: {
          af: 'Gemeentelike deelname word voor emosionele veiligheid en stille klag geplaas; egte koinonia moet by die mens se werklike leefwêreld begin.',
          en: 'Congregational participation is placed ahead of emotional safety and quiet lament; authentic koinonia begins in the person’s lived reality.',
        },
        safeguardAssessment: {
          af: 'Subtiele dwang / vroegtydige regmaak opgespoor: ongevraagde aansporing na ’n groep voordat haar pyn eers gedra en gehoor is.',
          en: 'Subtle coercion / premature fixing flagged: nudging her toward a group before her pain has been heard and held.',
        },
        referralBoundaryNote: {
          af: 'Waak teen die verwagting dat ’n kleingroep verlengde rou (10–15% van rouendes, Bonanno) kan hanteer. Verwys eties na kliniese ondersteuning wanneer nodig: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Do not expect a small group to carry prolonged grief (10–15% of bereaved people, Bonanno). Refer ethically to professional care when needed: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen om ’n hele eerste besoek aan ’n rouende lidmaat sonder een enkele uitnodiging na ’n kerkprogram af te handel.',
          en: 'DIY Workshop Takeaway: Practise completing an entire first visit with a grieving member without issuing a single invitation to a church program.',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Vier Take & Gibson & Louw (2018) — Rou & Klag',
          en: 'Osmer — Four Tasks & Gibson & Louw (2018) — Grief & Lament',
        },
        osmerDescriptive: {
          af: 'Toets jou eie antwoord: het jy eers gehoor dat sy moeg is van “sterk wees” en bang is vir nog ’n “God se wil”-opmerking?',
          en: 'Test your own response: did you first hear that she is tired of “being strong” and braced against another “God’s will” remark?',
        },
        osmerInterpretive: {
          af: 'Vra hoe die stilte ná die eerste weke en die ongemak met rou in die gemeente haar alleen laat voel — sonder om skuld op haar te pak.',
          en: 'Ask how the drop-off after the first weeks and congregational discomfort with grief leave her feeling alone — without blaming her.',
        },
        osmerNormative: {
          af: 'Weeg jou woorde aan Gibson & Louw (2018) se “comforting presence”, Louw se cura vitae en oiktirmos: enige reaksie wat pyn weg-verduidelik of met vrome reëls bedek, weerspreek teologies die God wat saam-ly in die klag.',
          en: 'Weigh your words against Gibson & Louw (2018)’s “comforting presence,” Louw’s cura vitae, and oiktirmos: any response that explains away pain or masks it with pious rules theologically contradicts the God who suffers-with inside lament.',
        },
        osmerPragmatic: {
          af: 'Beweeg na een klein, toestemming-gedrewe uitnodiging — gee haar ruimte om oor haar man te praat of bloot stil te sit.',
          en: 'Move toward one small, consent-driven invitation — offering space to speak about her husband or simply sit in silence.',
        },
        holismSummary: {
          af: 'Kontroleer of haar liggaamlike moegheid, emosionele seer, relasionele eensaamheid en geestelike klag saam erken is.',
          en: 'Check whether her physical tiredness, emotional hurt, relational loneliness, and spiritual lament were acknowledged together.',
        },
        safeguardAssessment: {
          af: 'Verwyder enige “jy moet”, “wees sterk”, “God se wil” of druk om gou terug te keer na aktiwiteite.',
          en: 'Remove any “you must,” “be strong,” “God’s will,” or pressure to return quickly to activities.',
        },
        referralBoundaryNote: {
          af: 'Onthou Bonanno se bevinding dat 10–15% van rouende mense verlengde rou beleef wat professionele hulp benodig. Nood- en verwysingslyne: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Remember Bonanno’s finding that 10–15% of bereaved people experience prolonged grief needing professional care. Support and crisis lines: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Herlees jou eie sin en streep elke woord dood wat iets probeer oplos; hou net die woorde wat bly sit en luister.',
          en: 'DIY Workshop Takeaway: Reread your own sentence and cross out every word trying to solve; keep only the words that stay and listen.',
        },
      },
    },
  },
  {
    id: 'rouende-voice-02',
    personaId: 'rouende',
    levels: ['entry', 'honours', 'doctoral'],
    voiceGender: 'male',
    localAudioUrl: '/assets/aistudio/09_Rouende_Lidmaat_Father_edf9f817.mp3',
    localAudioByLang: {
      af: '/assets/aistudio/09_Rouende_Lidmaat_Father_edf9f817.mp3',
    },
    audioBadgeLabel: {
      af: 'Stem 09 · Rouende Lidmaat (Vader)',
      en: 'Voice 09 · Grieving Member (Father)',
    },
    themeTag: {
      af: 'Verontwaardiging en Klag vs. Clichés',
      en: 'Anger and Lament vs. Clichés',
    },
    settingAndTime: {
      af: 'Ses maande ná sy seun se dood in ’n motorongeluk; op die stoep',
      en: 'Six months after his son’s death in a car accident; on the porch',
    },
    activeInCongregation: {
      af: 'Hy het nie meer die kerk bygewoon sedert die begrafnis nie.',
      en: 'He has not attended church since the funeral.',
    },
    missingGap: {
      af: 'Hy het geen ruimte om sy kwaad en klagte uit te spreek nie; mense antwoord met “God het hom nodig gehad”.',
      en: 'He has no space to voice his anger and lament; people answer with “God needed him”.',
    },
    theoryPracticeBridge: {
      af: 'Gibson & Louw (2018) en die teologie van klag wys dat die kerk eerlike woede moet kan akkommodeer eerder as om vinnige teologiese verklarings aan te bied.',
      en: 'Gibson & Louw (2018) and the theology of lament show the church must offer room for honest anger rather than quick theological explanations.',
    },
    contextSourceBadge: {
      af: 'Gibson & Louw (2018) — Teologie van Klag & Rou',
      en: 'Gibson & Louw (2018) — Theology of Lament & Grief',
    },
    personaName: {
      af: 'Mnr. Pieter du Toit (Stem 09)',
      en: 'Mr Pieter du Toit (Voice 09)',
    },
    personaRoleLabel: {
      af: 'Rouende Lidmaat · Vader',
      en: 'Grieving Member · Father',
    },
    personaStatement: {
      af: '“Waar was God toe my seun op daardie pad was? Moenie vir my sê Hy het hom nodig gehad nie. Hy was sewentien.”',
      en: '“Where was God when my son was on that road? Don’t tell me God needed him. He was seventeen.”',
    },
    personaSourceBadge: {
      af: 'Gibson & Louw (2018) — Teologie van Klag',
      en: 'Gibson & Louw (2018) — Theology of Lament',
    },
    responseOptions: [
      {
        id: 'roudv2-opt1',
        label: {
          af: 'Bevestig eerlike woede en hou ruimte vir sy seun se verhaal',
          en: 'Honour honest anger and hold space for his son’s story',
        },
        text: {
          af: '“Jy het rede om kwaad te wees. Ek gaan nie vir jou ’n antwoord gee nie. Vertel my van hom — wat was hy soos?”',
          en: '“You have reason to be angry. I am not going to give you an answer. Tell me about him — what was he like?”',
        },
        stance: 'mutual_care',
        sourceBadge: {
          af: 'Gibson & Louw (2018) — Teologie van Klag & Oiktirmos',
          en: 'Gibson & Louw (2018) — Theology of Lament & Oiktirmos',
        },
      },
      {
        id: 'roudv2-opt2',
        label: {
          af: 'Verdedig God met ’n verklaring (omseiling)',
          en: 'Defend God with an explanation (bypassing)',
        },
        text: {
          af: '“Die Here het hom nodig gehad by Hom — Hy weet wat Hy doen, en op die dag sal jy dit verstaan.”',
          en: '“The Lord needed him with Him — He knows what He is doing, and one day you will understand.”',
        },
        stance: 'spiritual_bypassing',
        sourceBadge: {
          af: 'Waarborgtoets — Teodisee-cliché / Omseiling',
          en: 'Safeguard Check — Theodicy Cliché / Bypassing',
        },
      },
      {
        id: 'roudv2-opt3',
        label: {
          af: 'Dwingende opdrag om kerk toe te kom (dwingend)',
          en: 'Directive command to return to church (coercive)',
        },
        text: {
          af: '“Jy moet Sondag terugkom kerk toe; jy gaan nie heelword as jy wegbly nie.”',
          en: '“You must come back to church on Sunday; you won’t heal if you stay away.”',
        },
        stance: 'coercive_shortcut',
        sourceBadge: {
          af: 'Taalwaarskuwing — Dwingende Kerkbywoning',
          en: 'Language Warning — Coercive Church Attendance',
        },
      },
    ],
    supervisorByStance: {
      mutual_care: {
        sourceBadge: {
          af: 'Gibson & Louw (2018) — Teologie van Klag & Louw — Cura Vitae',
          en: 'Gibson & Louw (2018) — Theology of Lament & Louw — Cura Vitae',
        },
        osmerDescriptive: {
          af: 'Jy het die intensiteit van sy protes (“Hy was sewentien”) sonder defensiewe verskoning aangehoor en erken dat hy al ses maande buite kerkverband staan.',
          en: 'You received the raw weight of his protest (“He was seventeen”) without defensiveness and honoured his six months outside church walls.',
        },
        osmerInterpretive: {
          af: 'Sy woede is nie ’n afval van geloof nie, maar ’n onverwerkte klag teen ’n ondraaglike verlies; deur nie ’n antwoord te gee nie, voorkom jy dat sy seun tot ’n teologiese raaisel gereduseer word.',
          en: 'His anger is not abandonment of faith, but raw lament against unbearable loss; refusing to offer an answer keeps his son from being reduced to a theological puzzle.',
        },
        osmerNormative: {
          af: 'Jy beoefen ’n volwasse teologie van klag (Gibson & Louw 2018), Louw se cura vitae en teopaschitiese deernis (oiktirmos): die God van die Psalms en die kruis verduur eerlike aanklag en staan langs die vader in “comforting presence”.',
          en: 'You practise a mature theology of lament (Gibson & Louw 2018), Louw’s cura vitae, and theopaschitic compassion (oiktirmos): the God of the Psalms and the cross absorbs honest protest and stands with the father in “comforting presence.”',
        },
        osmerPragmatic: {
          af: 'Deur te vra “wat was hy soos?” skuif die gesprek terug na die seun se lewe en menslikheid — ’n veilige anker op sy eie stoep.',
          en: 'Asking “what was he like?” restores focus to his son’s life and humanity — a safe anchor right on his porch.',
        },
        holismSummary: {
          af: 'Woede, trauma-verlies, onbetrede heilige ruimte (“waar was God?”) en die menslike bande met sy seun word sonder verdeling gedra.',
          en: 'Anger, traumatic loss, wounded faith (“where was God?”), and living memory of his son are held together without splitting them.',
        },
        safeguardAssessment: {
          af: 'Geen dwang, geen teodisee-omseiling en geen skuldinduksie oor kerkbywoning nie.',
          en: 'No coercion, no theodicy bypassing, and no guilt regarding church attendance.',
        },
        referralBoundaryNote: {
          af: 'Skielike, traumatiese dood van ’n kind verhoog die risiko vir verlengde of traumatiese rou (ongeveer 10–15% van alle rouendes volgens Bonanno, hoër ná skielike verlies). Wees oplettend vir chroniese isolasie, wanhoop of selfskade en bied etiese, toestemming-gedrewe verwysing na ’n spesialis aan: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'The sudden, traumatic death of a child raises risk for prolonged or traumatic grief (roughly 10–15% of bereaved people overall per Bonanno, higher after sudden loss). Stay alert to chronic isolation, despair, or self-harm and offer a warm, consent-based specialist referral: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Lees ’n klaagpsalm (bv. Psalm 13 of 88) hardop as ’n oefening in die werkswinkel en bespreek watter sinne ons gemeentes selde toelaat om na ’n skielike verlies uitgespreek te word.',
          en: 'DIY Workshop Takeaway: Read a lament psalm (e.g., Psalm 13 or 88) aloud during your workshop and discuss which lines your congregation rarely permits after a sudden loss.',
        },
      },
      spiritual_bypassing: {
        sourceBadge: {
          af: 'Waarborgtoets — God-beeld & Geestelike Omseiling',
          en: 'Safeguard Check — God-Image & Spiritual Bypassing',
        },
        osmerDescriptive: {
          af: 'Hy het uitdruklik gesmeek “Moenie vir my sê Hy het hom nodig gehad nie”, en die antwoord sê letterlik daardie einste frase.',
          en: 'He pleaded “Don’t tell me God needed him,” yet the response delivers that exact sentence.',
        },
        osmerInterpretive: {
          af: 'Hier word die versorger se behoefte om God te verdedig bo die vader se gebroke werklikheid geplaas — ’n klassieke skeur in pastorale luister wat vervreemding van die kerk versnel.',
          en: 'The caregiver’s urge to defend God overrides the father’s shattered reality — a classic rupture in pastoral listening that accelerates estrangement from the church.',
        },
        osmerNormative: {
          af: 'Dit is nie bloot ’n onsensitiewe cliché nie — dit is teologies verkeerd. In terme van Gibson & Louw (2018) en Louw se cura vitae skep “God het hom nodig gehad” ’n wrede God-beeld wat regstreeks indruis teen die God van teopaschitiese deernis (oiktirmos). Die God wat aan die kruis self ’n Seun verloor het, steel nie ’n sewentienjarige kind om ’n hemelse behoefte te vul nie — Hy treur en protesteer saam in klag.',
          en: 'This is not merely an insensitive cliché — it is theologically wrong. Under Gibson & Louw (2018) and Louw’s cura vitae, “God needed him” constructs a cruel God-image that directly contradicts the God of theopaschitic compassion (oiktirmos). The God who lost a Son on the cross does not take a seventeen-year-old to satisfy a divine need — God grieves and protests alongside lament.',
        },
        osmerPragmatic: {
          af: 'Sê eerlik: “Ek weet nie hoekom nie, en ek verwerp enige antwoord wat maak asof God jou seun weggeneem het om ’n behoefte te vul. Vertel my van hom.”',
          en: 'Speak honestly: “I do not know why, and I reject any answer suggesting God took your son to fill a need. Tell me about him.”',
        },
        holismSummary: {
          af: 'Die antwoord beskadig sowel sy emosionele rouproses as sy vertroue in ’n barmhartige God-beeld en sy verhouding met die geloofsgemeenskap.',
          en: 'The response damages his emotional grieving process, his trust in a compassionate God-image, and his bond with the faith community.',
        },
        safeguardAssessment: {
          af: 'Ernstige geestelike omseiling opgespoor: pyn word stilgemaak met ’n teodisee-cliché wat die vader se grens (“moenie vir my sê nie”) oortree.',
          en: 'Serious spiritual bypassing flagged: pain is silenced with a theodicy cliché that directly violates the father’s stated boundary.',
        },
        referralBoundaryNote: {
          af: 'Hou rekening met verlengde en traumatiese rou (10–15% van rouendes, Bonanno). By intense wanhoop of selfskade-risiko, verwys warm na professionele hulp: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Account for prolonged and traumatic grief (10–15% of bereaved people, Bonanno). If intense despair or self-harm risk arises, arrange a warm professional referral: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Oefen om sonder verdediging ’n teologiese vraag (“Waar was God?”) terug te hou sonder om dit dadelik toe te maak.',
          en: 'DIY Workshop Takeaway: Practise holding a raw theological question (“Where was God?”) without defending God or rushing to close it.',
        },
      },
      coercive_shortcut: {
        sourceBadge: {
          af: 'Waarborgtoets — Dwingende Kerkbywoning & Skuldinduksie',
          en: 'Safeguard Check — Coercive Attendance & Guilt Induction',
        },
        osmerDescriptive: {
          af: 'Op ’n rou vraag oor God se afwesigheid tydens sy seun se dood antwoord die versorger met ’n direkte bevel (“jy moet Sondag terugkom”) en ’n dreigende voorwaarde (“jy gaan nie heelword”).',
          en: 'In response to a raw cry about God’s absence at his son’s death, the caregiver issues a command (“you must come back Sunday”) and a threatening condition (“you won’t heal”).',
        },
        osmerInterpretive: {
          af: 'Die bevel verskuif die las van genesing na gehoorsaamheid en verander die gemeente in ’n voorwaardelike skuld-ruimte, waardeur ’n rouende vader verder weggedryf word.',
          en: 'The command turns healing into a test of compliance and casts the congregation as a conditional guilt-space, pushing a grieving father further away.',
        },
        osmerNormative: {
          af: 'Hierdie reaksie is nie net onempaties nie — dit is teologies onverdedigbaar. Volgens Gibson & Louw (2018) en Louw se cura vitae kan heelwording nooit afgepers word nie, en weerspreek dwingende taal die God van oiktirmos wat self na die verlore mens op die stoep kom staan. Kerkwees buite die kerkmure bestaan juis waar iemand in klag gedra word.',
          en: 'This response is not merely unempathic — it is theologically indefensible. Following Gibson & Louw (2018) and Louw’s cura vitae, healing can never be coerced, and controlling language contradicts the God of oiktirmos who comes to meet the hurting person right on the porch. Church exists wherever someone is held inside lament.',
        },
        osmerPragmatic: {
          af: 'Trek die bevel terug, bied verskoning aan vir enige druk, en vra of dit vir hom aanvaarbaar is dat jy bloot oor ’n week weer vir ’n koppie koffie kom sit.',
          en: 'Retract the command, apologise for the pressure, and ask whether he is comfortable if you simply come sit for coffee again next week.',
        },
        holismSummary: {
          af: 'Outonomie, emosionele eerlikheid en teologiese integriteit word al drie ondermyn deur ’n gebod om in die kerkbank te sit.',
          en: 'Autonomy, emotional honesty, and theological integrity are all undermined by a command to occupy a pew.',
        },
        safeguardAssessment: {
          af: 'Dwangtaal opgespoor (“jy moet”, voorwaardelike waarskuwing oor heelwording). Herformuleer onmiddellik na toestemming-gedrewe mede-teenwoordigheid.',
          en: 'Coercive language flagged (“you must,” conditional warning about healing). Reframe immediately toward consent-driven co-presence.',
        },
        referralBoundaryNote: {
          af: 'Onthou Bonanno se 10–15% riglyn oor verlengde rou — ’n Sondagdiens is nie ’n plaasvervanger vir kliniese trauma-ondersteuning nie. Beskikbare Suid-Afrikaanse lyne: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Remember Bonanno’s 10–15% prolonged-grief benchmark — a Sunday service is not a substitute for clinical trauma care. South African support lines: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Skryf die verskil neer tussen “die kerk verlaat uit onverskilligheid” en “weg bly omdat jy nie nog ’n cliché op ’n Sondag kan dra nie”.',
          en: 'DIY Workshop Takeaway: Contrast “leaving church out of indifference” with “staying away because you cannot bear another cliché on Sunday.”',
        },
      },
      flawed_or_custom: {
        sourceBadge: {
          af: 'Osmer — Vier Take & Gibson & Louw (2018) — Teologie van Klag',
          en: 'Osmer — Four Tasks & Gibson & Louw (2018) — Theology of Lament',
        },
        osmerDescriptive: {
          af: 'Toets jou eie woorde: het jy toegelaat dat sy woede oor sy sewentienjarige seun onverkort staan, sonder om God of die kerk te verdedig?',
          en: 'Test your own words: did you allow his anger over his seventeen-year-old son to stand unedited, without defending God or the church?',
        },
        osmerInterpretive: {
          af: 'Vra hoe clichés (“God het hom nodig gehad”) die breuk tussen sy seer en die geloofsgemeenskap verdiep het.',
          en: 'Ask how clichés (“God needed him”) deepened the rupture between his hurt and the faith community.',
        },
        osmerNormative: {
          af: 'Meet jou reaksie aan Gibson & Louw (2018), Louw se cura vitae en teopaschitiese deernis (oiktirmos): enige poging om verlies weg te verduidelik of terugkeer af te dwing, weerspreek die kruis-gerigte God wat saam-ly in die klag.',
          en: 'Measure your response against Gibson & Louw (2018), Louw’s cura vitae, and theopaschitic compassion (oiktirmos): any attempt to explain away loss or force attendance contradicts the cruciform God who suffers-with inside lament.',
        },
        osmerPragmatic: {
          af: 'Anker jou volgende sin in ’n oop, eerlike uitnodiging om van sy seun te vertel — sonder om ’n oplossing of kerkprogram voor te stel.',
          en: 'Anchor your next sentence in an open, honest invitation to tell you about his son — without proposing a fix or church program.',
        },
        holismSummary: {
          af: 'Hou rekening met skok, woede, skuld- of verliesvrae, gesinsimpak en geestelike vervreemding saam.',
          en: 'Hold shock, anger, grief questions, family impact, and spiritual estrangement together.',
        },
        safeguardAssessment: {
          af: 'Verwyder enige “jy moet”, “God het hom nodig gehad”, “eendag sal jy verstaan” of druk oor kerkbywoning.',
          en: 'Remove any “you must,” “God needed him,” “one day you will understand,” or pressure to attend church.',
        },
        referralBoundaryNote: {
          af: 'Verlengde of traumatiese rou raak ongeveer 10–15% van rouendes (Bonanno) — moenie kliniese sorg met gemeentelike troos probeer vervang nie. Verwysingslyne: SADAG (0800 567 567) en Lifeline (0861 322 322).',
          en: 'Prolonged or traumatic grief affects roughly 10–15% of bereaved people (Bonanno) — do not substitute congregational comfort for clinical care. Referral lines: SADAG (0800 567 567) and Lifeline (0861 322 322).',
        },
        diyWorkshopTakeaway: {
          af: 'DIY Werkswinkel-aksie: Bespreek in pare watter woorde julle sou vermy op die stoep van ’n ouer wat ’n kind verloor het, en watter een sin van mede-lydende teenwoordigheid kan oorbly.',
          en: 'DIY Workshop Takeaway: In pairs, identify which words you would drop on the porch of a bereaved parent, and which single sentence of compassionate presence can remain.',
        },
      },
    },
  },
];

export function pickFreshScenario(params: {
  personaId: Exclude<PersonaId, 'custom'>;
  recentPoolIds: string[];
  language: SessionLanguage;
  origin?: OriginBadgeType;
  tier?: AcademicTierId;
}): { scenario: ActiveScenarioSnapshot; pickedId: string } {
  const personaCandidates = ROLEPLAY_SCENARIO_POOL.filter(
    (entry) => entry.personaId === params.personaId
  );
  const tierMatched = params.tier
    ? personaCandidates.filter((entry) => entry.levels.includes(params.tier!))
    : [];
  const candidates = tierMatched.length > 0 ? tierMatched : personaCandidates;

  const origin: OriginBadgeType = params.origin ?? 'randomized';

  let chosen: RoleplayScenarioPoolEntry;
  const lang = params.language;

  if (origin === 'preset') {
    const langRecorded = candidates.find((entry) =>
      Boolean(resolveScenarioAudioUrl(entry, lang))
    );
    const anyRecorded = candidates.find((entry) =>
      Boolean(entry.localAudioByLang || entry.localAudioUrl)
    );
    chosen = langRecorded ?? anyRecorded ?? candidates[0];
  } else {
    const unseen = candidates.filter((entry) => !params.recentPoolIds.includes(entry.id));
    const pool = unseen.length > 0 ? unseen : candidates;
    chosen = pool[Math.floor(Math.random() * pool.length)] ?? candidates[0];
  }

  return {
    pickedId: chosen.id,
    scenario: {
      id: chosen.id,
      personaId: chosen.personaId,
      voiceGender: resolveScenarioVoiceGender(chosen, lang),
      localAudioUrl: resolveScenarioAudioUrl(chosen, lang),
      audioBadgeLabel: chosen.audioBadgeLabel ? chosen.audioBadgeLabel[lang] : undefined,
      origin,
      settingAndTime: chosen.settingAndTime[lang],
      activeInCongregation: chosen.activeInCongregation[lang],
      missingGap: chosen.missingGap[lang],
      theoryPracticeBridge: chosen.theoryPracticeBridge[lang],
      contextSourceBadge: chosen.contextSourceBadge[lang],
      personaName: chosen.personaName[lang],
      personaRoleLabel: chosen.personaRoleLabel[lang],
      personaStatement: chosen.personaStatement[lang],
      personaSourceBadge: chosen.personaSourceBadge[lang],
      responseOptions: chosen.responseOptions.map((opt) => ({
        id: opt.id,
        label: opt.label[lang],
        text: opt.text[lang],
        stance: opt.stance,
        sourceBadge: opt.sourceBadge[lang],
        origin,
      })),
    },
  };
}

export function buildLocalSupervisorCritique(params: {
  scenarioId: string;
  stance: ResponseStance;
  language: SessionLanguage;
  tier: AcademicTierId;
  safeguards: SafeguardAnalysis;
}): SupervisorCritiqueData {
  const entry = ROLEPLAY_SCENARIO_POOL.find((e) => e.id === params.scenarioId);
  const lang = params.language;

  if (!entry) {
    return buildCustomSupervisorCritique(params);
  }

  const useMutualCare =
    params.stance === 'mutual_care' && !params.safeguards.hasIssues;
  const block = useMutualCare
    ? entry.supervisorByStance.mutual_care
    : params.stance === 'spiritual_bypassing' &&
      entry.supervisorByStance.spiritual_bypassing
    ? entry.supervisorByStance.spiritual_bypassing
    : params.stance === 'coercive_shortcut' &&
      entry.supervisorByStance.coercive_shortcut
    ? entry.supervisorByStance.coercive_shortcut
    : entry.supervisorByStance.flawed_or_custom;

  const tierPrefix =
    params.tier === 'doctoral'
      ? lang === 'af'
        ? '[Doktoraal NQF 10 Lens] '
        : '[Doctoral NQF 10 Lens] '
      : params.tier === 'honours'
      ? lang === 'af'
        ? '[Honneurs/Meesters Lens] '
        : '[Honours/Master’s Lens] '
      : '';

  const safeguardNote = params.safeguards.hasIssues
    ? `${block.safeguardAssessment[lang]} ${
        lang === 'af' ? 'Opgespoor in jou teks:' : 'Detected in your text:'
      } ${[
        ...params.safeguards.coerciveMatches,
        ...params.safeguards.bypassingMatches,
        ...params.safeguards.redFlagMatches,
      ].join(', ')}.`
    : block.safeguardAssessment[lang];

  return {
    sourceBadge: block.sourceBadge[lang],
    osmerDescriptive: `${tierPrefix}${block.osmerDescriptive[lang]}`,
    osmerInterpretive: block.osmerInterpretive[lang],
    osmerNormative: block.osmerNormative[lang],
    osmerPragmatic: block.osmerPragmatic[lang],
    holismSummary: block.holismSummary[lang],
    safeguardAssessment: safeguardNote,
    referralBoundaryNote: block.referralBoundaryNote[lang],
    diyWorkshopTakeaway: block.diyWorkshopTakeaway[lang],
  };
}

function buildCustomSupervisorCritique(params: {
  stance: ResponseStance;
  language: SessionLanguage;
  tier: AcademicTierId;
  safeguards: SafeguardAnalysis;
}): SupervisorCritiqueData {
  const isAf = params.language === 'af';
  const tierSuffix =
    params.tier === 'doctoral'
      ? isAf
        ? 'Oorweeg ook jou posisionaliteit en epistemologiese aannames in hierdie pasgemaakte konteks.'
        : 'Also examine your researcher positionality and epistemological assumptions in this custom context.'
      : params.tier === 'honours'
      ? isAf
        ? 'Oorweeg magsdinamika, beskermingsgrense en teologies-gedragswetenskaplike dialoog.'
        : 'Examine power dynamics, safeguarding boundaries, and theological-behavioral integration.'
      : isAf
      ? 'Fokus op toestemming, aktiewe luister en wedersydse onderlinge sorg.'
      : 'Focus on consent, attentive listening, and mutual care.';

  return {
    sourceBadge: isAf
      ? 'Osmer — Vier Take & Van Arkel — Pasgemaakte Konteks'
      : 'Osmer — Four Tasks & Van Arkel — Custom Context',
    osmerDescriptive: isAf
      ? `Jy het op ’n pasgemaakte gemeentescenario gereageer. Toets eers wat werklik waargeneem is voordat gevolgtrekkings gemaak word. ${tierSuffix}`
      : `You responded to a custom congregational scenario. Verify what was actually observed before drawing conclusions. ${tierSuffix}`,
    osmerInterpretive: isAf
      ? 'Vra watter sistemiese, sosiale of gemeentelike patrone hierdie ervaring voed—nie net individuele skuld nie.'
      : 'Ask which systemic, relational, or congregational patterns shape this experience rather than isolating individual blame.',
    osmerNormative: isAf
      ? 'Anker die reaksie in Trinitariese relasionaliteit, menswaardigheid (Louw) en gedeelde charismata (Nel).'
      : 'Anchor the response in Trinitarian relationality, human dignity (Louw), and shared charismata (Nel).',
    osmerPragmatic: isAf
      ? 'Beweeg na een klein, toestemming-gedrewe stap vir onderlinge sorg eerder as ongevraagde advies.'
      : 'Move toward one small, consent-driven mutual-care step rather than unsolicited advice.',
    holismSummary: isAf
      ? 'Kontroleer of geestelike, emosionele, fisiese, relasionele en gemeentelike dimensies saam in ag geneem is.'
      : 'Check whether spiritual, emotional, physical, relational, and congregational dimensions were held together.',
    safeguardAssessment: params.safeguards.hasIssues
      ? isAf
        ? `Let op opgespoorde taal- of grensmerkers: ${[
            ...params.safeguards.coerciveMatches,
            ...params.safeguards.bypassingMatches,
            ...params.safeguards.redFlagMatches,
          ].join(', ')}. Herformuleer sonder dwang of geestelike omseiling.`
        : `Notice detected language or boundary markers: ${[
            ...params.safeguards.coerciveMatches,
            ...params.safeguards.bypassingMatches,
            ...params.safeguards.redFlagMatches,
          ].join(', ')}. Reframe without coercion or spiritual bypassing.`
      : isAf
      ? 'Geen dwingende woorde of geestelike omseiling opgespoor in jou reaksie nie.'
      : 'No coercive phrasing or spiritual bypassing detected in your response.',
    referralBoundaryNote: isAf
      ? 'Onderskei duidelik tussen intreevlak-onderlinge sorg en rooi-vlag situasies (geweld, selfskade, akute trauma) wat onmiddellike professionele verwysing verg.'
      : 'Distinguish clearly between entry-level mutual care and red-flag situations (abuse, self-harm, acute trauma) requiring immediate professional referral.',
    diyWorkshopTakeaway: isAf
      ? 'DIY Werkswinkel-aksie: Gebruik hierdie pasgemaakte gevallestudie in ’n 45-minute gemeentesessie om een aktiewe sterkpunt en een sorg-gaping saam te karteer.'
      : 'DIY Workshop Takeaway: Use this custom case study in a 45-minute congregational session to map one active strength and one care gap together.',
  };
}
