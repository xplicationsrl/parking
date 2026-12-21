# CONTENT-SOURCES

Surse consultate pentru documentarea conținutului și lista informațiilor care
necesită confirmarea beneficiarului înainte de publicare.

Toate textele din website sunt redactate original. Sursele de mai jos au fost
folosite exclusiv pentru înțelegerea domeniului și acuratețea tehnică.

## 1. Surse consultate (18.12.2026)

### Documentare tehnică — HUB Parking Technology

| URL | Ce am folosit |
|---|---|
| https://www.hubparking.com/ | Lista industriilor (12) și a tipurilor de soluții din navigație |
| https://www.hubparking.com/products/ | Subsisteme: sisteme de parcare, panouri cu mesaje variabile, CCTV, LPR, intercom, monitorizarea locurilor, integrări cu aplicații mobile |
| https://www.hubparking.com/products/jupiter/ | Categorii hardware: stații de intrare/ieșire și bariere, stații de plată, calculatoare de taxare (handheld), validatoare și stații de codare, panouri, acces pietonal (uși). Aceeași bandă tratează tichete, tag-uri și numere de înmatriculare; plăți contactless, card, mobil, numerar |
| https://www.hubparking.com/jms-janus-management-system/ | Funcții software: monitorizare în timp real (benzi, CCTV, afișaje, VoIP, ocupare, tranzacții, stare echipamente), asistență de la distanță, corectarea numerelor, tarife configurabile de operator, drepturi de acces și abonamente, dashboard-uri live, export de date, API deschis, multi-site cu segregarea datelor, integrare cu sisteme de ghidare și procesatori de plăți |
| https://www.hubparking.com/digital-portfolio/ | Servicii digitale: cont self-service și abonamente digitale, platformă de rezervări (credențiale: cod de bare, număr, QR), validări web pentru comercianți, plată mobilă înainte de ieșire, acces pentru oaspeți (hoteluri, evenimente) |
| https://www.hubparking.com/parking-glossary/parcs/ | Definiția PARCS; componente tipice; modele de operare: cu tichet, ticketless, bazat pe LPR, fără bariere cu enforcement (unde legislația permite); implementare cloud sau on-premises |

### Referințe de design și experiență (doar inspirație, fără preluare de asset-uri)

| URL | Observație |
|---|---|
| https://www.kerb.app/ | Structură: mega menu pe segmente/produse, ilustrații de scenarii, titluri scurte orientate pe beneficiu |
| https://www.parkosecure.ch/de | Storytelling în pași numerotați, automobil care însoțește parcursul paginii |
| https://www.optiversetech.com/smart-parking/ | Demo marcat explicit ca „exemplu”, panou de intrare cu locuri libere, control Pause |

Notă: paginile de referință au fost citite ca text; stilul lor vizual (culori,
fonturi, tehnica animațiilor) nu a putut fi verificat automat. Identitatea
vizuală a acestui website este originală și nu reutilizează niciun asset.

Subpaginile HUB Parking pentru Free Flow, integrare EV, Smart City, logistică
și paginile de industrii **nu** au fost consultate în detaliu (doar titlurile
din navigație). Conținutul acestor pagini descrie principii generale ale
domeniului, nu specificații ale unui anumit producător.

## 2. Decizii editoriale

- **Denumiri generice.** Nu există o relație comercială confirmată cu HUB
  Parking, deci website-ul nu folosește denumirile Jupiter, JMS, JPass, J4M,
  J4Pay, J4H. Categoriile apar generic: „echipamente de bandă”, „software de
  management”, „portal de validări”, „plată mobilă”, „acces pentru oaspeți”.
  Dacă relația se confirmă, denumirile se adaugă în `src/content/*`.
- **Fără cifre de performanță.** Nu sunt publicate procente, economii,
  timpi de tranzit, SLA-uri sau niveluri de acuratețe ANPR.
- **Fără specificații hardware.** Intervalul de temperatură (-20 °C … +50 °C),
  carcasele din inox și personalizarea culorilor sunt afirmate de HUB pentru
  gama proprie; nu au fost preluate, pentru că echipamentele noului brand nu
  sunt confirmate.
- **Date demonstrative.** Toate valorile din scena 3D, simulator și
  dashboard-uri sunt calculate din starea simulării și marcate „simulare”.
  Numerele de înmatriculare sunt generate aleatoriu.
- **Fără proiecte, clienți, testimoniale, parteneri sau certificări.**
  Pagina „Proiecte” conține doar structura.

## 3. Informații care necesită confirmarea beneficiarului

### Identitate și date legale
- [ ] Denumirea brandului — `ParkSpace` este un **nume provizoriu** (`src/site.config.ts`); nu a fost verificată disponibilitatea ca marcă sau domeniu
- [ ] Logo final (cel actual este un simbol provizoriu original)
- [ ] Denumirea juridică, CUI, nr. Registrul Comerțului, sediu
- [ ] Telefon, email, program, adresă (în prezent neafișate)
- [ ] Domeniul de producție (`NEXT_PUBLIC_SITE_URL`)

### Ofertă comercială
- [ ] Producătorul/producătorii echipamentelor și relația comercială (distribuitor, integrator, partener)
- [ ] Lista reală a echipamentelor și fișele lor tehnice
- [ ] Disponibilitatea variantelor cloud și on-premises
- [ ] API-uri și integrări efectiv disponibile (procesatori de plăți, sisteme de ghidare, operatori EV, control acces)
- [ ] Metode de plată acceptate și procesatorii de plăți
- [ ] Disponibilitatea aplicației mobile / a portalurilor (rezervări, abonamente, validări, oaspeți)
- [ ] Operarea fără bariere cu enforcement: cadrul legal aplicabil în România și în piețele vizate
- [ ] Condițiile de service: SLA, timpi de intervenție, acoperire geografică, garanție

### Conținut
- [ ] Istoricul companiei, echipa, certificări (ISO etc.)
- [ ] Proiecte și studii de caz reale, cu acordul clienților
- [ ] Documentație tehnică descărcabilă (fișe, manuale, scheme)
- [ ] Politica de confidențialitate și cea de cookies — textele sunt un punct de plecare și **trebuie validate juridic**
- [ ] Traducerea EN, de revizuit de un vorbitor nativ înainte de lansare

### Tehnic
- [ ] Furnizorul de email pentru formular (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) — fără aceste variabile formularul afișează o eroare explicită și nu pretinde că a trimis mesajul
- [ ] Instrument de analytics (în prezent niciunul, deci nu există banner de cookies)
