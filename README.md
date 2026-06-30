# Verdens Viktigste Pokal

En prangende, animert pokalside med stor vinnerpokal, stygg sisteplasspokal, konfetti, fyrverkeri, lyd og enkel admin-side.

## Filer

- `index.html` – forsiden
- `admin.html` – adminside
- `style.css` – design og animasjoner
- `script.js` – effekter og visning
- `admin.js` – passord og lagring

## Standard admin-passord

Passordet er:

```text
pokal
```

Du kan endre det i `admin.js` på linjen:

```js
const ADMIN_PASSWORD = 'pokal';
```

## Viktig om lagring

Denne gratisversjonen lagrer navnene i `localStorage`, altså i nettleseren du bruker.
Det betyr:

- Du kan endre navn fra admin-siden.
- Navnene huskes i samme nettleser.
- Andre besøkende får standardnavnene, med mindre du senere kobler til Supabase/Firebase.

For en helt ekte nettversjon der alle ser samme oppdaterte navn, bør neste steg være Supabase.

## Publiser gratis med GitHub Pages

1. Opprett et GitHub-repositorium, f.eks. `verdens-viktigste-pokal`.
2. Klikk **Add file** → **Upload files**.
3. Last opp alle filene i denne mappen.
4. Klikk **Commit changes**.
5. Gå til **Settings** → **Pages**.
6. Under **Build and deployment** velger du:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
7. Klikk **Save**.

Etter litt tid får du en gratis adresse som ligner:

```text
https://DITTBRUKERNAVN.github.io/verdens-viktigste-pokal/
```
