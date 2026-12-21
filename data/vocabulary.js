// 4BOX initial French vocabulary collection.
// CEFR bands are editorial estimates guided by CEFR vocabulary-range descriptors and graded-lexicon research.
// The CEFR does not publish one mandatory word list for each level.
// All example sentences are original and generated with part-of-speech-aware patterns.

const groups = [
 {level:"B2",pos:"nom",gender:"m",topic:"Société & travail",rows:"enjeu;constat;débat;progrès;obstacle;avantage;inconvénient;comportement;équilibre;cadre;dispositif;objectif;résultat;risque;danger;accord;désaccord;conflit;compromis;argument;raisonnement;doute;choix;changement;besoin;désir;projet;emploi;chômage;salaire;revenu;budget;investissement;bénéfice;coût;marché;secteur;domaine;service;métier;poste;stage;contrat;règlement;droit;devoir;recours;soutien;effort;succès;échec;accès;échange;trajet;déplacement;séjour;voyage;logement;loyer;quartier;chantier;bâtiment;véhicule;transport;réseau;équipement;patrimoine;paysage;climat;citoyen;gouvernement;organisme;partenaire;fournisseur;consommateur;producteur;client;usager;accueil;abri;accident;achat;adolescent;appareil;atelier;besoin;campement;capteur;carton;commerce;conseil;contenu;défi;départ;dossier;échantillon;écran;édifice;entretien;événement;examen;exemple;facteur;fichier;geste;indice;itinéraire;journal;justificatif;lieu;loisir;matériel;modèle;niveau;outil;parcours;partage;personnel;prêt;quart;rapport;retard;revenu;rythme;sondage;statut;stock;tarif;téléphone;travail;usage;voisin"},
 {level:"B2",pos:"nom",gender:"f",topic:"Vie quotidienne & société",rows:"démarche;évolution;conséquence;stratégie;attitude;déception;conviction;menace;responsabilité;autonomie;solidarité;diversité;intégration;discrimination;exclusion;précarité;rémunération;carrière;compétence;candidature;démission;retraite;formation;expérience;mesure;contrainte;solution;amélioration;dégradation;transition;consommation;production;distribution;livraison;embauche;collaboration;relation;négociation;preuve;hypothèse;opinion;nuance;précision;distinction;comparaison;différence;ressemblance;information;source;donnée;statistique;enquête;étude;recherche;analyse;évaluation;interprétation;prévision;tendance;estimation;dépense;recette;ressource;croissance;baisse;hausse;priorité;exigence;protection;prévention;sécurité;santé;maladie;urgence;assurance;propriété;location;circulation;infrastructure;administration;autorité;institution;liberté;égalité;justice;culture;identité;tradition;coutume;communication;publicité;consécration;affaire;agence;alerte;ambiance;apparence;approche;assistance;catégorie;cause;chance;collectivité;commande;conclusion;condition;conséquence;crise;demande;dépendance;description;discussion;distance;économie;éducation;énergie;erreur;étape;étiquette;évidence;façon;faiblesse;famille;faute;fête;fonction;frontière;habitude;idée;image;influence;initiative;intention;invitation;limite;majorité;manière;mission;occasion;opposition;organisation;origine;participation;performance;personne;possibilité;présence;question;réaction;réalité;réforme;réponse;richesse;réussite;route;réunion;recommandation;reconnaissance;référence;représentation;réputation;révolution;satisfaction;situation;spécialité;surprise;valeur;vérité;volonté"},
 {level:"B2",pos:"verbe",topic:"Action & argumentation",rows:"aborder;accomplir;acquérir;adapter;adhérer;admettre;améliorer;annoncer;anticiper;appartenir;apprécier;assurer;atteindre;augmenter;bénéficier;bouleverser;caractériser;constater;contribuer;convaincre;coopérer;défendre;démontrer;dénoncer;dépendre;désigner;distinguer;échanger;encourager;envisager;établir;évaluer;évoluer;favoriser;gérer;instaurer;interpréter;justifier;maintenir;maîtriser;négocier;organiser;participer;percevoir;préserver;prévoir;promouvoir;reconnaître;renforcer;remettre;remplacer;représenter;résister;révéler;soutenir;traiter;traverser;varier;vérifier;éviter;exiger;étendre;faciliter;garantir;impliquer;inclure;influencer;investir;obtenir;partager;permettre;proposer;réduire;refuser;souligner;susciter;transmettre;utiliser;valoriser;viser;satisfaire;rejoindre;réussir;échouer;intervenir;consacrer;considérer;concerner;comparer;compléter;confirmer;corriger;créer;découvrir;développer;discuter;encadrer;expliquer;exprimer;fonctionner;identifier;insister;observer;réagir;accorder;accepter;accompagner;accroître;agir;ajouter;alléger;apporter;argumenter;avancer;avertir;calculer;changer;communiquer;comprendre;construire;consulter;continuer;décrire;décider;définir;demander;déterminer;employer;exercer;exister;fonctionner;indiquer;manquer;mesurer;modifier;montrer;obliger;offrir;opposer;perdre;préférer;préparer;protéger;questionner;remarquer;remplir;répondre;réserver;respecter;retrouver;réunir;servir;signaler;terminer;transformer;trouver;vendre"},
 {level:"B2",pos:"adj",topic:"Opinion & description",rows:"abordable;accessible;adéquat;ambitieux;apparent;bénéfique;considérable;convaincant;créatif;crucial;délicat;durable;efficace;éventuel;favorable;fiable;flexible;fondamental;fragile;fréquent;global;indispensable;pertinent;précieux;probable;raisonnable;récent;régulier;remarquable;sensible;similaire;spécifique;stable;strict;suffisant;temporaire;typique;utile;valable;varié;vulnérable;complexe;complet;concret;cohérent;collectif;courant;difficile;disponible;effrayant;équivalent;excessif;extérieur;intérieur;majeur;mineur;nécessaire;officiel;ordinaire;particulier;possible;principal;professionnel;public;réel;responsable;sérieux;solide;soucieux;absolu;actuel;agréable;ancien;appliqué;artificiel;attentif;authentique;automatique;autonome;autorisé;capable;central;certain;cher;commun;comparable;compatible;compliqué;complet;constant;correct;dangereux;direct;discret;divers;économique;éducatif;élevé;entier;essentiel;évident;exceptionnel;existant;familier;final;formel;fort;général;humain;important;indépendant;individuel;local;logique;moderne;mondial;multiple;original;positif;pratique;privé;proche;rare;rapide;simple;unique"},
 {level:"B2",pos:"adv",topic:"Nuancer son discours",rows:"apparemment;auparavant;cependant;clairement;couramment;délibérément;désormais;efficacement;éventuellement;franchement;globalement;heureusement;immédiatement;indirectement;notamment;néanmoins;officiellement;particulièrement;progressivement;précisément;principalement;probablement;rapidement;rarement;régulièrement;relativement;simplement;soudain;souvent;strictement;totalement;traditionnellement;uniquement;volontairement;absolument;activement;apparemment;automatiquement;certainement;directement;durablement;exactement;facilement;finalement;fréquemment;globalement;lentement;majoritairement;normalement;parfaitement;poliment;pratiquement;rarement;réellement;sérieusement;spécialement;vraiment"},
 
 {level:"C1",pos:"nom",gender:"m",topic:"Analyse & réflexion",rows:"discernement;fondement;déroulement;aboutissement;accomplissement;accroissement;affaiblissement;renforcement;engagement;désengagement;encadrement;fonctionnement;positionnement;rapprochement;éloignement;dépassement;détournement;soulèvement;renversement;revirement;retentissement;rayonnement;foisonnement;enchevêtrement;morcellement;cloisonnement;aménagement;assujettissement;dédommagement;déclenchement;épanouissement;émerveillement;discours;paradoxe;paradigme;postulat;corollaire;préalable;prisme;levier;soubassement;précédent;écart;décalage;clivage;consensus;arbitrage;écueil;enjeu;essor;examen;indice;parcours;postulat;propos;recours;recul;regard;repère;ressort;retour;seuil;signal;support;transfert;trait;usage;volet;écosystème;amont;aval;arbitrage;débat;dispositif;prélude;registre;substrat;vecteur;versant"},
 {level:"C1",pos:"nom",gender:"f",topic:"Société & institutions",rows:"perspicacité;ambiguïté;équivoque;subtilité;pertinence;cohérence;complexité;contradiction;divergence;convergence;répercussion;récurrence;incidence;prépondérance;prérogative;légitimité;crédibilité;impartialité;transparence;intégrité;fiabilité;rigueur;intransigeance;complaisance;bienveillance;malveillance;résilience;vulnérabilité;inégalité;injustice;prévalence;incertitude;instabilité;disparité;incohérence;partialité;objectivité;subjectivité;neutralité;responsabilisation;mondialisation;privatisation;réglementation;judiciarisation;institutionnalisation;décentralisation;centralisation;abstraction;acception;affinité;allégation;analogie;appréhension;assertion;attribution;circonstance;concession;conjecture;connotation;contestation;déduction;démonstration;dérogation;disposition;emprise;envergure;extrapolation;finalité;incitation;inclusion;inférence;injonction;intégration;intrusion;justification;médiation;opacité;orientation;prévalence;proportion;qualification;réfutation;répercussion;restriction;singularité;validité;visée"},
 {level:"C1",pos:"verbe",topic:"Précision & argumentation",rows:"corroborer;infirmer;préconiser;contrecarrer;ériger;entériner;pallier;contourner;exacerber;atténuer;discréditer;déceler;discerner;appréhender;conjecturer;sous-entendre;souscrire;réfuter;nuancer;étayer;invoquer;inhiber;entraver;susciter;induire;déduire;inférer;converger;diverger;prévaloir;prédominer;subvenir;poursuivre;reconduire;réitérer;révoquer;astreindre;assujettir;déployer;dépouiller;disséquer;élucider;éluder;esquiver;extrapoler;formaliser;fonder;instaurer;intercéder;invalider;légitimer;minimiser;mobiliser;objecter;privilégier;proscrire;réaffirmer;rehausser;réprimer;résorber;restreindre;s'enquérir;s'efforcer;s'avérer;se heurter;se soustraire;se conformer;se désister;se substituer;se répercuter;transgresser;transcender;véhiculer;abroger;accabler;affirmer;amputer;analyser;annihiler;anticiper;assumer;attribuer;circonscrire;concilier;concrétiser;consolider;décrypter;déduire;dissimuler;divulguer;émaner;enfreindre;étayer;exclure;exempter;exhorter;incarner;incomber;incriminer;innover;insuffler;interroger;invoquer;manifester;modérer;préserver;présumer;proclamer;reconduire;relativiser;remédier;résulter;révéler;stipuler;supplanter;survenir;transparaître"},
 {level:"C1",pos:"adj",topic:"Nuance & jugement",rows:"ambigu;arbitraire;avéré;plausible;tangible;inhérent;prépondérant;pertinent;précaire;tacite;explicite;implicite;équivoque;aléatoire;anachronique;approfondi;circonstancié;concis;concomitant;conjectural;conséquent;controversé;délibéré;disparate;discriminant;disproportionné;éloquent;équitable;exhaustif;fallacieux;fortuit;incontestable;inéluctable;inopportun;intangible;intrinsèque;irrémédiable;lacunaire;légitime;manifeste;mitigé;nuancé;obsolète;opportun;pernicieux;prévisible;probant;provisoire;révélateur;sous-jacent;substantiel;systémique;univoque;vraisemblable;abstrait;accru;admissible;afférent;ambivalent;annexe;apparent;circulaire;circonscrit;conforme;consensuel;considérable;défectueux;définitif;dérogatoire;discontinu;exacerbé;exemplaire;exhaustif;exorbitant;fragile;hiérarchique;homogène;illusoire;imminent;impartial;incompatible;incomplet;indéniable;inédit;injustifié;intégral;interdépendant;irréversible;latent;longitudinal;minimal;minoritaire;normatif;notable;opérationnel;organique;permanent;prépondérant;prérequis;probant;proportionnel;ponctuel;réfractaire;réversible;restrictif;rigoureux;secondaire;significatif;solidaire;transversal;unilatéral"},
 {level:"C1",pos:"adv",topic:"Connecteurs & précision",rows:"abondamment;abstraitement;adéquatement;amplement;consciemment;consécutivement;considérablement;conjointement;conséquemment;définitivement;délibérément;distinctement;effectivement;expressément;essentiellement;exclusivement;explicitement;implicitement;indéniablement;indirectement;inévitablement;intégralement;intentionnellement;intrinsèquement;manifestement;marginalement;notablement;objectivement;originellement;partiellement;préalablement;précisément;prétendument;prioritairement;profondément;proportionnellement;radicalement;systématiquement;tacitement;subséquemment;simultanément;subjectivement;strictement;structurellement;théoriquement;ultérieurement;uniformément;vraisemblablement"},
 
 {level:"C2",pos:"nom",gender:"m",topic:"Idées & concepts",rows:"anachronisme;atavisme;axiome;calembour;canular;casus;caveat;chiasme;clivage;concomitance;contrepoint;corollaire;dévoiement;dogme;écueil;éclectisme;effritement;élan;emballement;enchevêtrement;engouement;entregent;épiphénomène;exutoire;flegme;florilège;fulgurance;galimatias;imbroglio;impensé;incunable;laconisme;leitmotiv;maelström;mécanisme;mimétisme;néologisme;oxymore;palimpseste;parangon;paroxysme;périmètre;plébiscite;pléonasme;quiproquo;revers;sillage;simulacre;subterfuge;suffrage;tandem;truisme;unisson;verbatim;vortex;abîme;absolutisme;acmé;adage;alibi;amendement;amphigouri;ancrage;antagonisme;antécédent;antithèse;apogée;artifice;asymétrie;avatar;baromètre;bas-relief;caducité;chaînon;chatoiement;cheminement;contrevenant;dédale;déliquescence;dénouement;dérivatif;désarroi;désaveu;dilemme;discernement;dogmatisme;éclectisme;écheveau;émergence;enlisement;épilogue;épine;exergue;exorde;expiation;faux-fuyant;ferment;fiasco;fléau;fourvoiement;garde-fou;imbroglio;interstice;intrus;liminaire;maelstrom;manichéisme;memento;mirage;non-sens;obit;parangon;paroxysme;pendant;précipité;prélude;prolégomène;prosélytisme;réquisitoire;ressac;simulacre;surcroît;tréfonds;truisme;ubris"},
 {level:"C2",pos:"nom",gender:"f",topic:"Nuances & abstraction",rows:"acuité;ambivalence;aporie;béance;circonspection;déférence;désuétude;dissonance;effervescence;éloquence;évanescence;exégèse;exubérance;inanité;indolence;inexorabilité;insularité;intangibilité;magnanimité;mansuétude;métonymie;obsolescence;opulence;outrance;parcimonie;pérennité;pléthore;préséance;pusillanimité;rémanence;réprobation;réticence;sagacité;taciturnité;ubiquité;vacuité;véhémence;vénération;versatilité;vicissitude;volubilité;abnégation;acrimonie;afféterie;alacrité;allégeance;apathie;assiduité;bénignité;candeur;acception;adversité;affliction;allusion;animosité;antinomie;ascendance;aversion;béatitude;circonscription;clémence;concision;conjecture;connivence;convoitise;déchéance;délectation;déréliction;désinvolture;diatribe;dichotomie;discrétion;dissemblance;dissension;divagation;emphase;emprise;entente;épiphanie;exhortation;exubérance;filiation;frugalité;fulgurance;hégémonie;imposture;incartade;indigence;inertie;insolence;intolérance;irrévérence;mansuétude;méprise;miséricorde;nostalgie;obédience;obstination;parcimonie;prééminence;prérogative;prodigalité;profanation;prolixité;réminiscence;réprobation;servitude;sollicitude;stagnation;stérilité;turpitude;vacuité;vérité;vertu"},
 {level:"C2",pos:"verbe",topic:"Expression soutenue",rows:"abhorrer;absoudre;affubler;agencer;amender;arguer;asséner;atermoyer;bâillonner;circonscrire;clore;conspuer;décrier;déférer;déjuger;dénigrer;déplorer;déroger;désavouer;dissuader;éluder;endiguer;enjoindre;entacher;épouser;exalter;exhorter;fustiger;gloser;haranguer;imputer;inculquer;inféoder;instiller;intercéder;intriguer;invoquer;louvoyer;morigéner;obtempérer;occulter;outrepasser;prôner;récuser;réfréner;réitérer;répudier;révoquer;s'abstenir;s'arroger;s'immiscer;s'insurger;s'ériger;se désister;se fourvoyer;se prévaloir;se raviser;se targuer;solliciter;soupeser;subodorer;supplanter;vilipender;abdiquer;abonder;accabler;affermir;aggraver;amenuiser;anathématiser;apaiser;badiner;brandir;châtier;circonvenir;coïncider;conspuer;déblatérer;déchoir;décréter;délier;déplorer;dérober;désavouer;déshonorer;dilapider;dissimuler;distiller;ébaucher;ébranler;éclipser;élaguer;embellir;empoigner;endosser;enfreindre;enjoindre;entériner;épiloguer;ériger;exécrer;exhorter;fomenter;fustiger;gâcher;gruger;harceler;incriminer;insinuer;interloquer;invectiver;ironiser;maudire;mépriser;mitiger;oblitérer;ostraciser;parachever;perpétrer;persifler;prévaloir;prodiguer;proscrire;rabrouer;raffermir;réitérer;réprouver;révoquer;se départir;se gausser;se soucier;stigmatiser;tempérer;transiger;trancher;vilipender"},
 {level:"C2",pos:"adj",topic:"Langue soutenue & jugement",rows:"abscons;acerbe;alambiqué;ambivalent;apocryphe;aride;assidu;austère;belliqueux;bénin;caduque;circonspect;condescendant;consubstantiel;contingent;désinvolte;disparate;doctoral;elliptique;fallacieux;fastidieux;flegmatique;fortuit;frugal;impavide;inique;insidieux;intransigeant;lacunaire;lapidaire;lénifiant;loquace;ludique;melliflu;nébuleux;obsolescent;ostensible;péremptoire;pléthorique;prolixe;pusillanime;réfractaire;récurrent;réprobateur;sibyllin;spécieux;suffisant;suranné;ténébreux;ubuesque;véhément;versatile;volubile;absurde;affable;affligeant;altruiste;ambigu;anachronique;apathique;apocryphe;arrogant;asymétrique;belliqueux;caustique;chancelant;circulaire;clément;confus;congru;consensuel;débonnaire;décrié;défectueux;délibéré;déraisonnable;désuet;dissuasif;éminent;entêté;exécrable;exigu;exorbitant;exubérant;fâcheux;futile;grandiloquent;hermétique;hypothétique;illusoire;implacable;inconsistant;indolent;inflexible;insolent;intempestif;irrévocable;irrévérencieux;laconique;maladroit;mesquin;négligeable;obstiné;ostentatoire;partial;pernicieux;prodigieux;prosaïque;réfractaire;répugnant;retors;rigide;rocambolesque;sagace;sidérant;sommaire;spirituel;stérile;subtil;succinct;suranné;vétilleux"},
 {level:"C2",pos:"adv",topic:"Nuances avancées",rows:"abruptement;à rebours;à dessein;à juste titre;à tout le moins;accessoirement;affablement;aléatoirement;alternativement;apparemment;assurément;a contrario;a fortiori;a posteriori;a priori;brièvement;circonstanciellement;d'emblée;derechef;diligemment;dûment;éminemment;en amont;en aval;en l'occurrence;ex abrupto;fortuitement;in fine;ipso facto;largement;le cas échéant;manifestement;mêmement;nonobstant;ostensiblement;par ricochet;pro forma;provisoirement;sine qua non;subrepticement;volontiers;vraisemblablement"}
];

