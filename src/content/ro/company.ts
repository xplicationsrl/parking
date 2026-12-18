import type { CompanyContent } from "../types";

export const company: CompanyContent = {
  about: {
    metaTitle: "Despre noi: integrator de sisteme inteligente de parcare",
    metaDescription:
      "Integrăm echipamente de parcare, software de management și servicii digitale într-un singur ecosistem, de la evaluarea amplasamentului până la suport.",
    hero: {
      eyebrow: "Despre noi",
      title: "Un singur ecosistem pentru întreaga parcare",
      lead: "Integrăm echipamentele de bandă, software-ul de management și serviciile digitale astfel încât parcarea să funcționeze ca un sistem unitar, nu ca o sumă de componente separate.",
    },
    sections: [
      {
        title: "Ce facem",
        paragraphs: [
          "Proiectăm și punem în funcțiune sisteme de parcare în care accesul, plata, ghidarea și raportarea folosesc aceleași date. Operatorul vede într-un singur loc ce se întâmplă la fiecare bandă, iar șoferul parcurge un traseu coerent de la intrare până la ieșire.",
          "Fiecare configurație pornește de la modul în care este folosită parcarea: tipul de trafic, regulile de acces, modelul de taxare și sistemele deja existente în clădire.",
        ],
        items: [
          {
            title: "Echipamente",
            text: "Bariere, terminale de intrare și ieșire, stații de plată, camere de recunoaștere a numerelor de înmatriculare, senzori de loc și panouri de ghidare.",
          },
          {
            title: "Software de management",
            text: "Monitorizare în timp real, tarife configurabile, drepturi de acces și abonamente, rapoarte și export de date, administrare pentru una sau mai multe locații.",
          },
          {
            title: "Servicii digitale",
            text: "Rezervări, abonamente gestionate online, validări pentru comercianți, plată de pe telefon și acces pentru oaspeți.",
          },
        ],
      },
      {
        title: "Cum lucrăm cu clienții",
        paragraphs: [
          "Parcurgem aceleași etape la fiecare proiect, indiferent de dimensiunea lui. Astfel, deciziile tehnice sunt luate pe baza datelor din amplasament, iar responsabilitățile rămân clare până la predare și după.",
        ],
        items: [
          {
            title: "1. Evaluare",
            text: "Analizăm amplasamentul, fluxurile de trafic, infrastructura existentă și cerințele de operare.",
          },
          {
            title: "2. Proiectare",
            text: "Definim configurația benzilor, echipamentele, arhitectura software și integrările necesare.",
          },
          {
            title: "3. Instalare și punere în funcțiune",
            text: "Montăm echipamentele, configurăm sistemul și testăm fiecare scenariu de utilizare înainte de deschidere.",
          },
          {
            title: "4. Instruire",
            text: "Pregătim operatorii și administratorii pentru lucrul de zi cu zi și pentru situațiile excepționale.",
          },
          {
            title: "5. Suport",
            text: "Rămânem alături de operator prin mentenanță, diagnoză de la distanță și actualizări, conform contractului de service.",
          },
        ],
      },
      {
        title: "Principii de lucru",
        items: [
          {
            title: "Soluția urmează amplasamentul",
            text: "Recomandăm o configurație abia după ce înțelegem traficul, constrângerile fizice și modul de exploatare al parcării.",
          },
          {
            title: "Integrare înaintea adăugării",
            text: "Preferăm ca fiecare componentă nouă să comunice cu ce există deja, în loc să creeze încă un sistem izolat.",
          },
          {
            title: "Transparență tehnică",
            text: "Spunem clar ce poate face sistemul, ce depinde de proiect și ce trebuie confirmat înainte de a fi promis.",
          },
          {
            title: "Operare simplă",
            text: "Un sistem bine proiectat se vede în cât de puține intervenții manuale îi sunt necesare operatorului.",
          },
        ],
      },
      {
        title: "Istoric și echipă",
        note: "Informațiile despre istoricul companiei și despre echipă vor fi publicate aici după confirmarea lor de către companie.",
      },
    ],
  },

  projects: {
    metaTitle: "Proiecte și studii de caz pentru sisteme de parcare",
    metaDescription:
      "Cum prezentăm studiile de caz: context, constrângeri, configurație și rezultat confirmat de client. Publicăm proiecte numai cu acordul clienților.",
    hero: {
      eyebrow: "Proiecte",
      title: "Studii de caz, publicate cu acordul clienților",
      lead: "Prezentăm un proiect doar atunci când clientul este de acord și când rezultatele pot fi confirmate de el. Mai jos este structura pe care o va urma fiecare studiu de caz.",
    },
    sections: [
      {
        title: "Stadiul actual",
        note: "Nu este publicat încă niciun studiu de caz. Această pagină va fi completată pe măsură ce clienții își dau acordul pentru prezentarea proiectelor.",
      },
      {
        title: "Cum va arăta un studiu de caz",
        paragraphs: [
          "Fiecare proiect va fi descris după aceeași structură, pentru ca cititorul să poată compara situații și să găsească repede cazul apropiat de al său.",
        ],
        items: [
          {
            title: "Context",
            text: "Tipul amplasamentului, profilul utilizatorilor și modul în care funcționa parcarea înainte de proiect.",
          },
          {
            title: "Constrângeri",
            text: "Limitările fizice, operaționale sau de integrare care au influențat soluția aleasă.",
          },
          {
            title: "Configurație",
            text: "Echipamentele, modulele software și serviciile digitale implementate, împreună cu motivele alegerii lor.",
          },
          {
            title: "Rezultat confirmat de client",
            text: "Ce s-a schimbat în exploatare după punerea în funcțiune, în formularea și cu datele validate de client.",
          },
        ],
      },
      {
        title: "Reguli de publicare",
        items: [
          {
            title: "Numai cu acordul clientului",
            text: "Niciun proiect, nume de client sau imagine din amplasament nu este publicat fără consimțământul explicit al clientului.",
          },
          {
            title: "Date verificabile",
            text: "Publicăm doar cifre și afirmații pe care clientul le-a confirmat. Unde nu există date măsurate, nu le estimăm.",
          },
          {
            title: "Fără exemple fictive",
            text: "Pagina nu conține proiecte ilustrative sau testimoniale construite. Până la primele studii de caz reale, rămâne doar structura.",
          },
        ],
      },
      {
        title: "Doriți să discutăm un proiect similar",
        paragraphs: [
          "Dacă evaluați o parcare nouă sau modernizarea uneia existente, descrieți-ne situația prin formularul de contact. Pornim de la datele amplasamentului dumneavoastră, nu de la un exemplu generic.",
        ],
      },
    ],
  },

  service: {
    metaTitle: "Service și mentenanță pentru sisteme de parcare",
    metaDescription:
      "Punere în funcțiune, mentenanță preventivă, diagnoză de la distanță, intervenții la fața locului, piese de schimb, actualizări software și instruire.",
    hero: {
      eyebrow: "Service și mentenanță",
      title: "Sistemul rămâne în exploatare și după predare",
      lead: "Acoperim întreaga durată de viață a sistemului: punerea în funcțiune, întreținerea planificată, diagnoza de la distanță și intervențiile la fața locului.",
    },
    sections: [
      {
        title: "Ce cuprinde serviciul",
        items: [
          {
            title: "Punere în funcțiune",
            text: "Configurăm echipamentele și software-ul, verificăm integrările și testăm scenariile de acces și plată înainte de deschiderea către public.",
          },
          {
            title: "Mentenanță preventivă",
            text: "Verificări planificate ale componentelor mecanice, electrice și electronice, pentru a identifica uzura înainte să devină defect.",
          },
          {
            title: "Diagnoză de la distanță",
            text: "Starea echipamentelor poate fi consultată din software-ul de management, astfel încât multe situații să fie analizate și remediate fără deplasare.",
          },
          {
            title: "Intervenție la fața locului",
            text: "Când problema nu poate fi rezolvată de la distanță, un tehnician intervine în amplasament pentru reparație sau înlocuire.",
          },
          {
            title: "Piese de schimb",
            text: "Asigurăm piesele și consumabilele necesare echipamentelor instalate, în condițiile stabilite contractual.",
          },
          {
            title: "Actualizări software",
            text: "Instalăm versiunile noi ale software-ului și ale firmware-ului, cu planificare prealabilă pentru a nu afecta exploatarea.",
          },
          {
            title: "Instruirea operatorilor",
            text: "Sesiuni pentru personalul nou sau pentru funcții adăugate ulterior, adaptate rolului fiecărui utilizator.",
          },
        ],
      },
      {
        title: "Cum decurge o solicitare de service",
        items: [
          {
            title: "Semnalare",
            text: "Operatorul transmite solicitarea prin canalul stabilit în contract, cu descrierea situației și a echipamentului afectat.",
          },
          {
            title: "Analiză de la distanță",
            text: "Verificăm starea echipamentului și jurnalele sistemului pentru a stabili cauza și modul de remediere.",
          },
          {
            title: "Remediere",
            text: "Rezolvăm de la distanță atunci când este posibil sau programăm intervenția la fața locului.",
          },
          {
            title: "Confirmare",
            text: "După remediere, verificăm funcționarea împreună cu operatorul și documentăm intervenția.",
          },
        ],
      },
      {
        title: "Condiții contractuale",
        paragraphs: [
          "Timpii de răspuns și de intervenție, nivelurile de serviciu, aria de acoperire și condițiile de garanție sunt definite în contractul de service, în funcție de configurația sistemului și de cerințele de exploatare ale fiecărui amplasament.",
        ],
        note: "Această pagină descrie tipurile de servicii. Condițiile concrete sunt cele din contractul de service încheiat pentru fiecare proiect.",
      },
      {
        title: "Solicitați o discuție despre service",
        paragraphs: [
          "Pentru un sistem nou sau pentru preluarea în mentenanță a unuia existent, folosiți formularul de contact și descrieți echipamentele și modul de exploatare. Compatibilitatea cu echipamente existente se confirmă pentru fiecare proiect.",
        ],
      },
    ],
  },

  documentation: {
    metaTitle: "Documentație tehnică pentru sisteme de parcare",
    metaDescription:
      "Fișe tehnice, ghiduri de instalare, cerințe de pregătire a amplasamentului, documentație de integrare și manuale de operare, disponibile la cerere.",
    hero: {
      eyebrow: "Documentație tehnică",
      title: "Documentele de care are nevoie echipa de proiect",
      lead: "Punem la dispoziția clienților, proiectanților și integratorilor documentația necesară pentru planificare, instalare, integrare și exploatare. Documentele sunt disponibile la cerere.",
    },
    sections: [
      {
        title: "Tipuri de documente",
        items: [
          {
            title: "Fișe tehnice",
            text: "Caracteristicile echipamentelor: dimensiuni, alimentare, interfețe de comunicație și condiții de funcționare.",
          },
          {
            title: "Ghiduri de instalare",
            text: "Pașii de montaj, schemele de conectare și verificările necesare înainte de punerea sub tensiune.",
          },
          {
            title: "Cerințe de pregătire a amplasamentului",
            text: "Fundații, trasee de cabluri, alimentare electrică, rețea de date și spațiile necesare în jurul fiecărui echipament.",
          },
          {
            title: "Documentație de integrare și API",
            text: "Descrierea interfețelor prin care software-ul de management schimbă date cu sisteme terțe, pentru echipele de dezvoltare ale clientului.",
          },
          {
            title: "Manuale de operare",
            text: "Instrucțiuni pentru operatori și administratori: lucrul zilnic, configurarea tarifelor și a drepturilor de acces, tratarea situațiilor excepționale.",
          },
        ],
      },
      {
        title: "Cum obțineți documentele",
        paragraphs: [
          "Trimiteți o solicitare prin formularul de contact și precizați tipul de document, echipamentul sau modulul vizat și etapa în care se află proiectul. Vă transmitem versiunea aplicabilă configurației dumneavoastră.",
          "Documentația de integrare este furnizată în contextul unui proiect, deoarece interfețele disponibile depind de configurația sistemului.",
        ],
      },
      {
        title: "Documente descărcabile",
        note: "Documentele descărcabile vor fi adăugate pe această pagină după aprobarea lor. Până atunci, toată documentația se transmite la cerere.",
      },
    ],
  },

  privacy: {
    metaTitle: "Politica de confidențialitate",
    metaDescription:
      "Ce date personale colectăm prin formularul de contact, în ce scop, pe ce temei legal, cât timp le păstrăm și ce drepturi aveți conform GDPR.",
    hero: {
      eyebrow: "Informații legale",
      title: "Politica de confidențialitate",
      lead: "Acest document explică ce date cu caracter personal prelucrăm atunci când folosiți site-ul și formularul de contact, de ce le prelucrăm și ce drepturi aveți.",
    },
    sections: [
      {
        title: "Operatorul de date",
        paragraphs: [
          "Operatorul datelor cu caracter personal este compania care administrează acest site. Datele de identificare ale operatorului și datele de contact pentru solicitări privind protecția datelor sunt indicate în pagina Contact.",
        ],
        note: "Acest text este un proiect și urmează să fie revizuit juridic înainte de publicarea finală.",
      },
      {
        title: "Ce date colectăm",
        paragraphs: [
          "Colectăm doar datele pe care ni le transmiteți prin formularul de contact. Vă rugăm să nu includeți în mesaj date sensibile sau date despre alte persoane care nu sunt necesare solicitării.",
        ],
        items: [
          {
            title: "Date de identificare și contact",
            text: "Nume, companie, adresă de email și număr de telefon.",
          },
          {
            title: "Detalii despre proiect",
            text: "Informațiile pe care alegeți să le scrieți despre parcarea sau proiectul dumneavoastră.",
          },
          {
            title: "Date tehnice",
            text: "Furnizorul de găzduire poate înregistra în jurnalele serverului date tehnice precum adresa IP și momentul accesării, pentru securitatea și funcționarea site-ului.",
          },
        ],
      },
      {
        title: "Scopul și temeiul prelucrării",
        paragraphs: [
          "Folosim datele pentru a răspunde solicitării dumneavoastră și pentru a pregăti, dacă este cazul, o ofertă sau o demonstrație. Nu le folosim pentru comunicări de marketing fără legătură cu solicitarea și nu le vindem.",
        ],
        items: [
          {
            title: "Demersuri înaintea încheierii unui contract",
            text: "Prelucrarea necesară pentru a răspunde unei cereri de ofertă sau de demonstrație, la solicitarea dumneavoastră (art. 6 alin. (1) lit. b) din GDPR).",
          },
          {
            title: "Interes legitim",
            text: "Interesul nostru de a răspunde solicitărilor primite și de a asigura securitatea site-ului (art. 6 alin. (1) lit. f) din GDPR).",
          },
          {
            title: "Consimțământ",
            text: "Acordul exprimat prin bifarea căsuței din formular (art. 6 alin. (1) lit. a) din GDPR). Îl puteți retrage oricând, fără a afecta prelucrarea efectuată anterior.",
          },
        ],
      },
      {
        title: "Durata păstrării",
        paragraphs: [
          "Păstrăm datele cât timp este necesar pentru a răspunde solicitării și pentru a purta discuțiile care decurg din ea. Dacă solicitarea conduce la un contract, datele sunt păstrate pe durata relației contractuale și, ulterior, pe perioada impusă de obligațiile legale aplicabile.",
          "Dacă solicitarea nu are urmări, datele sunt șterse după expirarea perioadei de păstrare stabilite intern sau mai devreme, la cererea dumneavoastră.",
        ],
        note: "Perioadele exacte de păstrare vor fi precizate după revizuirea juridică.",
      },
      {
        title: "Cui transmitem datele",
        paragraphs: [
          "Datele sunt accesate de persoanele din companie care se ocupă de solicitarea dumneavoastră și de furnizorii care prelucrează date în numele nostru, pe baza unor contracte care îi obligă la confidențialitate și securitate.",
          "Dacă un furnizor prelucrează date în afara Spațiului Economic European, transferul se face numai cu garanțiile prevăzute de GDPR.",
        ],
        items: [
          {
            title: "Furnizorul de găzduire",
            text: "Găzduiește site-ul și prelucrează datele tehnice necesare livrării paginilor.",
          },
          {
            title: "Furnizorul de livrare a emailurilor",
            text: "Transmite către noi mesajele trimise prin formularul de contact.",
          },
        ],
      },
      {
        title: "Drepturile dumneavoastră",
        paragraphs: [
          "Conform GDPR, aveți dreptul de acces la date, de rectificare, de ștergere, de restricționare a prelucrării, de portabilitate a datelor, de opoziție și dreptul de a vă retrage consimțământul. Pentru exercitarea lor, folosiți datele de contact din pagina Contact.",
          "Dacă apreciați că prelucrarea încalcă legislația, puteți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).",
        ],
      },
    ],
  },

  cookies: {
    metaTitle: "Politica de cookies",
    metaDescription:
      "Site-ul folosește doar stocare strict necesară: un cookie pentru preferința de limbă. Nu folosim cookie-uri de analiză sau de publicitate.",
    hero: {
      eyebrow: "Informații legale",
      title: "Politica de cookies",
      lead: "Site-ul folosește în prezent doar stocarea strict necesară funcționării lui. Nu folosim cookie-uri de analiză și nici cookie-uri de publicitate.",
    },
    sections: [
      {
        title: "Ce folosim în prezent",
        paragraphs: [
          "Un cookie este un fișier de mici dimensiuni pe care un site îl salvează în browserul dumneavoastră. Acest site setează un singur cookie propriu, care reține limba în care ați ales să citiți paginile.",
        ],
        items: [
          {
            title: "Cookie pentru preferința de limbă",
            text: "Este setat de site, nu de terți, și păstrează opțiunea română sau engleză, pentru ca paginile să se deschidă în aceeași limbă la următoarea vizită. Nu este folosit pentru identificare sau urmărire.",
          },
        ],
        note: "Acest text este un proiect și urmează să fie revizuit juridic înainte de publicarea finală.",
      },
      {
        title: "Ce nu folosim",
        items: [
          {
            title: "Cookie-uri de analiză",
            text: "Site-ul nu are instalat niciun instrument de măsurare a traficului.",
          },
          {
            title: "Cookie-uri de publicitate",
            text: "Nu folosim cookie-uri de publicitate sau de remarketing și nu partajăm date cu rețele de publicitate.",
          },
        ],
      },
      {
        title: "De ce nu apare un banner de consimțământ",
        paragraphs: [
          "Stocarea strict necesară pentru un serviciu cerut de utilizator, cum este reținerea limbii alese, nu necesită consimțământ. Deoarece site-ul nu folosește alte tipuri de cookie-uri, nu afișăm un banner de consimțământ.",
        ],
      },
      {
        title: "Cum controlați cookie-urile",
        paragraphs: [
          "Puteți șterge sau bloca cookie-urile din setările browserului. Dacă blocați cookie-ul pentru limbă, site-ul rămâne funcțional, dar este posibil ca preferința de limbă să nu fie reținută între vizite.",
        ],
      },
      {
        title: "Modificări ale politicii",
        paragraphs: [
          "Dacă vom adăuga instrumente de analiză sau alte tehnologii care necesită consimțământ, vom actualiza această politică și vom introduce un mecanism de consimțământ înainte de activarea lor.",
        ],
      },
    ],
  },
};
