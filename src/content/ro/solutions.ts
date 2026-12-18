import type { Solution } from "../types";

const equipmentNote =
  "Configurația efectivă a echipamentelor și compatibilitatea dintre componente se confirmă pentru fiecare proiect, în urma unei evaluări a amplasamentului.";

export const solutions: Solution[] = [
  {
    id: "parcs",
    slug: "control-acces-incasari-parcs",
    name: "Control acces și încasări (PARCS)",
    short:
      "Sistem integrat de control al accesului și al încasărilor: echipamente de bandă, stații de plată și software de management.",
    metaTitle: "Sisteme PARCS: control acces și încasări în parcări",
    metaDescription:
      "Sistem PARCS integrat: stații de intrare și ieșire, bariere, stații de plată, cititoare, camere LPR și software de management pentru parcări.",
    hero: {
      eyebrow: "PARCS",
      title: "Accesul și încasările, într-un singur sistem",
      lead: "Echipamentele de bandă, stațiile de plată și software-ul de management lucrează pe aceleași date, de la intrarea vehiculului până la raportul de încasări.",
    },
    overview: [
      "PARCS (Parking Access and Revenue Control System) reunește controlul accesului și controlul încasărilor într-o singură arhitectură. Stațiile de intrare și de ieșire, barierele, stațiile de plată, cititoarele și camerele de recunoaștere a numerelor sunt coordonate de un software de management care înregistrează fiecare tranzit și fiecare tranzacție.",
      "Același sistem poate funcționa în mai multe modele de operare: cu tichet, fără tichet, pe baza numărului de înmatriculare sau, acolo unde legislația locală permite, fără bariere. Modelul se alege în funcție de tipul parcării, de profilul utilizatorilor și de politica tarifară, iar pe aceeași bandă pot fi acceptate mai multe tipuri de credențiale.",
      "Pentru operator, rezultatul este o imagine unitară asupra parcării: cine a intrat, cât a stat, ce a plătit și în ce stare se află echipamentele. Implementarea poate fi în cloud sau pe infrastructură locală; modelul se stabilește pentru fiecare proiect, împreună cu integrările necesare.",
    ],
    flow: {
      title: "Cum decurge un tranzit",
      steps: [
        {
          title: "Sosirea la intrare",
          text: "Vehiculul ajunge pe banda de intrare, iar stația identifică șoferul prin tichet, card, cod QR sau număr de înmatriculare.",
          icon: "car",
        },
        {
          title: "Deschiderea barierei",
          text: "Sistemul verifică drepturile de acces, înregistrează ora intrării și ridică bariera.",
          icon: "barrier",
        },
        {
          title: "Plata",
          text: "Înainte de plecare, tariful se achită la stația de plată, la ieșire sau printr-un canal digital, în funcție de configurație.",
          icon: "card",
        },
        {
          title: "Ieșirea",
          text: "Stația de ieșire confirmă plata sau dreptul de acces și eliberează banda.",
          icon: "check",
        },
        {
          title: "Înregistrarea datelor",
          text: "Tranzitul și tranzacția ajung în software-ul de management, unde sunt disponibile pentru monitorizare și raportare.",
          icon: "server",
        },
      ],
    },
    features: [
      {
        title: "Echipamente de bandă coordonate",
        text: "Stațiile de intrare și de ieșire, barierele și cititoarele comunică cu software-ul central, astfel încât fiecare bandă aplică aceleași reguli.",
      },
      {
        title: "Mai multe tipuri de credențiale",
        text: "Aceeași bandă poate trata tichete, carduri, coduri QR și numere de înmatriculare, în funcție de configurația aleasă.",
      },
      {
        title: "Tarife configurabile",
        text: "Operatorul definește tarife pe intervale orare, zone sau categorii de utilizatori și le poate actualiza din software.",
      },
      {
        title: "Abonamente și drepturi de acces",
        text: "Abonații, angajații și vizitatorii primesc drepturi de acces diferențiate, administrate centralizat.",
      },
      {
        title: "Asistență de la distanță",
        text: "Interfonul de pe bandă leagă șoferul de un operator, care poate vedea situația și interveni fără să se deplaseze la bandă.",
      },
      {
        title: "Rapoarte și export de date",
        text: "Tranzacțiile, gradul de ocupare și starea echipamentelor pot fi urmărite în panouri de control și exportate pentru analiză.",
      },
    ],
    benefits: [
      {
        title: "Evidență unitară a încasărilor",
        text: "Fiecare tranzacție este asociată unui tranzit, ceea ce face reconcilierea mai simplă și mai ușor de verificat.",
      },
      {
        title: "Mai puține intervenții la bandă",
        text: "Situațiile curente pot fi rezolvate de la distanță, din camera de control, fără deplasarea personalului.",
      },
      {
        title: "Flexibilitate în operare",
        text: "Modelul de operare poate evolua în timp, de la tichet la acces fără tichet, în funcție de echipamentele instalate.",
      },
      {
        title: "Vizibilitate în timp real",
        text: "Operatorul urmărește ocuparea, tranzitele și starea echipamentelor într-o singură interfață.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "barrier",
      "pay-station",
      "anpr-camera",
      "reader",
      "intercom",
      "signage",
    ],
    equipmentNote,
    industries: ["airports", "retail", "hospitals", "offices", "hotels", "municipalities"],
    related: ["ticketless", "payments", "software"],
    cta: {
      title: "Discutați configurația parcării dumneavoastră",
      text: "Spuneți-ne câte benzi aveți, ce tipuri de utilizatori și ce model tarifar. Revenim cu o propunere de arhitectură și cu pașii următori.",
    },
  },
  {
    id: "free-flow",
    slug: "parcare-free-flow",
    name: "Parcare Free Flow",
    short:
      "Acces fără bariere: vehiculele sunt identificate după numărul de înmatriculare, iar plata se face ulterior sau automat.",
    metaTitle: "Parcare Free Flow: acces fără bariere",
    metaDescription:
      "Parcare fără bariere, cu identificarea vehiculelor după numărul de înmatriculare și plată ulterioară sau automată, acolo unde legislația locală permite.",
    hero: {
      eyebrow: "Free Flow",
      title: "Intrare și ieșire fără oprire",
      lead: "Vehiculele sunt identificate după numărul de înmatriculare, la intrare și la ieșire. Plata are loc după staționare sau automat, fără bariere și fără tichet.",
    },
    overview: [
      "Într-o parcare free flow nu există bariere. Camerele de recunoaștere a numerelor de înmatriculare identifică fiecare vehicul la intrare și la ieșire, iar sistemul calculează durata staționării pe baza celor două citiri. Șoferul nu oprește pe bandă și nu primește tichet.",
      "Plata se face după staționare, la o stație de plată sau online, ori automat, pentru utilizatorii care au un cont și un mijloc de plată asociat. Sesiunile rămase neachitate sunt tratate printr-un proces de urmărire a plăților, definit de operator în conformitate cu legislația aplicabilă.",
      "Operarea fără bariere, cu urmărirea neplății, este posibilă numai acolo unde legislația locală o permite. De aceea, fiecare proiect începe cu analiza cadrului legal, a semnalizării necesare și a modului în care sunt prelucrate datele despre vehicule, înainte de alegerea echipamentelor.",
    ],
    flow: {
      title: "Parcursul unui vehicul",
      steps: [
        {
          title: "Intrare fără oprire",
          text: "Camera citește numărul de înmatriculare la intrare, iar sistemul deschide o sesiune de parcare.",
          icon: "camera",
        },
        {
          title: "Staționare",
          text: "Vehiculul parchează liber. Semnalizarea din parcare informează șoferul despre tarife și despre modalitățile de plată.",
          icon: "car",
        },
        {
          title: "Ieșire fără oprire",
          text: "La plecare, a doua citire închide sesiunea, iar sistemul calculează durata și tariful.",
          icon: "camera",
        },
        {
          title: "Plată ulterioară sau automată",
          text: "Șoferul plătește online ori la o stație de plată sau este taxat automat, dacă are un cont înregistrat.",
          icon: "phone",
        },
        {
          title: "Urmărirea sesiunilor neachitate",
          text: "Sesiunile neplătite sunt semnalate operatorului și tratate conform procedurii stabilite, acolo unde legislația permite.",
          icon: "server",
        },
      ],
    },
    features: [
      {
        title: "Identificare după număr",
        text: "Numărul de înmatriculare devine credențialul de acces; nu sunt necesare tichete, carduri sau alte suporturi fizice.",
      },
      {
        title: "Sesiuni calculate automat",
        text: "Durata staționării rezultă din asocierea citirii de la intrare cu cea de la ieșire.",
      },
      {
        title: "Mai multe canale de plată",
        text: "Plata se poate face la o stație de plată, online sau automat, în funcție de configurația proiectului.",
      },
      {
        title: "Liste de acces",
        text: "Abonații, vehiculele de serviciu și alte categorii pot fi recunoscute și tratate după reguli proprii.",
      },
      {
        title: "Verificarea citirilor",
        text: "Citirile incerte pot fi revizuite și corectate de un operator în software-ul de management.",
      },
      {
        title: "Semnalizare pentru șoferi",
        text: "Panourile de la intrare și din parcare comunică regulile, tarifele și modalitățile de plată.",
      },
    ],
    benefits: [
      {
        title: "Trafic fluent la accese",
        text: "Fără bariere, vehiculele nu opresc pe bandă, ceea ce limitează formarea cozilor la intrare și la ieșire.",
      },
      {
        title: "Mai puține echipamente pe bandă",
        text: "Lipsa barierelor și a tichetelor înseamnă mai puține componente mecanice de întreținut și fără consumabile de hârtie.",
      },
      {
        title: "Parcurs simplu pentru șofer",
        text: "Șoferul intră, parchează și pleacă; plata se face separat, pe canalul preferat.",
      },
      {
        title: "Date despre fiecare sesiune",
        text: "Operatorul are evidența intrărilor, a ieșirilor și a plăților, utilă pentru analiză și planificare.",
      },
    ],
    equipment: ["anpr-camera", "pay-station", "signage"],
    equipmentNote,
    industries: ["retail", "airports", "venues", "municipalities", "tourism"],
    related: ["anpr", "payments", "digital"],
    cta: {
      title: "Verificați dacă free flow se potrivește parcării",
      text: "Analizăm împreună amplasamentul, fluxurile de trafic și cadrul legal aplicabil, apoi vă propunem modelul de operare potrivit.",
    },
  },
  {
    id: "anpr",
    slug: "recunoastere-numere-anpr-lpr",
    name: "Recunoașterea numerelor ANPR/LPR",
    short:
      "Camerele citesc numărul de înmatriculare, iar sistemul îl folosește pentru acces, plată și evidența tranzitelor.",
    metaTitle: "Recunoașterea numerelor de înmatriculare ANPR/LPR",
    metaDescription:
      "Recunoașterea automată a numerelor de înmatriculare pentru parcări: acces, plată și evidența tranzitelor, cu citiri verificabile de operator.",
    hero: {
      eyebrow: "ANPR / LPR",
      title: "Numărul de înmatriculare devine credențial",
      lead: "Camerele de pe bandă citesc plăcuța, iar sistemul asociază numărul cu intrarea, plata și ieșirea vehiculului.",
    },
    overview: [
      "Recunoașterea automată a numerelor de înmatriculare (ANPR sau LPR) transformă imaginea plăcuței într-un text pe care sistemul de parcare îl poate folosi. Camera surprinde vehiculul pe bandă, software-ul extrage numărul, iar acesta este asociat unui eveniment: intrare, ieșire, plată sau verificarea unui drept de acces.",
      "Numărul poate fi credențialul principal, ca în parcările fără tichet sau fără bariere, ori un element suplimentar de control, asociat unui tichet sau unui abonament. Citirea este păstrată alături de tranzit, iar regulile de păstrare a imaginilor și a numerelor se stabilesc de operator, potrivit legislației privind protecția datelor.",
      "Calitatea citirii depinde de poziționarea camerelor, de iluminare, de geometria benzii și de starea plăcuțelor. Aceste condiții se analizează pentru fiecare bandă la evaluarea amplasamentului, iar pentru citirile incerte software-ul de management îi permite operatorului să verifice imaginea și să corecteze numărul.",
    ],
    flow: {
      title: "De la imagine la decizie",
      steps: [
        {
          title: "Detectarea vehiculului",
          text: "Vehiculul intră în zona de citire a camerei montate pe bandă.",
          icon: "car",
        },
        {
          title: "Captura imaginii",
          text: "Camera surprinde imaginea plăcuței de înmatriculare în momentul trecerii.",
          icon: "camera",
        },
        {
          title: "Citirea numărului",
          text: "Software-ul extrage caracterele și transmite numărul către sistemul de management.",
          icon: "server",
        },
        {
          title: "Verificarea regulilor",
          text: "Numărul este comparat cu abonamentele, rezervările, plățile și listele de acces definite.",
          icon: "check",
        },
        {
          title: "Acțiunea pe bandă",
          text: "Bariera se deschide, sesiunea este înregistrată sau cazul este transmis unui operator.",
          icon: "barrier",
        },
      ],
    },
    features: [
      {
        title: "Citire la intrare și la ieșire",
        text: "Camerele de pe fiecare bandă asociază numărul de înmatriculare cu tranzitul corespunzător.",
      },
      {
        title: "Număr asociat tichetului",
        text: "În parcările cu tichet, numărul citit poate fi legat de tichet, ca element suplimentar de control.",
      },
      {
        title: "Liste de acces",
        text: "Abonații, flotele și vehiculele autorizate pot fi recunoscute automat, fără alt credențial.",
      },
      {
        title: "Corectarea citirilor",
        text: "Operatorul poate verifica imaginea și corecta un număr citit incomplet, direct din software.",
      },
      {
        title: "Căutare după număr",
        text: "Istoricul unui vehicul poate fi regăsit după numărul de înmatriculare, pentru clarificarea unei situații.",
      },
      {
        title: "Legătura cu plata",
        text: "Șoferul își poate regăsi sesiunea introducând numărul la stația de plată sau într-un canal digital, în funcție de configurație.",
      },
    ],
    benefits: [
      {
        title: "Acces fără suport fizic",
        text: "Șoferul nu trebuie să păstreze un tichet sau să prezinte un card pentru a fi recunoscut.",
      },
      {
        title: "Un nivel suplimentar de control",
        text: "Asocierea dintre vehicul și tranzit ajută la clarificarea unor situații precum tichetele pierdute.",
      },
      {
        title: "Bază pentru servicii digitale",
        text: "Rezervările, abonamentele și plata automată se pot sprijini pe numărul de înmatriculare.",
      },
      {
        title: "Mai puține opriri la bandă",
        text: "Vehiculele cunoscute pot trece fără ca șoferul să interacționeze cu stația.",
      },
    ],
    equipment: ["anpr-camera", "entry-terminal", "exit-terminal", "barrier", "pay-station"],
    equipmentNote,
    industries: ["airports", "retail", "offices", "residential", "logistics", "hospitals"],
    related: ["free-flow", "ticketless", "digital"],
    cta: {
      title: "Evaluați benzile pentru citirea numerelor",
      text: "Poziția camerelor și geometria benzii contează. Solicitați o evaluare a amplasamentului și o demonstrație a fluxului de citire.",
    },
  },
  {
    id: "ticketless",
    slug: "parcare-fara-tichet",
    name: "Parcare fără tichet",
    short:
      "Numărul de înmatriculare sau un credențial digital (cod QR, card) înlocuiește tichetul de hârtie. Barierele pot rămâne.",
    metaTitle: "Parcare fără tichet (ticketless)",
    metaDescription:
      "Parcare ticketless: numărul de înmatriculare, codul QR sau cardul înlocuiesc tichetul de hârtie, cu plată la stație sau online.",
    hero: {
      eyebrow: "Ticketless",
      title: "Parcare fără tichet de hârtie",
      lead: "Șoferul este recunoscut după numărul de înmatriculare sau după un credențial digital. Sesiunea există în sistem, nu pe un suport care se poate pierde.",
    },
    overview: [
      "Într-o parcare fără tichet, tichetul de hârtie este înlocuit de numărul de înmatriculare sau de un credențial digital, precum un cod QR ori un card. Șoferul este recunoscut la intrare, iar sesiunea de parcare este deschisă direct în sistem, fără un suport care poate fi pierdut sau deteriorat.",
      "Barierele pot rămâne în funcțiune: diferența față de modelul clasic este modul de identificare, nu neapărat controlul fizic al accesului. La ieșire, sistemul recunoaște din nou vehiculul sau credențialul, verifică plata ori dreptul de acces și deschide bariera, fără ca șoferul să introducă un tichet.",
      "Modelul se potrivește parcărilor cu utilizatori recurenți și celor care vor să reducă lucrul cu consumabile. În funcție de configurația echipamentelor, poate coexista pe aceeași bandă cu tichetul clasic, păstrat pentru vizitatorii ocazionali sau ca soluție de rezervă atunci când un vehicul nu poate fi identificat.",
    ],
    flow: {
      title: "Parcursul fără tichet",
      steps: [
        {
          title: "Identificare la intrare",
          text: "Camera citește numărul de înmatriculare sau șoferul prezintă un cod QR ori un card.",
          icon: "camera",
        },
        {
          title: "Deschiderea sesiunii",
          text: "Sistemul înregistrează intrarea și asociază sesiunea cu numărul sau cu credențialul digital.",
          icon: "server",
        },
        {
          title: "Plata",
          text: "Șoferul plătește la stația de plată sau online, regăsindu-și sesiunea după număr ori după cod.",
          icon: "phone",
        },
        {
          title: "Recunoaștere la ieșire",
          text: "Vehiculul sau credențialul este recunoscut, plata este verificată, iar bariera se deschide.",
          icon: "barrier",
        },
      ],
    },
    features: [
      {
        title: "Numărul în locul tichetului",
        text: "Numărul de înmatriculare citit la intrare ține locul tichetului pe toată durata staționării.",
      },
      {
        title: "Coduri QR",
        text: "Rezervările și invitațiile pot fi emise sub formă de cod QR, citit la stațiile de intrare și de ieșire.",
      },
      {
        title: "Carduri și tag-uri",
        text: "Abonații și angajații pot folosi carduri sau tag-uri citite pe bandă.",
      },
      {
        title: "Plată după număr",
        text: "La stația de plată, șoferul își regăsește sesiunea introducând numărul de înmatriculare.",
      },
      {
        title: "Coexistență cu tichetul",
        text: "Unde este nevoie, aceeași bandă poate emite și tichete pentru vizitatorii ocazionali.",
      },
      {
        title: "Validări digitale",
        text: "Reducerile oferite de comercianți sau de gazde pot fi aplicate direct pe sesiune, fără marcarea unui tichet.",
      },
    ],
    benefits: [
      {
        title: "Fără tichete pierdute",
        text: "Sesiunea este păstrată în sistem, deci dispar situațiile generate de tichete pierdute sau ilizibile.",
      },
      {
        title: "Mai puține consumabile",
        text: "Renunțarea la hârtie reduce aprovizionarea cu role și intervențiile la imprimantele de tichete.",
      },
      {
        title: "Intrare mai simplă",
        text: "Identificarea are loc automat sau printr-o singură prezentare a credențialului.",
      },
      {
        title: "Legătură cu serviciile digitale",
        text: "Rezervările, abonamentele și plata online folosesc același credențial ca accesul în parcare.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "barrier",
      "anpr-camera",
      "reader",
      "pay-station",
      "validator",
      "intercom",
    ],
    equipmentNote,
    industries: ["offices", "hotels", "hospitals", "retail", "residential", "universities"],
    related: ["anpr", "parcs", "digital"],
    cta: {
      title: "Planificați trecerea la acces fără tichet",
      text: "Vă arătăm cum poate fi introdus modelul fără tichet în parcarea dumneavoastră și ce echipamente sunt necesare pe fiecare bandă.",
    },
  },
  {
    id: "payments",
    slug: "sisteme-plata-automatizate",
    name: "Sisteme de plată automatizate",
    short:
      "Stații de plată, plată la ieșire și canale digitale, toate legate de aceeași sesiune de parcare și de aceleași rapoarte.",
    metaTitle: "Sisteme de plată automatizate pentru parcări",
    metaDescription:
      "Stații de plată automate, plată la ieșire, plată mobilă și validări, conectate la software-ul de management al parcării.",
    hero: {
      eyebrow: "Plăți",
      title: "Plata, acolo unde îi este mai simplu șoferului",
      lead: "La stația de plată, la ieșire sau de pe telefon: fiecare plată este legată de sesiunea de parcare și ajunge în aceleași rapoarte.",
    },
    overview: [
      "Plata este momentul în care staționarea devine venit, așa că trebuie să fie ușor de găsit, ușor de înțeles și corect înregistrată. Sistemele de plată automatizate acoperă stațiile de plată din parcare, plata direct la ieșire și canalele digitale, toate conectate la același software de management.",
      "În funcție de configurație, stațiile pot accepta numerar, carduri și plăți contactless, iar șoferii pot plăti și de pe telefon înainte de a ajunge la ieșire. Metodele de plată efectiv disponibile și procesatorul de plăți se stabilesc pentru fiecare proiect, împreună cu beneficiarul.",
      "Fiecare plată este legată de o sesiune de parcare și apare în rapoartele operatorului, indiferent de canalul pe care a fost făcută. Validările oferite de comercianți sau de alte părți pot reduce ori acoperi tariful, după regulile definite în sistem.",
    ],
    flow: {
      title: "De la tarif la confirmare",
      steps: [
        {
          title: "Identificarea sesiunii",
          text: "Șoferul scanează tichetul ori codul QR sau introduce numărul de înmatriculare.",
          icon: "ticket",
        },
        {
          title: "Calculul tarifului",
          text: "Sistemul aplică tariful în vigoare și eventualele validări sau reduceri.",
          icon: "server",
        },
        {
          title: "Plata",
          text: "Suma se achită prin metoda aleasă, dintre cele disponibile în configurația parcării.",
          icon: "card",
        },
        {
          title: "Confirmarea",
          text: "Plata este înregistrată pe sesiune și devine vizibilă în software-ul de management.",
          icon: "check",
        },
        {
          title: "Ieșirea",
          text: "La ieșire, sistemul recunoaște sesiunea achitată și deschide bariera.",
          icon: "barrier",
        },
      ],
    },
    features: [
      {
        title: "Stații de plată automate",
        text: "Amplasate în zonele pietonale ale parcării, permit plata înainte de întoarcerea la vehicul.",
      },
      {
        title: "Plată la ieșire",
        text: "Stațiile de ieșire pot fi echipate pentru plata cu cardul direct pe bandă, în funcție de configurație.",
      },
      {
        title: "Plată mobilă",
        text: "Șoferul poate plăti de pe telefon înainte de ieșire, dacă serviciul este inclus în proiect.",
      },
      {
        title: "Validări",
        text: "Comercianții, hotelurile sau alte gazde pot acorda reduceri prin validatoare ori printr-un portal web.",
      },
      {
        title: "Tarife flexibile",
        text: "Tarifele pe intervale, zile sau categorii de utilizatori se configurează din software.",
      },
      {
        title: "Casierie asistată",
        text: "Acolo unde se păstrează un punct cu personal, plata poate fi preluată cu echipamente portabile de taxare.",
      },
    ],
    benefits: [
      {
        title: "Mai multe opțiuni pentru șofer",
        text: "Fiecare utilizator alege canalul care îi este la îndemână, fără să depindă de un singur punct de plată.",
      },
      {
        title: "Evidență clară a încasărilor",
        text: "Plățile de pe toate canalele ajung în aceleași rapoarte, asociate sesiunilor de parcare.",
      },
      {
        title: "Mai puțin numerar de gestionat",
        text: "Plățile electronice și digitale pot reduce volumul de numerar manipulat în parcare.",
      },
      {
        title: "Mai puține blocaje la ieșire",
        text: "Plata făcută înainte de a ajunge la bandă scurtează interacțiunea de la ieșire.",
      },
    ],
    equipment: ["pay-station", "exit-terminal", "validator", "handheld", "reader"],
    equipmentNote,
    industries: ["retail", "airports", "hospitals", "hotels", "municipalities", "stations"],
    related: ["parcs", "digital", "software"],
    cta: {
      title: "Stabiliți canalele de plată potrivite",
      text: "Spuneți-ne cum plătesc astăzi utilizatorii parcării. Vă propunem o combinație de stații și canale digitale adaptată fluxurilor reale.",
    },
  },
  {
    id: "guidance",
    slug: "sisteme-ghidare-parcare",
    name: "Sisteme de ghidare în parcare",
    short:
      "Detecția ocupării pe locuri sau pe zone și semnalizare dinamică ce conduce șoferii către locurile libere.",
    metaTitle: "Sisteme de ghidare în parcare",
    metaDescription:
      "Sisteme de ghidare: senzori de ocupare pe loc sau pe zonă, panouri cu mesaje variabile și date de ocupare pentru operator.",
    hero: {
      eyebrow: "Ghidare",
      title: "Șoferii găsesc locul liber fără să îl caute",
      lead: "Senzorii detectează ocuparea, iar panourile dinamice arată unde sunt locuri disponibile, de la intrare până la aleea potrivită.",
    },
    overview: [
      "Un sistem de ghidare arată șoferilor unde există locuri libere înainte ca aceștia să înceapă să le caute. Senzorii detectează ocuparea la nivel de loc sau de zonă, iar panourile cu mesaje variabile afișează disponibilitatea și indică direcția, de la intrarea în parcare până la nivelul sau aleea potrivită.",
      "Detecția poate fi făcută individual, pe fiecare loc, sau prin numărarea vehiculelor care intră și ies dintr-o zonă. Alegerea depinde de structura parcării, de nivelul de detaliu dorit și de buget. Acolo unde se folosește detecția individuală, indicatoarele luminoase de deasupra locurilor pot semnala starea fiecărui loc.",
      "Datele de ocupare nu rămân doar pe panouri. Ele pot fi transmise către software-ul de management, unde operatorul urmărește gradul de încărcare pe zone și pe perioade și poate folosi aceste informații în deciziile privind tarifele, alocarea zonelor sau semnalizarea.",
    ],
    flow: {
      title: "De la senzor la panou",
      steps: [
        {
          title: "Detectarea ocupării",
          text: "Senzorii stabilesc dacă un loc este liber ori ocupat sau numără vehiculele dintr-o zonă.",
          icon: "sensor",
        },
        {
          title: "Centralizarea datelor",
          text: "Informațiile ajung în sistemul de ghidare, care actualizează numărul de locuri libere.",
          icon: "server",
        },
        {
          title: "Afișarea disponibilității",
          text: "Panourile dinamice arată locurile libere pe niveluri, zone și alei.",
          icon: "sign",
        },
        {
          title: "Orientarea șoferului",
          text: "Șoferul urmează indicațiile și ajunge direct într-o zonă cu locuri disponibile.",
          icon: "car",
        },
        {
          title: "Analiza ocupării",
          text: "Operatorul urmărește încărcarea parcării în timp și pe zone.",
          icon: "chart",
        },
      ],
    },
    features: [
      {
        title: "Detecție pe fiecare loc",
        text: "Senzorii individuali indică starea fiecărui loc de parcare.",
      },
      {
        title: "Numărare pe zone",
        text: "Pentru niveluri sau zone întregi, ocuparea poate fi calculată din intrări și ieșiri.",
      },
      {
        title: "Panouri cu mesaje variabile",
        text: "Afișează numărul de locuri libere și direcția, la intrare și în punctele de decizie de pe traseu.",
      },
      {
        title: "Indicatoare luminoase",
        text: "În configurațiile cu detecție individuală, semnalizarea de deasupra locurilor arată de la distanță unde există un loc liber.",
      },
      {
        title: "Categorii de locuri",
        text: "Locurile pentru persoane cu dizabilități, familii sau vehicule electrice pot fi evidențiate și urmărite separat.",
      },
      {
        title: "Date pentru software",
        text: "Ocuparea poate fi integrată în software-ul de management și, în funcție de proiect, transmisă către alte sisteme.",
      },
    ],
    benefits: [
      {
        title: "Mai puțin timp de căutare",
        text: "Șoferii sunt conduși către locurile disponibile, în loc să parcurgă parcarea la întâmplare.",
      },
      {
        title: "Circulație mai ordonată",
        text: "Traficul din interiorul parcării este distribuit către zonele cu locuri libere.",
      },
      {
        title: "Folosire echilibrată a zonelor",
        text: "Zonele mai puțin vizibile devin mai ușor de găsit atunci când sunt semnalizate cu locuri libere.",
      },
      {
        title: "Vizibilitate asupra ocupării",
        text: "Operatorul știe în orice moment cum este încărcată parcarea și poate urmări evoluția în timp.",
      },
    ],
    equipment: ["bay-sensor", "signage"],
    equipmentNote,
    industries: ["retail", "airports", "hospitals", "municipalities", "stations", "venues"],
    related: ["software", "smart-city", "ev"],
    cta: {
      title: "Alegeți nivelul de detecție potrivit",
      text: "Pe fiecare loc sau pe zone: analizăm structura parcării și vă propunem o soluție de ghidare adaptată.",
    },
  },
  {
    id: "software",
    slug: "software-management-parcari",
    name: "Software de management al parcărilor",
    short:
      "O singură interfață pentru monitorizare în timp real, tarife, abonamente, asistență de la distanță și rapoarte.",
    metaTitle: "Software de management al parcărilor",
    metaDescription:
      "Software de management pentru parcări: monitorizare în timp real, tarife, abonamente, asistență de la distanță, rapoarte și interfețe de integrare.",
    hero: {
      eyebrow: "Software",
      title: "Toată parcarea, într-o singură interfață",
      lead: "Benzile, plățile, ocuparea și starea echipamentelor sunt vizibile în timp real, iar tarifele și drepturile de acces se administrează din același loc.",
    },
    overview: [
      "Software-ul de management este locul în care se întâlnesc toate componentele parcării. Benzile, stațiile de plată, camerele, panourile și interfoanele raportează aici, iar operatorul vede în timp real tranzitele, tranzacțiile, gradul de ocupare și starea fiecărui echipament, fără să consulte mai multe aplicații separate.",
      "Din aceeași interfață se configurează tarifele, se administrează abonamentele și drepturile de acces și se oferă asistență șoferilor aflați pe bandă. Un operator poate prelua un apel de interfon, poate vedea imaginea de pe bandă și poate deschide bariera sau corecta un număr citit greșit.",
      "Datele pot fi urmărite în panouri de control și exportate pentru analiză. Prin interfețe de programare, software-ul poate fi conectat la alte sisteme, cum ar fi ghidarea sau plățile; integrările disponibile se confirmă pentru fiecare proiect, la fel ca modelul de implementare, în cloud sau pe infrastructură locală.",
    ],
    flow: {
      title: "Cum lucrează camera de control",
      steps: [
        {
          title: "Colectarea evenimentelor",
          text: "Echipamentele din parcare transmit tranzitele, plățile și starea lor către software.",
          icon: "server",
        },
        {
          title: "Monitorizare în timp real",
          text: "Operatorul urmărește benzile, imaginile video, ocuparea și eventualele alerte.",
          icon: "camera",
        },
        {
          title: "Asistență de la distanță",
          text: "La un apel de interfon, operatorul vede situația și poate acționa asupra benzii.",
          icon: "phone",
        },
        {
          title: "Administrarea regulilor",
          text: "Tarifele, abonamentele și drepturile de acces se actualizează din aceeași interfață.",
          icon: "ticket",
        },
        {
          title: "Raportare",
          text: "Panourile de control și exporturile arată evoluția încasărilor și a ocupării.",
          icon: "chart",
        },
      ],
    },
    features: [
      {
        title: "Monitorizare în timp real",
        text: "Benzile, afișajele, ocuparea, tranzacțiile și starea echipamentelor sunt urmărite într-un singur ecran.",
      },
      {
        title: "Intervenție de la distanță",
        text: "Operatorul poate răspunde la interfon, deschide o barieră sau corecta un număr de înmatriculare fără deplasare la bandă.",
      },
      {
        title: "Tarife configurabile de operator",
        text: "Structura tarifară se definește și se modifică din software, pe intervale, zone sau categorii.",
      },
      {
        title: "Abonamente și drepturi de acces",
        text: "Abonații și grupurile de utilizatori primesc reguli proprii de acces, valabilitate și tarifare.",
      },
      {
        title: "Panouri de control și export",
        text: "Indicatorii operaționali sunt afișați live, iar datele pot fi exportate pentru analiză.",
      },
      {
        title: "Interfețe de integrare",
        text: "Software-ul poate schimba date cu sisteme de ghidare, procesatori de plăți și alte aplicații, în funcție de proiect.",
      },
    ],
    benefits: [
      {
        title: "O singură imagine asupra parcării",
        text: "Informațiile despre acces, plăți și echipamente sunt reunite, nu împărțite între sisteme separate.",
      },
      {
        title: "Incidente tratate din camera de control",
        text: "Operatorul vede ce se întâmplă pe bandă și poate interveni direct, fără să trimită personal la fața locului.",
      },
      {
        title: "Autonomie în administrare",
        text: "Tarifele și drepturile de acces pot fi ajustate de echipa operatorului, din interfața de administrare.",
      },
      {
        title: "Decizii sprijinite de date",
        text: "Istoricul ocupării și al tranzacțiilor ajută la planificarea tarifelor, a personalului și a mentenanței.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "pay-station",
      "anpr-camera",
      "intercom",
      "signage",
    ],
    equipmentNote,
    industries: ["airports", "retail", "hospitals", "municipalities", "offices", "hotels"],
    related: ["cloud", "parcs", "guidance"],
    cta: {
      title: "Solicitați o demonstrație a software-ului",
      text: "Vă arătăm cum se urmăresc benzile, cum se configurează un tarif și cum arată rapoartele, pe un scenariu apropiat de parcarea dumneavoastră.",
    },
  },
  {
    id: "digital",
    slug: "rezervari-abonamente-digitale",
    name: "Rezervări și abonamente digitale",
    short:
      "Rezervare și plată în avans, abonamente administrate online și acces cu cod QR sau număr de înmatriculare.",
    metaTitle: "Rezervări și abonamente digitale pentru parcări",
    metaDescription:
      "Rezervări online, abonamente digitale, cont self-service, acces pentru oaspeți și validări web, recunoscute direct pe banda de acces.",
    hero: {
      eyebrow: "Servicii digitale",
      title: "Locul de parcare, rezervat înainte de sosire",
      lead: "Șoferii rezervă, plătesc și își administrează abonamentul online, iar la intrare sunt recunoscuți după cod QR sau după numărul de înmatriculare.",
    },
    overview: [
      "Serviciile digitale mută o parte din relația cu șoferul în afara parcării. Un loc poate fi rezervat și plătit dinainte, un abonament poate fi cumpărat și reînnoit online, iar accesul se face cu un credențial primit pe loc: un cod QR, un cod numeric sau numărul de înmatriculare.",
      "Pentru operator, aceste servicii înseamnă mai puține operațiuni la ghișeu și o imagine mai bună asupra cererii. Abonații își pot administra singuri contul, vehiculele și plățile, iar gazdele, precum hotelurile sau organizatorii de evenimente, pot emite acces pentru oaspeții lor, fără intervenția personalului parcării.",
      "Rezervările și abonamentele sunt recunoscute pe bandă de aceleași echipamente care tratează restul traficului, astfel încât parcarea nu are nevoie de un flux separat pentru utilizatorii digitali. Disponibilitatea portalurilor și a aplicațiilor, precum și canalele prin care sunt oferite, se stabilesc pentru fiecare proiect.",
    ],
    flow: {
      title: "De la rezervare la ieșire",
      steps: [
        {
          title: "Alegerea produsului",
          text: "Șoferul alege online o rezervare sau un abonament, pentru perioada dorită.",
          icon: "phone",
        },
        {
          title: "Plata și confirmarea",
          text: "După plată, primește un credențial digital: cod QR, cod numeric sau număr de înmatriculare înregistrat.",
          icon: "card",
        },
        {
          title: "Accesul în parcare",
          text: "La intrare, credențialul este recunoscut de stație sau de cameră, iar bariera se deschide.",
          icon: "qr",
        },
        {
          title: "Ieșirea",
          text: "La plecare, sistemul verifică perioada rezervată și aplică tariful în vigoare pentru eventualele depășiri.",
          icon: "barrier",
        },
        {
          title: "Administrarea contului",
          text: "Utilizatorul își poate consulta istoricul și își poate actualiza vehiculele sau abonamentul din cont.",
          icon: "check",
        },
      ],
    },
    features: [
      {
        title: "Platformă de rezervări",
        text: "Locurile pot fi rezervate și plătite în avans, cu un credențial emis la confirmare.",
      },
      {
        title: "Abonamente digitale",
        text: "Abonamentele se cumpără și se reînnoiesc online, fără emiterea unui card fizic, în funcție de configurație.",
      },
      {
        title: "Cont self-service",
        text: "Utilizatorii își administrează datele, vehiculele și plățile fără să apeleze la personalul parcării.",
      },
      {
        title: "Acces pentru oaspeți",
        text: "Hotelurile, organizatorii de evenimente sau companiile pot emite acces pentru vizitatorii lor.",
      },
      {
        title: "Validări web",
        text: "Comercianții pot acorda reduceri sau gratuități dintr-un portal web, direct pe sesiunea clientului.",
      },
      {
        title: "Plată mobilă înainte de ieșire",
        text: "Vizitatorii ocazionali pot plăti de pe telefon, fără să treacă pe la stația de plată.",
      },
    ],
    benefits: [
      {
        title: "Mai puține operațiuni la ghișeu",
        text: "Emiterea și reînnoirea abonamentelor se mută online, în sarcina utilizatorului.",
      },
      {
        title: "Cerere mai ușor de anticipat",
        text: "Rezervările arată din timp câte vehicule sunt așteptate într-un anumit interval.",
      },
      {
        title: "Acces fără oprire la ghișeu",
        text: "Utilizatorul sosește cu un credențial deja valid și este recunoscut direct pe bandă.",
      },
      {
        title: "Relație directă cu utilizatorii",
        text: "Contul digital oferă un canal de comunicare cu abonații și cu clienții recurenți.",
      },
    ],
    equipment: ["entry-terminal", "exit-terminal", "barrier", "anpr-camera", "reader", "validator"],
    equipmentNote,
    industries: ["airports", "hotels", "venues", "offices", "residential", "stations"],
    related: ["ticketless", "payments", "anpr"],
    cta: {
      title: "Adăugați servicii digitale parcării",
      text: "Discutăm ce servicii au sens pentru utilizatorii dumneavoastră: rezervări, abonamente, acces pentru oaspeți sau validări.",
    },
  },
  {
    id: "ev",
    slug: "integrare-statii-incarcare-ev",
    name: "Integrarea stațiilor de încărcare EV",
    short:
      "Locurile de încărcare, administrate împreună cu restul parcării: ghidare, reguli de acces, tarife și raportare.",
    metaTitle: "Integrarea stațiilor de încărcare EV în parcări",
    metaDescription:
      "Locuri de încărcare pentru vehicule electrice integrate în sistemul parcării: ghidare, detecția ocupării, reguli de acces și raportare comună.",
    hero: {
      eyebrow: "Încărcare EV",
      title: "Locurile de încărcare, parte din sistemul parcării",
      lead: "Stațiile de încărcare sunt semnalizate, ușor de găsit și administrate în aceeași logică de acces, ghidare și raportare ca restul locurilor.",
    },
    overview: [
      "Locurile cu stații de încărcare sunt o parte tot mai importantă a unei parcări, dar funcționează adesea separat de restul sistemului. Integrarea urmărește ca aceste locuri să fie vizibile, ușor de găsit și administrate împreună cu celelalte, în aceeași logică de acces, ghidare și raportare.",
      "În funcție de echipamentele alese și de operatorul stațiilor, integrarea poate acoperi mai multe niveluri: semnalizarea locurilor de încărcare libere, evidențierea lor în sistemul de ghidare, reguli de acces și tarife dedicate sau schimbul de date cu platforma de încărcare. Nivelul posibil se confirmă pentru fiecare proiect.",
      "Pentru operator, obiectivul este o administrare coerentă: locurile de încărcare să fie folosite de vehiculele care au nevoie de ele, iar datele despre ocupare să fie disponibile alături de cele ale parcării. Dimensionarea electrică și alegerea stațiilor fac obiectul unui proiect de specialitate.",
    ],
    flow: {
      title: "Parcursul unui vehicul electric",
      steps: [
        {
          title: "Sosirea în parcare",
          text: "Vehiculul intră ca orice alt utilizator, cu tichet, credențial digital sau număr de înmatriculare.",
          icon: "car",
        },
        {
          title: "Ghidarea către stații",
          text: "Panourile indică zona de încărcare și, unde există detecție, numărul de locuri libere.",
          icon: "sign",
        },
        {
          title: "Ocuparea locului",
          text: "Senzorul înregistrează ocuparea locului de încărcare și actualizează disponibilitatea.",
          icon: "sensor",
        },
        {
          title: "Încărcarea",
          text: "Șoferul pornește sesiunea de încărcare prin metoda pusă la dispoziție de operatorul stației.",
          icon: "plug",
        },
        {
          title: "Plecarea",
          text: "Parcarea se achită prin canalele obișnuite; modul de taxare a încărcării depinde de integrarea aleasă.",
          icon: "check",
        },
      ],
    },
    features: [
      {
        title: "Locuri EV în sistemul de ghidare",
        text: "Locurile de încărcare pot fi afișate ca o categorie separată pe panourile dinamice.",
      },
      {
        title: "Detecția ocupării",
        text: "Senzorii arată dacă un loc de încărcare este liber sau ocupat, la fel ca pentru celelalte locuri.",
      },
      {
        title: "Reguli de acces dedicate",
        text: "Zonele de încărcare pot avea reguli proprii de acces, definite în software-ul de management.",
      },
      {
        title: "Tarife diferențiate",
        text: "Staționarea pe locurile de încărcare poate avea un tarif propriu, în funcție de politica operatorului.",
      },
      {
        title: "Schimb de date",
        text: "Acolo unde platforma de încărcare oferă interfețe, datele pot fi corelate cu cele ale parcării.",
      },
      {
        title: "Raportare comună",
        text: "Ocuparea locurilor de încărcare poate fi urmărită alături de restul indicatorilor parcării.",
      },
    ],
    benefits: [
      {
        title: "Locuri de încărcare ușor de găsit",
        text: "Șoferii vehiculelor electrice sunt conduși către stații, fără să le caute prin parcare.",
      },
      {
        title: "Folosire corectă a locurilor",
        text: "Semnalizarea și regulile dedicate ajută ca locurile de încărcare să rămână la dispoziția vehiculelor electrice.",
      },
      {
        title: "Administrare unitară",
        text: "Operatorul urmărește locurile de încărcare în aceleași instrumente ca restul parcării.",
      },
      {
        title: "Bază pentru extindere",
        text: "Datele despre ocupare arată cum sunt folosite stațiile și sprijină deciziile privind adăugarea altora.",
      },
    ],
    equipment: ["ev-charger", "bay-sensor", "signage", "anpr-camera"],
    equipmentNote,
    industries: ["retail", "offices", "hotels", "residential", "airports", "municipalities"],
    related: ["guidance", "payments", "software"],
    cta: {
      title: "Integrați încărcarea în parcarea dumneavoastră",
      text: "Spuneți-ne ce stații aveți sau plănuiți. Analizăm ce nivel de integrare este posibil și ce presupune.",
    },
  },
  {
    id: "smart-city",
    slug: "parcare-smart-city",
    name: "Parcare Smart City",
    short:
      "Parcările publice ale unui oraș, conectate: informare dinamică, plăți digitale și date comune pentru administrație.",
    metaTitle: "Parcare Smart City pentru administrații publice",
    metaDescription:
      "Parcări publice conectate: administrare multi-site, informare dinamică, abonamente pentru rezidenți, plăți digitale și date pentru mobilitatea urbană.",
    hero: {
      eyebrow: "Smart City",
      title: "Parcările orașului, văzute împreună",
      lead: "Parcările publice devin o rețea: șoferii află din stradă unde sunt locuri libere, iar administrația are date comune despre ocupare și încasări.",
    },
    overview: [
      "Parcarea este una dintre componentele mobilității urbane care ridică cele mai multe întrebări: unde sunt locuri libere, cât costă, cine are drept de acces. O abordare smart city leagă parcările publice, de la structuri cu barieră la parcaje de tip park and ride, într-o imagine comună pentru administrație și pentru șoferi.",
      "Tehnic, aceasta înseamnă parcări conectate la un software de management comun, detecția ocupării, panouri care direcționează șoferii din stradă către parcările cu locuri libere și canale digitale pentru plată și abonamente. Prin interfețe de date, informațiile pot fi puse la dispoziția altor sisteme ale orașului, în funcție de proiect.",
      "Fiecare oraș are propriile reglementări, politici tarifare și sisteme existente. De aceea, arhitectura se definește împreună cu administrația, pornind de la obiectivele de mobilitate și de la infrastructura deja instalată, iar regulile privind controlul staționării și prelucrarea datelor urmează legislația aplicabilă.",
    ],
    flow: {
      title: "De la stradă la locul de parcare",
      steps: [
        {
          title: "Informarea șoferului",
          text: "Panourile de pe arterele de acces arată parcările cu locuri libere.",
          icon: "sign",
        },
        {
          title: "Accesul în parcare",
          text: "Vehiculul este identificat la intrare, prin tichet, credențial digital sau număr de înmatriculare.",
          icon: "camera",
        },
        {
          title: "Plata",
          text: "Șoferul plătește la stația de plată sau printr-un canal digital, în funcție de configurație.",
          icon: "phone",
        },
        {
          title: "Centralizarea datelor",
          text: "Ocuparea și tranzacțiile din toate parcările ajung în aceeași platformă de management.",
          icon: "cloud",
        },
        {
          title: "Analiză și planificare",
          text: "Administrația urmărește gradul de utilizare și își fundamentează deciziile privind tarifele și capacitatea.",
          icon: "chart",
        },
      ],
    },
    features: [
      {
        title: "Administrare multi-site",
        text: "Mai multe parcări sunt urmărite și configurate dintr-o singură platformă, cu date separate pe locații.",
      },
      {
        title: "Informare dinamică",
        text: "Panourile cu mesaje variabile afișează disponibilitatea parcărilor și direcția de urmat.",
      },
      {
        title: "Abonamente pentru rezidenți",
        text: "Rezidenții și alte categorii pot primi drepturi de acces și tarife proprii, administrate digital.",
      },
      {
        title: "Plăți digitale",
        text: "Pe lângă stațiile de plată, șoferii pot folosi canale mobile, în funcție de configurația proiectului.",
      },
      {
        title: "Interfețe de date",
        text: "Datele de ocupare pot fi transmise către alte aplicații ale orașului, prin interfețe de programare.",
      },
      {
        title: "Echipamente portabile",
        text: "Personalul din teren poate folosi dispozitive portabile pentru operațiuni de taxare, în funcție de configurație.",
      },
    ],
    benefits: [
      {
        title: "Mai puțin trafic de căutare",
        text: "Șoferii informați din timp merg direct către o parcare cu locuri libere.",
      },
      {
        title: "Imagine comună asupra parcărilor",
        text: "Administrația vede ocuparea și încasările tuturor locațiilor în același loc.",
      },
      {
        title: "Politici tarifare mai ușor de aplicat",
        text: "Tarifele și categoriile de utilizatori se administrează central și se pot adapta pe zone.",
      },
      {
        title: "Date pentru planificarea mobilității",
        text: "Istoricul utilizării sprijină deciziile privind capacitatea, tarifele și legătura cu transportul public.",
      },
    ],
    equipment: ["signage", "anpr-camera", "bay-sensor", "pay-station", "barrier", "handheld"],
    equipmentNote,
    industries: ["municipalities", "stations", "tourism", "venues", "universities"],
    related: ["guidance", "cloud", "digital"],
    cta: {
      title: "Discutați strategia de parcare a orașului",
      text: "Pornim de la parcările existente și de la obiectivele de mobilitate, apoi definim împreună etapele de implementare.",
    },
  },
  {
    id: "logistics",
    slug: "parcare-logistica",
    name: "Parcare pentru logistică",
    short:
      "Controlul accesului pentru camioane și flote: identificare la poartă, zone dedicate și evidența staționării.",
    metaTitle: "Sisteme de parcare și acces pentru logistică",
    metaDescription:
      "Control acces pentru parcuri logistice și terminale: recunoașterea numerelor la poartă, liste de vehicule așteptate și evidența staționării.",
    hero: {
      eyebrow: "Logistică",
      title: "Poarta, parte din fluxul operațional",
      lead: "Camioanele sunt identificate la poartă, direcționate către zona potrivită și evidențiate pe toată durata staționării.",
    },
    overview: [
      "Într-un parc logistic sau la un terminal, parcarea nu este un serviciu pentru vizitatori, ci o parte a fluxului operațional. Camioanele trebuie identificate la poartă, direcționate către zona potrivită și evidențiate pe toată durata staționării, fără ca poarta să devină un punct de blocaj.",
      "Echipamentele de control al accesului, recunoașterea numerelor de înmatriculare și software-ul de management pot fi configurate pentru acest context: liste de vehicule așteptate, drepturi de acces pe zone, evidența orelor de intrare și de ieșire. Benzile și echipamentele se dimensionează pentru vehicule grele, în urma evaluării amplasamentului.",
      "Prin interfețe de programare, datele de acces pot fi corelate cu sistemele folosite deja de operatorul logistic, de exemplu pentru programarea sosirilor. Posibilitatea și nivelul acestor integrări depind de sistemele existente și se stabilesc pentru fiecare proiect, împreună cu echipa beneficiarului.",
    ],
    flow: {
      title: "De la poartă la zona alocată",
      steps: [
        {
          title: "Anunțarea sosirii",
          text: "Vehiculul așteptat este înregistrat dinainte în sistem, cu numărul de înmatriculare.",
          icon: "truck",
        },
        {
          title: "Identificarea la poartă",
          text: "Camera citește numărul, iar sistemul îl compară cu lista vehiculelor autorizate.",
          icon: "camera",
        },
        {
          title: "Accesul",
          text: "Bariera se deschide pentru vehiculele autorizate; celelalte cazuri sunt preluate prin interfon.",
          icon: "barrier",
        },
        {
          title: "Direcționarea",
          text: "Semnalizarea indică zona de așteptare sau de parcare alocată.",
          icon: "sign",
        },
        {
          title: "Ieșirea și evidența",
          text: "La plecare, sistemul închide sesiunea și păstrează orele de intrare și de ieșire.",
          icon: "server",
        },
      ],
    },
    features: [
      {
        title: "Recunoașterea numerelor la poartă",
        text: "Vehiculele sunt identificate după numărul de înmatriculare, fără ca șoferul să prezinte documente la barieră.",
      },
      {
        title: "Liste de vehicule așteptate",
        text: "Vehiculele anunțate pot fi introduse dinainte și recunoscute automat la sosire.",
      },
      {
        title: "Zone cu drepturi diferite",
        text: "Camioanele, angajații și vizitatorii pot avea accese, zone și reguli separate.",
      },
      {
        title: "Asistență prin interfon",
        text: "Șoferii neidentificați automat iau legătura cu un operator, care poate decide de la distanță.",
      },
      {
        title: "Evidența staționării",
        text: "Orele de intrare și de ieșire sunt păstrate pentru fiecare vehicul și pot fi exportate.",
      },
      {
        title: "Integrare cu sistemele operaționale",
        text: "Datele de acces pot fi transmise către aplicațiile operatorului logistic, în funcție de interfețele disponibile.",
      },
    ],
    benefits: [
      {
        title: "Mai puține operațiuni manuale la poartă",
        text: "Vehiculele cunoscute trec fără verificări repetate făcute de personal.",
      },
      {
        title: "Evidență clară a vehiculelor din incintă",
        text: "Operatorul știe ce vehicule se află în incintă și de când.",
      },
      {
        title: "Fluxuri separate",
        text: "Traficul greu, angajații și vizitatorii pot fi dirijați pe accese și în zone diferite.",
      },
      {
        title: "Date pentru planificare",
        text: "Istoricul sosirilor și al duratelor de staționare sprijină organizarea activității din incintă.",
      },
    ],
    equipment: [
      "anpr-camera",
      "barrier",
      "entry-terminal",
      "exit-terminal",
      "intercom",
      "reader",
      "signage",
    ],
    equipmentNote,
    industries: ["logistics", "airports", "stations"],
    related: ["anpr", "software", "cloud"],
    cta: {
      title: "Analizați fluxul de la poartă",
      text: "Descrieți-ne tipurile de vehicule, numărul de accese și sistemele folosite. Vă propunem o configurație adaptată incintei.",
    },
  },
  {
    id: "cloud",
    slug: "management-centralizat-cloud",
    name: "Management centralizat Cloud",
    short:
      "Mai multe parcări într-o singură platformă: monitorizare, configurare și rapoarte consolidate, cu date separate pe locații.",
    metaTitle: "Management centralizat în cloud pentru parcări",
    metaDescription:
      "Platformă centralizată pentru mai multe parcări: monitorizare unitară, configurare de la distanță, date separate pe locații și rapoarte consolidate.",
    hero: {
      eyebrow: "Cloud",
      title: "Toate parcările, într-o singură platformă",
      lead: "Operatorul urmărește și configurează toate locațiile din același loc, iar fiecare echipă vede doar datele care o privesc.",
    },
    overview: [
      "Atunci când un operator administrează mai multe parcări, fiecare cu propriul server și propriile rapoarte, imaginea de ansamblu se construiește greu. Managementul centralizat aduce toate locațiile într-o singură platformă, cu aceleași instrumente pentru monitorizare, configurare și raportare, indiferent unde se află parcarea.",
      "Datele fiecărei locații pot fi separate, astfel încât echipele locale, proprietarii sau partenerii să vadă doar ce îi privește, în timp ce operatorul păstrează vederea de ansamblu. Tarifele, abonamentele și drepturile de acces pot fi administrate central și aplicate pe una sau pe mai multe parcări.",
      "Modelul de implementare se stabilește pentru fiecare proiect: în cloud sau pe infrastructura locală a beneficiarului. Alegerea ține seama de cerințele de securitate, de conectivitatea amplasamentelor și de politicile IT ale organizației, iar integrările cu alte sisteme se confirmă în aceeași etapă.",
    ],
    flow: {
      title: "Cum se leagă locațiile",
      steps: [
        {
          title: "Conectarea parcărilor",
          text: "Echipamentele din fiecare locație sunt conectate la platforma centrală.",
          icon: "building",
        },
        {
          title: "Centralizarea datelor",
          text: "Tranzitele, plățile, ocuparea și starea echipamentelor ajung în aceeași platformă.",
          icon: "cloud",
        },
        {
          title: "Monitorizare unitară",
          text: "Operatorul urmărește toate locațiile și poate trece de la vederea de ansamblu la o bandă anume.",
          icon: "chart",
        },
        {
          title: "Administrare de la distanță",
          text: "Tarifele și drepturile de acces se configurează central și se aplică pe locațiile alese.",
          icon: "server",
        },
        {
          title: "Raportare consolidată",
          text: "Rapoartele pot fi generate pe o parcare, pe un grup de parcări sau pe întreaga rețea.",
          icon: "check",
        },
      ],
    },
    features: [
      {
        title: "Vedere multi-site",
        text: "Toate parcările sunt vizibile într-o singură interfață, cu indicatorii principali ai fiecărei locații.",
      },
      {
        title: "Segregarea datelor",
        text: "Datele fiecărei locații sunt separate, astfel încât fiecare echipă are acces doar la parcările sale.",
      },
      {
        title: "Asistență centralizată",
        text: "O singură cameră de control poate prelua apelurile de interfon și intervențiile pentru mai multe parcări.",
      },
      {
        title: "Configurare centrală",
        text: "Tarifele, abonamentele și drepturile de acces se definesc o dată și se aplică pe locațiile dorite.",
      },
      {
        title: "Rapoarte consolidate",
        text: "Încasările și ocuparea pot fi comparate între locații și exportate pentru analiză.",
      },
      {
        title: "Interfețe de integrare",
        text: "Platforma poate schimba date cu alte sisteme prin interfețe de programare, în funcție de proiect.",
      },
    ],
    benefits: [
      {
        title: "Imagine de ansamblu asupra rețelei",
        text: "Operatorul compară locațiile și observă rapid unde apar diferențe sau probleme.",
      },
      {
        title: "Mai puține deplasări între locații",
        text: "Monitorizarea și o parte din intervenții se fac de la distanță, dintr-un singur punct.",
      },
      {
        title: "Reguli aplicate unitar",
        text: "Aceleași politici tarifare și de acces pot fi folosite pe toate parcările, cu excepții acolo unde sunt necesare.",
      },
      {
        title: "Extindere treptată",
        text: "Locații noi pot fi adăugate în aceeași platformă, pe măsură ce rețeaua crește.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "pay-station",
      "anpr-camera",
      "intercom",
      "signage",
    ],
    equipmentNote,
    industries: ["municipalities", "airports", "retail", "hotels", "offices", "hospitals"],
    related: ["software", "smart-city", "parcs"],
    cta: {
      title: "Aduceți parcările într-o singură platformă",
      text: "Spuneți-ne câte locații administrați și ce sisteme folosesc. Stabilim împreună modelul de implementare și etapele de conectare.",
    },
  },
];
