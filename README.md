# LocalEyes - HTML/Bootstrap Export

Ovo je statična HTML/CSS/Bootstrap verzija LocalEyes aplikacije.

## Kako Pokrenuti

1. Otvorite folder `export-html` u VS Code
2. Instalirajte "Live Server" ekstenziju u VS Code (ako već nemate)
3. Desni klik na `index.html` i izaberite "Open with Live Server"
4. Aplikacija će se otvoriti u browseru na `http://localhost:5500`

## Struktura Projekta

```
export-html/
├── index.html          - Početna stranica
├── tours.html          - Stranica sa turama
├── auth.html           - Prijava i registracija
├── profile.html        - Korisnički profil
├── become-local.html   - Postani lokalac stranica
├── how-it-works.html   - Kako radi stranica
├── styles.css          - CSS stilovi
├── script.js           - Glavna JavaScript logika
├── auth.js             - Autentifikacija logika
└── README.md           - Ovaj fajl
```

## Funkcionalnosti

### Implementirano:
- ✅ Responsive dizajn sa Bootstrap 5
- ✅ Navigacija između stranica
- ✅ Login i registracija (localStorage)
- ✅ Automatsko logovanje nakon registracije
- ✅ User menu u navbar-u
- ✅ Profil stranica
- ✅ Lista tura (mock data)
- ✅ "Postani Lokalac" stranica
- ✅ "Kako Radi" stranica

### Napomene:
- Ovo je **mockup verzija** bez pravog backend-a
- Korisnici se čuvaju u localStorage (brišu se kada očistite browser cache)
- Slike se učitavaju sa Unsplash-a (potreban internet)
- Nema pravog plaćanja ili rezervacija (samo vizuelno)

## Razlike od React Verzije

React verzija koja radi na Lovable platformi ima:
- Pravi backend sa Supabase/Lovable Cloud
- Pravu autentifikaciju
- Perzistentne podatke
- Više funkcionalnosti

Ova HTML verzija je namenjena za:
- Lokalno testiranje dizajna
- Prezentacije bez internet-a
- Jednostavne modifikacije bez React znanja

## Izmene

Možete slobodno menjati:
- **styles.css** - Za promenu boja, fontova, razmaka
- **index.html** i ostale HTML stranice - Za promenu sadržaja
- **script.js** - Za dodavanje nove logike
- Dodajte svoje slike u folder i zamenite URL-ove

## Podrška

Za pitanja o React verziji, koristite Lovable chat.
Za pitanja o HTML verziji, pregledajte kod - sve je jasno komentarisano!