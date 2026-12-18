import type { Industry } from "../types";

export const industries: Industry[] = [
  {
    id: "airports",
    slug: "aeroporturi",
    name: "Aeroporturi și mobilitate intermodală",
    short:
      "Parcări pe durată scurtă, medie și lungă, cu rezervare în avans și ghidare către zona potrivită fiecărui pasager.",
    metaTitle: "Sisteme de parcare pentru aeroporturi",
    metaDescription:
      "Parcare inteligentă pentru aeroporturi: zone pe durată, rezervare în avans, recunoașterea numerelor și monitorizarea centralizată a mai multor parcări.",
    hero: {
      eyebrow: "Aeroporturi",
      title: "Parcarea, primul pas al călătoriei",
      lead: "Pasagerul trebuie să ajungă de la drumul de acces la terminal fără ezitări. Zonele pe durată, rezervarea în avans și ghidarea clară transformă parcarea într-o etapă previzibilă a drumului.",
    },
    context: [
      "Un aeroport operează, de regulă, mai multe parcări cu roluri diferite: zona de debarcare rapidă din fața terminalului, parcarea pe termen scurt pentru însoțitori, parcarea pe termen lung pentru pasageri și locurile rezervate angajaților, companiilor de închirieri și operatorilor de transport. Fiecare are propriul tarif, propriile reguli și propriul ritm.",
      "Vârfurile urmează programul de zboruri, nu orele clasice de trafic, iar sezonul de vacanță schimbă complet gradul de ocupare. Pasagerii ajung grăbiți, adesea pentru prima dată, cu bagaje și cu timp limitat. Orice blocaj la intrare sau la ieșire se propagă rapid către drumurile de acces și către terminal.",
    ],
    challenges: [
      {
        title: "Zone cu durate diferite",
        text: "Debarcarea rapidă, staționarea scurtă și parcarea pe termen lung cer tarife și limite de timp separate, aplicate consecvent pe aceeași platformă.",
      },
      {
        title: "Vârfuri legate de zboruri",
        text: "Sosirile și plecările grupate produc valuri de vehicule greu de absorbit cu benzi care depind de tichete și de plata la ieșire.",
      },
      {
        title: "Șoferi nefamiliarizați cu locul",
        text: "Mulți pasageri folosesc parcarea rar și au nevoie de indicații clare către zona potrivită și către locurile disponibile.",
      },
      {
        title: "Utilizatori cu drepturi diferite",
        text: "Angajații, echipajele, firmele de închirieri și transportatorii au nevoie de acces diferențiat, fără a încetini benzile publice.",
      },
    ],
    approach: [
      {
        title: "Rezervare în avans",
        text: "Pasagerul își poate rezerva locul înainte de plecare și primește o credențială digitală, cod QR sau număr de înmatriculare, recunoscută la intrare.",
      },
      {
        title: "Intrare fără tichet",
        text: "Recunoașterea numerelor de înmatriculare poate asocia vehiculul cu rezervarea sau cu abonamentul, astfel încât bariera se deschide fără oprire la terminal.",
      },
      {
        title: "Ghidare pe zone și niveluri",
        text: "Panourile cu mesaje variabile și senzorii de loc afișează disponibilitatea pe zone și niveluri, direcționând șoferii înainte să ajungă la intrare.",
      },
      {
        title: "Monitorizare centralizată",
        text: "Software-ul de management reunește toate parcările într-o singură interfață: ocupare, tranzacții, starea echipamentelor și asistență de la distanță prin interfon.",
      },
    ],
    solutions: ["digital", "anpr", "guidance", "parcs", "payments", "software"],
    highlights: [
      "Rezervare în avans",
      "Zone pe durată",
      "Ghidare pe niveluri",
      "Operare multi-parcare",
    ],
    cta: {
      title: "Planificați parcarea aeroportului pe zone și fluxuri",
      text: "Descrieți-ne structura parcărilor și categoriile de utilizatori. Revenim cu o propunere de arhitectură adaptată fluxurilor dumneavoastră.",
    },
  },
  {
    id: "retail",
    slug: "centre-comerciale",
    name: "Centre comerciale",
    short:
      "Acces fluid pentru vizitatori, validări oferite de comercianți și ghidare către locurile libere în zilele aglomerate.",
    metaTitle: "Sisteme de parcare pentru centre comerciale",
    metaDescription:
      "Parcare inteligentă pentru centre comerciale: intrare fără tichet, validări de la comercianți, plăți flexibile și ghidare către locurile libere.",
    hero: {
      eyebrow: "Centre comerciale",
      title: "Vizita începe și se încheie în parcare",
      lead: "Parcarea este primul și ultimul contact al clientului cu centrul comercial. Un acces fără opriri inutile și o plată simplă susțin experiența de cumpărături, în loc să o întrerupă.",
    },
    context: [
      "Parcarea unui centru comercial primește zilnic un număr mare de vizite scurte, cu rotație ridicată a locurilor. Pe lângă clienți, aceeași infrastructură deservește angajații magazinelor, furnizorii, curierii și, uneori, abonați din birourile sau locuințele învecinate. Fiecare categorie are alt program și alte drepturi de acces.",
      "Aglomerația se concentrează seara, în weekend și în perioadele de reduceri sau de sărbători, când găsirea unui loc devine principala sursă de nemulțumire. Politica tarifară este adesea legată de comportamentul de cumpărare: perioade gratuite, reduceri condiționate de achiziții sau tarife diferențiate pe zone și intervale orare.",
    ],
    challenges: [
      {
        title: "Cozi în orele de vârf",
        text: "Eliberarea tichetelor la intrare și plata la ieșire încetinesc benzile exact atunci când fluxul de vizitatori este cel mai mare.",
      },
      {
        title: "Căutarea unui loc liber",
        text: "Fără informații despre ocupare, șoferii circulă între niveluri, cresc traficul intern și ocupă inegal zonele parcării.",
      },
      {
        title: "Reduceri legate de cumpărături",
        text: "Gratuitățile și reducerile acordate de magazine sunt greu de gestionat cu ștampile sau tichete de hârtie și greu de reconciliat ulterior.",
      },
      {
        title: "Angajați și clienți laolaltă",
        text: "Personalul magazinelor poate ocupa locurile cele mai apropiate de intrări dacă accesul nu este separat pe zone sau intervale.",
      },
    ],
    approach: [
      {
        title: "Intrare și ieșire fără tichet",
        text: "Numărul de înmatriculare poate deveni credențiala vizitei: camera îl citește la intrare, iar plata se asociază aceluiași număr înainte de ieșire.",
      },
      {
        title: "Validări de la comercianți",
        text: "Magazinele pot acorda reduceri sau timp gratuit printr-un portal web ori prin validatoare, iar operatorul vede cine a acordat fiecare validare.",
      },
      {
        title: "Ghidare până la loc",
        text: "Senzorii de loc și panourile de la capătul culoarelor arată unde există locuri libere, inclusiv cele pentru familii sau pentru persoane cu dizabilități.",
      },
      {
        title: "Plată pe mai multe canale",
        text: "Stații de plată automate, plată cu cardul direct la ieșire sau plată de pe telefon înainte de întoarcerea la mașină, în funcție de configurația aleasă.",
      },
    ],
    solutions: ["ticketless", "guidance", "digital", "payments", "anpr", "ev"],
    highlights: [
      "Validări de la comercianți",
      "Ghidare până la loc",
      "Intrare fără tichet",
      "Plată de pe telefon",
    ],
    cta: {
      title: "Discutăm despre parcarea centrului dumneavoastră comercial",
      text: "Spuneți-ne câte accese, niveluri și categorii de utilizatori aveți. Vă arătăm cum pot lucra împreună accesul, validările, plata și ghidarea.",
    },
  },
  {
    id: "hotels",
    slug: "hoteluri",
    name: "Hoteluri",
    short:
      "Acces la parcare legat de durata sejurului, emis de recepție, cu separare clară între oaspeți, vizitatori și personal.",
    metaTitle: "Sisteme de parcare pentru hoteluri",
    metaDescription:
      "Parcare inteligentă pentru hoteluri: acces pentru oaspeți valabil pe durata sejurului, intrări și ieșiri repetate, zone separate pentru vizitatori.",
    hero: {
      eyebrow: "Hoteluri",
      title: "Parcarea, parte a sejurului",
      lead: "Oaspetele primește dreptul de acces odată cu camera, iar acesta încetează la plecare. Recepția gestionează parcarea din aceeași interfață, fără cartele de recuperat și fără calcule manuale.",
    },
    context: [
      "Parcarea unui hotel are, de obicei, o capacitate redusă și este împărțită între oaspeții cazați, participanții la conferințe, clienții restaurantului sau ai centrului spa și angajați. Oaspeții intră și ies de mai multe ori pe zi, iar dreptul lor de acces trebuie să înceapă la check-in și să se încheie la check-out.",
      "Sosirile se grupează după-amiaza, plecările dimineața, iar evenimentele aduc într-un interval scurt mulți vizitatori care nu sunt cazați. În hotelurile urbane, locurile sunt frecvent vizate de șoferi fără legătură cu hotelul. Personalul de la recepție nu ar trebui să devină, în practică, operator de parcare.",
    ],
    challenges: [
      {
        title: "Acces legat de sejur",
        text: "Dreptul de parcare trebuie să acopere exact perioada cazării, cu intrări și ieșiri repetate, și să expire automat la plecare.",
      },
      {
        title: "Capacitate limitată",
        text: "Cu puține locuri disponibile, ocuparea de către vehicule neautorizate îi afectează direct pe oaspeții care au rezervat parcarea.",
      },
      {
        title: "Evenimente și vizitatori ocazionali",
        text: "Conferințele și recepțiile aduc vizitatori de câteva ore, cu alte reguli de acces și de tarifare decât oaspeții cazați.",
      },
      {
        title: "Sarcini suplimentare la recepție",
        text: "Emiterea manuală a cartelelor, validarea tichetelor și rezolvarea excepțiilor consumă timpul echipei de la recepție.",
      },
    ],
    approach: [
      {
        title: "Acces pentru oaspeți",
        text: "Recepția poate emite o credențială digitală, cod QR sau număr de înmatriculare, valabilă pe durata sejurului, cu intrări și ieșiri multiple.",
      },
      {
        title: "Recunoașterea numărului",
        text: "După înregistrarea vehiculului, camera citește numărul de înmatriculare la fiecare trecere, iar oaspetele nu mai are nevoie de cartelă sau de tichet.",
      },
      {
        title: "Reguli separate pentru evenimente",
        text: "Participanții la evenimente pot primi invitații cu acces limitat în timp sau validări care aplică tariful convenit cu organizatorul.",
      },
      {
        title: "Integrare cu sistemele hotelului",
        text: "Printr-un API deschis, software-ul de parcare poate fi conectat la sistemul de gestiune hotelieră; integrările concrete se confirmă la nivel de proiect.",
      },
    ],
    solutions: ["digital", "anpr", "ticketless", "parcs", "payments", "ev"],
    highlights: [
      "Acces pe durata sejurului",
      "Intrări și ieșiri multiple",
      "Invitații pentru evenimente",
    ],
    cta: {
      title: "Legați parcarea de fluxul de cazare",
      text: "Spuneți-ne cum lucrează recepția și ce tipuri de vizitatori primiți. Vă propunem un mod de operare potrivit capacității hotelului.",
    },
  },
  {
    id: "offices",
    slug: "cladiri-de-birouri",
    name: "Clădiri de birouri",
    short:
      "Locuri alocate pe chiriași, acces pentru angajați și vizitatori anunțați, cu date reale despre folosirea parcării.",
    metaTitle: "Sisteme de parcare pentru clădiri de birouri",
    metaDescription:
      "Parcare inteligentă pentru clădiri de birouri: alocări pe chiriași, abonamente digitale, acces pentru vizitatori și date de ocupare pentru administrator.",
    hero: {
      eyebrow: "Clădiri de birouri",
      title: "Fiecare loc, folosit de cine are nevoie de el",
      lead: "Într-o clădire de birouri, parcarea este o resursă contractuală. Alocările pe chiriași, accesul fără oprire și datele de ocupare îl ajută pe administrator să o gestioneze cu precizie.",
    },
    context: [
      "Într-o clădire de birouri, locurile de parcare sunt o resursă contractuală: fiecare chiriaș are o cotă, iar administratorul trebuie să o respecte și să o poată demonstra. Utilizatorii sunt în mare parte recurenți, angajați cu abonament, la care se adaugă vizitatori, furnizori, curieri și echipe de mentenanță.",
      "Fluxul este puternic direcțional: intrări concentrate dimineața, ieșiri după-amiaza. Munca hibridă face ca multe locuri nominale să rămână goale în anumite zile, în timp ce alți angajați nu au unde parca. În clădirile cu funcțiuni mixte, aceeași parcare poate primi public seara și în weekend.",
    ],
    challenges: [
      {
        title: "Cote pe chiriași",
        text: "Numărul de locuri al fiecărei companii trebuie urmărit și limitat, fără ca administratorul să numere manual vehiculele.",
      },
      {
        title: "Locuri nominale neocupate",
        text: "În regim hibrid, locurile atribuite unei singure persoane rămân nefolosite în zilele în care aceasta lucrează de acasă.",
      },
      {
        title: "Vizitatori și furnizori",
        text: "Accesul persoanelor anunțate presupune adesea telefoane la recepție, liste pe hârtie și așteptare la barieră.",
      },
      {
        title: "Vârful de dimineață",
        text: "Intrările se concentrează într-un interval scurt, iar orice identificare lentă produce coadă până în stradă.",
      },
    ],
    approach: [
      {
        title: "Abonamente și grupuri",
        text: "Software-ul de management definește grupuri pe chiriași, cu un număr maxim de vehicule prezente simultan și cu drepturi pe zone, zile și intervale orare.",
      },
      {
        title: "Identificare fără oprire",
        text: "Recunoașterea numerelor de înmatriculare sau cititoarele de proximitate deschid bariera pentru abonați, fără tichet și fără coborârea geamului.",
      },
      {
        title: "Vizitatori preînregistrați",
        text: "Gazda poate trimite vizitatorului o invitație digitală valabilă într-un interval stabilit, iar accesul este înregistrat pe compania care l-a invitat.",
      },
      {
        title: "Rapoarte pentru administrator",
        text: "Datele de ocupare pe chiriaș și pe interval arată cum sunt folosite efectiv locurile și susțin deciziile de realocare sau de partajare.",
      },
    ],
    solutions: ["anpr", "digital", "software", "ticketless", "ev", "guidance"],
    highlights: [
      "Cote pe chiriași",
      "Vizitatori preînregistrați",
      "Abonamente digitale",
      "Rapoarte de ocupare",
    ],
    cta: {
      title: "Aflați cum este folosită, de fapt, parcarea clădirii",
      text: "Descrieți-ne structura chiriașilor și modul actual de alocare. Vă propunem o configurație de acces și raportare pentru clădirea dumneavoastră.",
    },
  },
  {
    id: "residential",
    slug: "complexe-rezidentiale",
    name: "Complexe rezidențiale",
    short:
      "Acces sigur pentru rezidenți, invitați anunțați din timp și protejarea locurilor private față de vehiculele neautorizate.",
    metaTitle: "Sisteme de parcare pentru complexe rezidențiale",
    metaDescription:
      "Parcare inteligentă pentru complexe rezidențiale: acces pe baza numărului de înmatriculare, invitații temporare, asistență de la distanță, încărcare EV.",
    hero: {
      eyebrow: "Complexe rezidențiale",
      title: "Acces comod pentru rezidenți, control pentru administrator",
      lead: "Cine locuiește în complex intră fără efort. Cine nu are drept de acces rămâne în afara barierei. Administratorul acordă și retrage drepturi din software, nu prin telecomenzi.",
    },
    context: [
      "Într-un ansamblu rezidențial, parcarea funcționează permanent, de regulă fără personal la fața locului. Locurile sunt deținute sau închiriate nominal, iar utilizatorii se schimbă rar: rezidenți, membri ai familiei și chiriași. Lor li se adaugă invitații, curierii, firmele de servicii și, la nevoie, vehiculele de intervenție.",
      "Principala constrângere este siguranța: accesul trebuie să fie comod pentru cei care locuiesc acolo și închis pentru ceilalți. Telecomenzile și cartelele se pierd, se copiază sau rămân la foștii chiriași. Când complexul include spații comerciale la parter, clienții acestora au nevoie de o zonă separată, cu reguli proprii.",
    ],
    challenges: [
      {
        title: "Credențiale greu de controlat",
        text: "Telecomenzile și cartelele circulă între persoane, iar retragerea accesului la schimbarea chiriașului depinde de returnarea lor fizică.",
      },
      {
        title: "Invitați și livrări",
        text: "Fără o procedură simplă, rezidenții coboară să deschidă bariera sau lasă accesul liber, ceea ce anulează controlul.",
      },
      {
        title: "Locuri private ocupate",
        text: "Vehiculele care intră în urma altui automobil sau rămân peste perioada permisă ocupă locuri care aparțin altcuiva.",
      },
      {
        title: "Operare fără personal",
        text: "Defecțiunile și situațiile neprevăzute trebuie rezolvate de la distanță, la orice oră, fără un operator prezent.",
      },
    ],
    approach: [
      {
        title: "Numărul de înmatriculare, cheie de acces",
        text: "Vehiculele rezidenților sunt înregistrate în sistem, iar camera le recunoaște la intrare și la ieșire. Un drept retras din software încetează să mai fie valabil.",
      },
      {
        title: "Acces temporar pentru invitați",
        text: "Acolo unde portalul este disponibil, rezidentul poate genera dintr-un cont self-service o invitație cu valabilitate limitată pentru oaspeți sau firme de servicii.",
      },
      {
        title: "Asistență de la distanță",
        text: "Interfonul de la bandă leagă șoferul de un operator sau de administrator, care poate verifica situația și deschide bariera de la distanță.",
      },
      {
        title: "Încărcare pentru vehicule electrice",
        text: "Stațiile de încărcare pot fi integrate în aceeași platformă, astfel încât accesul la ele și utilizarea lor să fie urmărite pe fiecare rezident.",
      },
    ],
    solutions: ["anpr", "digital", "parcs", "ev", "cloud"],
    highlights: [
      "Acces pentru rezidenți",
      "Invitații temporare",
      "Operare fără personal",
      "Încărcare EV",
    ],
    cta: {
      title: "Pregătiți parcarea complexului pentru operare fără personal",
      text: "Spuneți-ne câte accese și câte locuri are ansamblul și cum sunt alocate. Vă propunem o soluție de acces potrivită pentru rezidenți și administrator.",
    },
  },
  {
    id: "hospitals",
    slug: "spitale",
    name: "Spitale",
    short:
      "Fluxuri separate pentru pacienți, vizitatori și personal, cu accesul vehiculelor de urgență păstrat liber în orice moment.",
    metaTitle: "Sisteme de parcare pentru spitale",
    metaDescription:
      "Parcare inteligentă pentru spitale: zone separate pentru personal, pacienți și vizitatori, tarife cu excepții și căi de urgență menținute libere.",
    hero: {
      eyebrow: "Spitale",
      title: "Parcare previzibilă într-un loc unde timpul contează",
      lead: "Cei care ajung la spital sunt adesea sub presiune. Sistemul de parcare trebuie să fie ușor de înțeles, să separe fluxurile și să nu stea în calea urgențelor.",
    },
    context: [
      "Un spital funcționează fără întrerupere, iar parcarea lui primește simultan categorii foarte diferite: personal medical în ture, pacienți cu programare, pacienți care revin frecvent la tratament, aparținători, furnizori și servicii tehnice. Ambulanțele și vehiculele de intervenție au nevoie de trasee care nu pot fi blocate în nicio împrejurare.",
      "Schimburile de tură și intervalele de consultații produc vârfuri suprapuse. Mulți șoferi sunt vârstnici, stresați sau cu mobilitate redusă, deci interacțiunea cu echipamentele trebuie să fie minimă și clară. Tarifarea are o componentă socială: perioade de grație, scutiri și reduceri pentru anumite categorii de pacienți.",
    ],
    challenges: [
      {
        title: "Acces de urgență neobstrucționat",
        text: "Coada de la intrarea publică nu trebuie să ajungă pe traseul ambulanțelor, iar barierele nu pot întârzia un vehicul de intervenție.",
      },
      {
        title: "Locuri pentru personal",
        text: "Medicii și asistenții care intră în tură trebuie să găsească loc, indiferent de cât de aglomerată este zona vizitatorilor.",
      },
      {
        title: "Tarife cu excepții",
        text: "Pacienții cronici, persoanele cu dizabilități sau aparținătorii pot avea drepturi speciale, greu de aplicat corect prin proceduri manuale.",
      },
      {
        title: "Utilizatori vulnerabili",
        text: "Echipamentele complicate, tichetele pierdute și plata la un singur punct adaugă stres unei vizite deja dificile.",
      },
    ],
    approach: [
      {
        title: "Zone și benzi separate",
        text: "Personalul, publicul și vehiculele de urgență pot avea accese și zone distincte, cu reguli proprii, astfel încât fluxurile să nu se intersecteze.",
      },
      {
        title: "Prioritate pentru intervenții",
        text: "Vehiculele de urgență înregistrate pot fi recunoscute după numărul de înmatriculare, iar bariera benzii dedicate se deschide fără nicio acțiune a șoferului.",
      },
      {
        title: "Validări și scutiri",
        text: "Secțiile sau ghișeele pot aplica reduceri ori gratuități printr-un portal de validări, iar tarifele și perioadele de grație rămân configurabile de operator.",
      },
      {
        title: "Asistență la fiecare punct",
        text: "Interfonul de la terminale și de la stațiile de plată leagă utilizatorul de un operator care poate ajuta de la distanță, inclusiv prin corectarea unui număr citit greșit.",
      },
    ],
    solutions: ["parcs", "anpr", "digital", "payments", "guidance", "software"],
    highlights: [
      "Căi de urgență libere",
      "Zone pentru personal",
      "Validări pentru pacienți",
      "Asistență de la distanță",
    ],
    cta: {
      title: "Separați fluxurile din parcarea spitalului",
      text: "Descrieți-ne accesele, categoriile de utilizatori și regulile tarifare actuale. Vă propunem o organizare care păstrează libere traseele de urgență.",
    },
  },
  {
    id: "municipalities",
    slug: "municipalitati",
    name: "Municipalități",
    short:
      "Parcări publice, park & ride și zone rezidențiale administrate unitar, cu informații de ocupare disponibile în timp real.",
    metaTitle: "Sisteme de parcare pentru municipalități",
    metaDescription:
      "Parcare inteligentă pentru orașe: parcări publice și park & ride gestionate centralizat, date de ocupare în timp real și integrare cu mobilitatea urbană.",
    hero: {
      eyebrow: "Municipalități",
      title: "O politică de parcare care se poate măsura",
      lead: "Parcarea este un instrument de mobilitate urbană. O platformă comună pentru parcările publice oferă administrației date, control tarifar și informații utile pentru șoferi.",
    },
    context: [
      "O administrație locală gestionează un portofoliu eterogen: parcări supraetajate și subterane, platforme cu barieră, facilități park & ride la marginea orașului și zone cu abonamente pentru rezidenți. Utilizatorii sunt la fel de diverși, de la locuitori și navetiști la turiști și comercianți, iar așteptările lor sunt adesea contradictorii.",
      "Traficul generat de căutarea unui loc încarcă zona centrală în orele de vârf și în zilele cu evenimente. Tarifele sunt stabilite prin hotărâri publice și trebuie aplicate transparent. Echipamentele instalate în etape, de la furnizori diferiți, îngreunează o imagine de ansamblu, iar achizițiile publice cer soluții deschise și documentate.",
    ],
    challenges: [
      {
        title: "Parcări administrate separat",
        text: "Fiecare locație are propriul sistem și propriile rapoarte, astfel că administrația nu are o imagine unitară asupra ocupării și a veniturilor.",
      },
      {
        title: "Trafic de căutare",
        text: "Șoferii care nu știu unde există locuri libere circulă prin centru și amplifică aglomerația pe care parcările ar trebui să o reducă.",
      },
      {
        title: "Categorii multiple de utilizatori",
        text: "Rezidenții, navetiștii și vizitatorii ocazionali au nevoie de tarife și drepturi diferite, aplicate corect și ușor de explicat public.",
      },
      {
        title: "Transparență și audit",
        text: "Veniturile din parcare sunt bani publici, deci fiecare tranzacție și fiecare excepție trebuie să poată fi urmărită și justificată.",
      },
    ],
    approach: [
      {
        title: "Platformă pentru toate locațiile",
        text: "Un singur software de management reunește parcările orașului, cu date separate pe locație și cu drepturi de acces diferențiate pentru fiecare operator.",
      },
      {
        title: "Informare înainte de sosire",
        text: "Panourile cu mesaje variabile de pe arterele de acces afișează locurile disponibile și direcționează șoferii către parcările cu capacitate liberă.",
      },
      {
        title: "Date disponibile prin API",
        text: "Datele de ocupare pot fi puse la dispoziția aplicațiilor de mobilitate, a portalului orașului sau a centrului de management al traficului.",
      },
      {
        title: "Abonamente și plăți digitale",
        text: "Rezidenții și navetiștii își pot administra abonamentele online, iar vizitatorii pot plăti la stații automate, cu cardul sau de pe telefon.",
      },
    ],
    solutions: ["smart-city", "guidance", "software", "parcs", "payments", "digital"],
    highlights: [
      "Park & ride",
      "Platformă multi-locație",
      "Ocupare în timp real",
      "Date prin API",
    ],
    cta: {
      title: "Aduceți parcările orașului într-o singură imagine",
      text: "Spuneți-ne ce parcări administrați și ce sisteme există deja. Analizăm împreună cum pot fi integrate și ce date pot fi publicate.",
    },
  },
  {
    id: "universities",
    slug: "universitati",
    name: "Universități",
    short:
      "Acces pe categorii pentru studenți, cadre didactice și vizitatori, în campusuri cu mai multe parcări și program variabil.",
    metaTitle: "Sisteme de parcare pentru universități",
    metaDescription:
      "Parcare inteligentă pentru campusuri: permise digitale pe an universitar, zone pentru personal și studenți, acces pentru vizitatori, gestionare unitară.",
    hero: {
      eyebrow: "Universități",
      title: "Un campus, mai multe parcări, aceleași reguli",
      lead: "Permisele digitale, drepturile pe zone și ghidarea între parcări ajută universitatea să împartă un număr limitat de locuri între categorii cu programe foarte diferite.",
    },
    context: [
      "Un campus universitar seamănă cu un oraș mic: mai multe parcări răspândite între facultăți, cămine, laboratoare și săli de sport, fiecare cu alt public. Cadrele didactice și personalul administrativ parchează zilnic, studenții după orar, iar vizitatorii, furnizorii și participanții la conferințe vin ocazional.",
      "Cererea urmează calendarul academic: aglomerație la începutul semestrului și în sesiune, parcări aproape goale în vacanțe. În timpul zilei, ocuparea se schimbă odată cu orarul cursurilor. Admiterea, festivitățile de absolvire și competițiile sportive aduc în campus un public numeros, care nu cunoaște locul.",
    ],
    challenges: [
      {
        title: "Permise pe categorii",
        text: "Personalul, studenții, rezidenții din cămine și colaboratorii externi au drepturi diferite, care se reînnoiesc la fiecare semestru sau an universitar.",
      },
      {
        title: "Parcări dispersate",
        text: "Locațiile sunt separate fizic și adesea echipate diferit, ceea ce face dificilă aplicarea acelorași reguli în tot campusul.",
      },
      {
        title: "Ocupare inegală",
        text: "Unele parcări sunt pline la primele ore, în timp ce altele, aflate la mică distanță, rămân parțial libere.",
      },
      {
        title: "Evenimente în campus",
        text: "Zilele porților deschise, conferințele și examenele de admitere cer acces temporar pentru mulți vizitatori, fără a bloca utilizatorii obișnuiți.",
      },
    ],
    approach: [
      {
        title: "Abonamente digitale",
        text: "Studenții și angajații își pot solicita și reînnoi permisul dintr-un cont self-service, iar valabilitatea urmează calendarul academic stabilit de universitate.",
      },
      {
        title: "Drepturi pe zone",
        text: "Fiecare categorie primește acces doar în parcările alocate, pe zile și intervale orare, pe baza numărului de înmatriculare sau a unui card de proximitate.",
      },
      {
        title: "Ghidare între parcări",
        text: "Panourile de la intrările în campus arată disponibilitatea fiecărei parcări, astfel încât șoferii să aleagă direct o locație cu locuri libere.",
      },
      {
        title: "Acces pentru evenimente",
        text: "Organizatorii pot distribui invitații cu cod QR valabile în ziua evenimentului, iar ceilalți vizitatori plătesc la stații automate sau de pe telefon.",
      },
    ],
    solutions: ["digital", "anpr", "guidance", "software", "parcs", "payments"],
    highlights: [
      "Permise pe an universitar",
      "Drepturi pe zone",
      "Ghidare între parcări",
      "Acces pentru evenimente",
    ],
    cta: {
      title: "Organizați parcările campusului pe categorii și zone",
      text: "Descrieți-ne parcările, categoriile de utilizatori și regulile actuale de alocare. Vă propunem o structură de permise și drepturi ușor de administrat.",
    },
  },
  {
    id: "stations",
    slug: "gari-si-autogari",
    name: "Gări și autogări",
    short:
      "Parcări pentru navetiști, zone de oprire scurtă și park & ride legate de transportul feroviar și rutier de călători.",
    metaTitle: "Sisteme de parcare pentru gări și autogări",
    metaDescription:
      "Parcare inteligentă pentru gări și autogări: abonamente pentru navetiști, zone de oprire scurtă, park & ride și informații de ocupare în timp real.",
    hero: {
      eyebrow: "Gări și autogări",
      title: "Legătura dintre mașină și transportul public",
      lead: "Călătorul are o oră fixă de plecare. Parcarea stației trebuie să îi ofere un loc sigur și un acces fără întârzieri, atât pentru naveta zilnică, cât și pentru o oprire scurtă.",
    },
    context: [
      "Parcarea unei gări sau autogări deservește două tipuri de utilizatori cu nevoi opuse. Navetiștii lasă mașina dimineața și o recuperează seara, zilnic, de regulă pe bază de abonament. Însoțitorii, taxiurile și serviciile de transport la cerere opresc doar pentru scurt timp, cât mai aproape de intrarea în stație.",
      "Vârfurile sunt scurte și previzibile, legate de sosirea și plecarea trenurilor sau a autobuzelor. Un călător care nu găsește loc riscă să piardă legătura, deci certitudinea locului contează mai mult decât prețul. Amplasarea centrală atrage și șoferi fără legătură cu transportul, care ocupă locurile destinate călătorilor.",
    ],
    challenges: [
      {
        title: "Staționare lungă și oprire scurtă",
        text: "Parcarea de zi a navetiștilor și zona de debarcare rapidă au nevoie de reguli și tarife diferite, pe același amplasament restrâns.",
      },
      {
        title: "Locuri ocupate de alți șoferi",
        text: "Fără o legătură cu utilizarea transportului public, parcarea park & ride ajunge să fie folosită ca parcare obișnuită pentru zona centrală.",
      },
      {
        title: "Timp limitat înainte de plecare",
        text: "Călătorul nu își permite să caute un loc sau să aștepte la barieră când trenul pleacă la oră fixă.",
      },
      {
        title: "Operare pe program extins",
        text: "Primele și ultimele curse au loc în afara programului obișnuit, când în parcare nu se află personal.",
      },
    ],
    approach: [
      {
        title: "Abonamente pentru navetiști",
        text: "Abonamentele digitale, asociate numărului de înmatriculare, permit intrarea și ieșirea fără tichet și se pot reînnoi online, fără drum la ghișeu.",
      },
      {
        title: "Zonă de oprire cu limită de timp",
        text: "Camerele înregistrează ora intrării și a ieșirii din zona de debarcare, iar tariful configurat descurajează staționarea peste intervalul permis.",
      },
      {
        title: "Loc rezervat înainte de drum",
        text: "Platforma de rezervări îi permite călătorului să își asigure locul pentru o anumită zi și să ajungă direct la parcarea indicată.",
      },
      {
        title: "Tarife legate de călătorie",
        text: "Acolo unde operatorul de transport o permite, biletul sau abonamentul de călătorie poate fi folosit ca validare pentru un tarif park & ride.",
      },
    ],
    solutions: ["anpr", "digital", "smart-city", "ticketless", "payments", "guidance"],
    highlights: [
      "Park & ride",
      "Abonamente pentru navetiști",
      "Oprire scurtă",
      "Rezervare în avans",
    ],
    cta: {
      title: "Conectați parcarea la fluxul de călători",
      text: "Spuneți-ne cum este folosită astăzi parcarea stației și cine o operează. Vă propunem o configurație pentru navetiști, opriri scurte și park & ride.",
    },
  },
  {
    id: "logistics",
    slug: "centre-logistice",
    name: "Centre logistice",
    short:
      "Controlul accesului pentru camioane, sloturi programate și evidența timpului petrecut în curte, de la poartă la rampă.",
    metaTitle: "Controlul accesului pentru centre logistice",
    metaDescription:
      "Soluții pentru centre logistice: identificarea camioanelor la poartă, sloturi programate, gestionarea curții și evidența timpilor de staționare.",
    hero: {
      eyebrow: "Centre logistice",
      title: "De la poartă la rampă, fiecare mișcare înregistrată",
      lead: "Într-un depozit, accesul vehiculelor face parte din lanțul operațional. Identificarea automată la poartă și sloturile programate dau dispeceratului o imagine clară asupra curții.",
    },
    context: [
      "Într-un centru logistic, vehiculul nu vine să parcheze, ci să încarce sau să descarce. Poarta primește autotrenuri, autoutilitare și vehicule de curierat, conduse de șoferi ai unor transportatori diferiți, adesea străini de amplasament. Separat, angajații și vizitatorii au nevoie de parcarea pentru autoturisme, fără a se intersecta cu traficul greu.",
      "Programul este dictat de ferestrele de livrare și de disponibilitatea rampelor, nu de preferințele șoferilor. Camioanele sosite prea devreme așteaptă în curte sau pe drumul public. Vehiculele lungi au nevoie de benzi late, de raze mari de viraj și de echipamente accesibile din cabină. Evidența manuală la poartă încetinește întregul flux.",
    ],
    challenges: [
      {
        title: "Înregistrare manuală la poartă",
        text: "Verificarea documentelor și notarea numerelor de către agentul de pază creează cozi de camioane și lasă evidențe incomplete.",
      },
      {
        title: "Sosiri în afara slotului",
        text: "Vehiculele care ajung înainte sau după fereastra programată aglomerează curtea și dezechilibrează activitatea de la rampe.",
      },
      {
        title: "Lipsa vizibilității în curte",
        text: "Fără o evidență actualizată, dispeceratul nu știe câte camioane se află pe amplasament, de când și în ce zonă.",
      },
      {
        title: "Trafic greu și autoturisme",
        text: "Amestecul dintre camioane, angajați și vizitatori pe aceleași accese ridică riscuri de siguranță și încetinește ambele fluxuri.",
      },
    ],
    approach: [
      {
        title: "Identificare automată la poartă",
        text: "Camerele citesc numărul de înmatriculare al vehiculului și îl compară cu lista transporturilor așteptate, iar bariera se deschide doar pentru cele autorizate.",
      },
      {
        title: "Sloturi programate",
        text: "Transportatorul primește acces pentru o anumită fereastră de timp; sosirile din afara intervalului pot fi semnalate și îndrumate către zona de așteptare.",
      },
      {
        title: "Evidența timpului pe amplasament",
        text: "Fiecare intrare și ieșire este înregistrată cu oră și vehicul, oferind dispeceratului situația curții și istoricul duratelor de staționare.",
      },
      {
        title: "Fluxuri separate",
        text: "Benzile pentru vehicule grele și parcarea de autoturisme au accese, echipamente și reguli distincte, gestionate din aceeași platformă software.",
      },
    ],
    solutions: ["logistics", "anpr", "software", "digital", "parcs"],
    highlights: [
      "Sloturi programate",
      "Identificare la poartă",
      "Evidența curții",
      "Fluxuri separate",
    ],
    cta: {
      title: "Puneți ordine în accesul la poartă",
      text: "Descrieți-ne tipurile de vehicule, numărul de porți și modul în care programați livrările. Vă propunem un flux de acces adaptat amplasamentului.",
    },
  },
  {
    id: "venues",
    slug: "stadioane-si-centre-expozitionale",
    name: "Stadioane și centre expoziționale",
    short:
      "Parcare vândută în avans, intrare fluentă înainte de eveniment și plecare ordonată după, pe zone și categorii de acces.",
    metaTitle: "Sisteme de parcare pentru stadioane și expoziții",
    metaDescription:
      "Parcare inteligentă pentru stadioane și centre expoziționale: locuri vândute în avans, acces pe zone, ghidare dinamică și tarife configurate pe eveniment.",
    hero: {
      eyebrow: "Stadioane și centre expoziționale",
      title: "Pregătită pentru zilele în care toți sosesc odată",
      lead: "În ziua evenimentului, parcarea lucrează la capacitate maximă într-un interval foarte scurt. Vânzarea în avans, accesul pe zone și ghidarea dinamică distribuie fluxul înainte să se formeze cozile.",
    },
    context: [
      "Parcarea unui stadion sau a unui centru expozițional stă aproape goală în majoritatea zilelor și funcționează la capacitate maximă într-un interval scurt. Spectatorii sosesc treptat înaintea evenimentului și pleacă aproape simultan la final. Alături de public, accesul trebuie asigurat pentru oficiali, presă, sponsori, echipe, expozanți și furnizori.",
      "Fiecare eveniment are alt profil: un meci, un concert și un târg profesional diferă prin durată, public și tarif. La expoziții, perioadele de montare și demontare aduc vehicule de marfă cu acces limitat în timp. Coordonarea cu poliția rutieră, cu transportul public și cu parcările din vecinătate este esențială.",
    ],
    challenges: [
      {
        title: "Vârf de intrare concentrat",
        text: "Plata și emiterea tichetelor la intrare, pentru fiecare vehicul, nu fac față fluxului din orele dinaintea evenimentului.",
      },
      {
        title: "Plecare simultană",
        text: "La final, toate vehiculele vor să iasă în același timp, iar plata la ieșire transformă benzile în punctul de blocaj.",
      },
      {
        title: "Categorii de acces diferite",
        text: "Zonele VIP, presa, personalul și expozanții au nevoie de parcări separate și de credențiale care nu pot fi transferate ușor.",
      },
      {
        title: "Tarife pe eveniment",
        text: "Prețul, zonele deschise și regulile se schimbă de la un eveniment la altul și trebuie configurate din timp de către operator.",
      },
    ],
    approach: [
      {
        title: "Parcare vândută în avans",
        text: "Locul poate fi rezervat și plătit înainte de eveniment, iar codul QR ori numărul de înmatriculare servește drept credențială la intrare.",
      },
      {
        title: "Ieșire fără plată la bandă",
        text: "Când parcarea este plătită în avans sau înainte de întoarcerea la mașină, șoferul nu mai are de făcut nicio plată la terminalul de ieșire.",
      },
      {
        title: "Ghidare dinamică pe zone",
        text: "Panourile cu mesaje variabile direcționează vehiculele către zonele încă libere și pot fi actualizate pe măsură ce parcările se umplu.",
      },
      {
        title: "Profiluri de eveniment",
        text: "Operatorul poate pregăti din timp tarifele și drepturile de acces pentru fiecare tip de eveniment și le poate aplica la data stabilită.",
      },
    ],
    solutions: ["digital", "ticketless", "guidance", "payments", "anpr", "software"],
    highlights: [
      "Parcare vândută în avans",
      "Acces pe zone",
      "Tarife pe eveniment",
      "Ghidare dinamică",
    ],
    cta: {
      title: "Pregătiți parcarea pentru următorul eveniment",
      text: "Spuneți-ne ce tipuri de evenimente găzduiți și cum sunt împărțite zonele de parcare. Vă propunem un mod de operare pentru zilele de vârf.",
    },
  },
  {
    id: "tourism",
    slug: "destinatii-turistice-si-marine",
    name: "Destinații turistice și marine",
    short:
      "Parcări sezoniere pentru stațiuni, obiective turistice și porturi de agrement, cu rezervare și operare de la distanță.",
    metaTitle: "Sisteme de parcare pentru destinații turistice",
    metaDescription:
      "Parcare inteligentă pentru stațiuni, obiective turistice și marine: tarife sezoniere, rezervări, acces pe termen lung și operare de la distanță.",
    hero: {
      eyebrow: "Destinații turistice și marine",
      title: "Parcare gândită pentru sezon și pentru extrasezon",
      lead: "Cererea se schimbă radical de la o lună la alta. Tarifele configurabile, rezervările și operarea de la distanță permit aceleiași parcări să funcționeze eficient în ambele situații.",
    },
    context: [
      "Stațiunile, obiectivele turistice și porturile de agrement au în comun o cerere puternic sezonieră: perioade scurte de aglomerație, urmate de intervale lungi cu activitate redusă. Vizitatorii vin o singură dată, din alte regiuni sau din străinătate, și se așteaptă la instrucțiuni clare, în limba lor, și la plată cu cardul.",
      "Într-o marină, proprietarii de ambarcațiuni își lasă mașina zile sau săptămâni cât sunt plecați pe apă, iar accesul la pontoane trebuie rezervat lor și echipajelor. La obiectivele turistice, autocarele, rulotele și autoturismele împart un spațiu limitat, adesea în zone protejate, unde extinderea parcării nu este posibilă.",
    ],
    challenges: [
      {
        title: "Sezonalitate pronunțată",
        text: "Infrastructura trebuie să facă față vârfului de sezon și să rămână operabilă cu resurse reduse în lunile cu puțini vizitatori.",
      },
      {
        title: "Vizitatori ocazionali",
        text: "Șoferii nu cunosc locul, regulile sau limba, deci orice pas neclar la intrare sau la plată produce întârzieri.",
      },
      {
        title: "Staționare de lungă durată",
        text: "Deținătorii de ambarcațiuni au nevoie de parcare sigură pe perioade lungi, separată de locurile cu rotație rapidă pentru vizitatori.",
      },
      {
        title: "Amplasamente izolate",
        text: "Multe parcări turistice se află departe de un sediu operațional, iar prezența permanentă a personalului nu se justifică.",
      },
    ],
    approach: [
      {
        title: "Tarife pe sezon",
        text: "Operatorul configurează tarife diferite pentru sezon, extrasezon, weekenduri sau evenimente, fără a schimba echipamentele instalate.",
      },
      {
        title: "Rezervare pentru zilele de vârf",
        text: "Vizitatorii își pot asigura locul înainte de plecare, iar destinația poate limita accesul la capacitatea reală a parcării.",
      },
      {
        title: "Abonamente pentru marină",
        text: "Deținătorii de dane pot primi drepturi de acces pe sezon sau pe durata contractului, cu invitații temporare pentru echipaj și oaspeți.",
      },
      {
        title: "Operare de la distanță",
        text: "Starea echipamentelor, ocuparea și apelurile de la interfon pot fi urmărite dintr-un centru de control aflat în altă localitate.",
      },
    ],
    solutions: ["digital", "payments", "cloud", "anpr", "guidance", "parcs"],
    highlights: [
      "Tarife pe sezon",
      "Rezervare în avans",
      "Abonamente pentru marină",
      "Operare de la distanță",
    ],
    cta: {
      title: "Adaptați parcarea la ritmul sezonului",
      text: "Descrieți-ne destinația, perioadele de vârf și categoriile de vizitatori. Vă propunem o soluție care funcționează atât în sezon, cât și în afara lui.",
    },
  },
];