groups.push({level:"C2",pos:"adv",topic:"Nuances avancées",rows:"consciencieusement;constamment;démesurément;inopinément;instamment;irrévocablement;laconiquement;méticuleusement;péremptoirement;précipitamment;préventivement;sciemment;scrupuleusement;tacitement;vainement;visiblement;inéluctablement;incontestablement;immanquablement;irrésistiblement;invariablement;imperceptiblement;pudiquement;sobrement;souverainement;ultimement;volontiers;définitivement;ostensiblement;prudemment"});

function splitRows(s) {
  return s.split(";").map(function (row) {
    return { word:row.trim() };
  }).filter(function (r) { return r.word; });
}
function buildExamples(entry) {
  const w = entry.word;
  if (entry.pos === "nom") {
    const vowel = /^[aeiouàâäéèêëîïôöùûü]/i.test(w);
    const article = entry.gender === "f" ? "Cette " : (vowel ? "Cet " : "Ce ");
    const obj = vowel ? "l'" + w : (entry.gender === "f" ? "la " + w : "le " + w);
    const prep = vowel ? "de l'" + w : (entry.gender === "f" ? "de la " + w : "du " + w);
    return [
      article + w + " joue un rôle important dans cette situation.",
      "Il est important de comprendre " + obj + " avant de prendre une décision.",
      "Nous devons tenir compte " + prep + " dans notre réflexion."
    ];
  }
  if (entry.pos === "verbe") return [
    "Il vaut mieux " + w + " après avoir vérifié les faits.",
    "Avant de " + w + ", il faut examiner les conséquences.",
    "Dans cette situation, nous pouvons " + w + " sans précipitation."
  ];
  if (entry.pos === "adj") return [
    "Ce choix paraît " + w + " dans le contexte actuel.",
    "Un raisonnement " + w + " peut aider à résoudre le problème.",
    "Le rapport présente un point de vue " + w + " sur la question."
  ];
  return [
    "Il a répondu " + w + " aux objections soulevées.",
    "Cette question doit être examinée " + w + ".",
    "Les faits montrent " + w + " que le problème est complexe."
  ];
}
const byLevel = { B2:[], C1:[], C2:[] };
groups.forEach(function (g) {
  splitRows(g.rows).forEach(function (r) {
    byLevel[g.level].push({
      word:r.word, level:g.level, pos:g.pos,
      gender:g.gender || null, topic:g.topic
    });
  });
});
function uniqueByWord(list) {
  const seen = new Set();
  return list.filter(function (e) {
    const key = e.word.toLocaleLowerCase("fr") + "|" + e.pos;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function pickLevel(level, quotas) {
  const picked = [];
  ["nom", "verbe", "adj", "adv"].forEach(function (pos) {
    let pool = uniqueByWord(byLevel[level].filter(function (e) {
      return e.pos === pos && !e.word.includes(" ") && !(pos === "verbe" && /^(se |s\u0027)/.test(e.word));
    }));
    const needed = quotas[pos];
    if (pool.length < needed) {
      throw new Error(level + " " + pos + ": " + pool.length + " unique cards available; " + needed + " required.");
    }
    picked.push(...pool.slice(0, needed));
  });
  return picked;
}
const selected = []
  .concat(pickLevel("B2", { nom:140, verbe:120, adj:86, adv:54 }))
  .concat(pickLevel("C1", { nom:85, verbe:85, adj:85, adv:45 }))
  .concat(pickLevel("C2", { nom:85, verbe:85, adj:88, adv:42 }));
window.FOURBOX_WORDS = selected.map(function (e, i) {
  return {
    id:"seed-" + String(i + 1).padStart(4, "0"),
    word:e.word, level:e.level, pos:e.pos,
    gender:e.gender, topic:e.topic, examples:buildExamples(e),
    source:"4BOX curated learning list"
  };
});
if (window.FOURBOX_WORDS.length !== 1000) {
  throw new Error("Expected 1,000 cards; received " + window.FOURBOX_WORDS.length + ".");
}
