# Suivi de stage et d'emploi

Application pour suivre ses demandes de stage et d'emploi en soutien informatique : liste d'entreprises, relances, calendrier, historique, modèles de courriel et préparation d'entrevue. Elle s'installe aussi sur téléphone.

**Lien de l'application :** https://yanikbergeron96-hash.github.io/suivi-stage/

L'application est en **version bêta** : elle est essayée par un petit groupe avant d'être offerte plus largement.

Créée par Yanik Bergeron, élève du DEP en soutien informatique au CFP des Riverains, pour les élèves qui cherchent un stage.

Cette page explique comment entretenir l'application. Elle est écrite pour la personne qui s'occupe de la liste d'entreprises, aujourd'hui ou plus tard.

---

## Les fichiers du projet

| Fichier | À quoi il sert | Qui le modifie |
|---|---|---|
| `entreprises.csv` | La liste de départ des entreprises, que tous les élèves reçoivent | La personne responsable, avec Excel |
| `index.html` | L'application elle-même | Seulement pour changer l'application |
| `sw.js` | Permet à l'application de marcher sans internet | Rarement |
| `manifest.webmanifest` et les fichiers `.png` | L'icône et le nom de l'application sur le téléphone | Rarement |
| `README.md` | Cette page d'instructions | Au besoin |

**Pour mettre à jour les entreprises, on ne touche qu'à `entreprises.csv`.** Pas besoin de savoir programmer.

---

## Mettre à jour la liste de départ

### 1. Télécharger le fichier

Sur la page du projet GitHub, clique sur `entreprises.csv`, puis sur le bouton **Download raw file** (la flèche vers le bas, en haut à droite du fichier).

### 2. Le modifier dans Excel

Chaque ligne est une entreprise. Les colonnes :

| Colonne | Quoi mettre |
|---|---|
| **ID** | Un code unique. **Ne change jamais l'ID d'une entreprise qui existe déjà.** Pour une nouvelle entreprise, prends le numéro suivant : si la dernière est `depart-53`, écris `depart-54`. |
| **Entreprise** | Le nom (obligatoire) |
| **Catégorie** | Par exemple : Infogérance (MSP), Réparation et boutique, Centre de services scolaire, Cégep, Santé, Municipalité, Grande entreprise (TI interne) |
| **Ville** | Une ou plusieurs villes séparées par `/`. Exemple : `Repentigny / Terrebonne` |
| **Priorité** | `Haute`, `Moyenne` ou `Basse` |
| **Courriel**, **Téléphone**, **Site web**, **Adresse** | Seulement des coordonnées publiées par l'entreprise elle-même |
| **Personne-ressource** | Laisser vide, sauf si l'entreprise publie elle-même le nom d'une personne à contacter |
| **Notes** | Une ou deux phrases utiles : ce que fait l'entreprise, comment postuler |

### 3. Enregistrer

Dans Excel : **Fichier → Enregistrer sous → CSV UTF-8 (délimité par des virgules) (*.csv)**. Garde exactement le nom `entreprises.csv`.

Choisis bien **CSV UTF-8**, sinon les accents (é, è, à) deviennent illisibles.

### 4. Publier sur GitHub

1. Sur la page du projet, clique sur **Add file → Upload files**.
2. Glisse le fichier `entreprises.csv` dans la page.
3. Écris une courte description, par exemple « Ajout de 3 entreprises », puis clique sur **Commit changes**.
4. Attends une ou deux minutes, puis ouvre l'application pour vérifier.

### 5. Ce qui se passe chez les élèves

À leur prochaine ouverture de l'application, avec internet :

- les **nouvelles entreprises** sont ajoutées automatiquement à leur liste ;
- les **cases vides** (courriel, téléphone, site…) se remplissent avec les nouvelles informations ;
- leurs **statuts, notes, historiques et modifications ne sont jamais touchés** ;
- une entreprise qu'un élève **a supprimée ne revient pas** d'elle-même. Il peut la récupérer avec « Récupérer les entreprises supprimées ».

**Retirer une entreprise** (fermée, refuse les stagiaires) : supprime sa ligne. Les nouveaux élèves ne la recevront plus. Ceux qui l'ont déjà la gardent, puisque c'est leur copie.

---

## Vérifier avant d'ajouter une entreprise

Environ deux minutes par entreprise :

- [ ] L'entreprise existe encore : son site fonctionne, ou elle a une fiche récente.
- [ ] Le courriel et le téléphone viennent de **son propre site** ou d'une offre d'emploi officielle, pas d'un annuaire douteux.
- [ ] Elle n'est pas déjà dans la liste, sous un autre nom par exemple.
- [ ] Il n'y a **aucune information personnelle** : pas de courriel personnel d'un employé, pas de commentaire sur une personne.
- [ ] La note est factuelle et utile : ce que l'entreprise fait, comment postuler.

En cas de doute, ajoute « à confirmer » dans la note.

---

## Traiter les propositions des élèves

Dans l'application, chaque fiche a un bouton **Détails** qui montre une section « Liste de départ partagée » :

- **Proposer cette entreprise** : sur une entreprise qu'un élève a ajoutée lui-même ;
- **Signaler une info à corriger** : sur une entreprise de la liste de départ.

L'élève envoie alors un courriel déjà rempli à la personne responsable. Le sujet commence par **« Suivi de stage – Nouvelle entreprise »** ou **« Suivi de stage – Correction »**. Les notes, l'historique et les noms de personnes de l'élève ne sont pas envoyés.

### Plusieurs entreprises d'un coup : « Partager mes entreprises »

Dans la section « Sortir mes données », le bouton **Partager mes entreprises** prépare un courriel adressé à la personne responsable, avec **seulement les entreprises que l'élève a ajoutées lui-même**. Pour chaque entreprise : nom, catégorie, ville, courriel, téléphone, site web et adresse. Le profil, les statuts, les notes, l'historique et les noms de personnes ne sont jamais inclus. Le sujet est **« Entreprises à ajouter à la liste de départ »**.

Au-delà d'environ 15 entreprises, le message est trop long : l'application propose alors un fichier CSV, que l'élève envoie en pièce jointe.

### Ajouter ce que tu reçois : « Coller une liste reçue par courriel »

1. Ouvre le courriel reçu et copie tout son texte (Ctrl+A, puis Ctrl+C). Un courriel transféré fonctionne aussi.
2. Dans l'application, section « Ajouter des données », clique sur **Coller une liste reçue par courriel**.
3. Colle le texte, puis clique sur **Ajouter ces entreprises aux Stages**.

Les entreprises s'ajoutent à ton onglet Stages. Celles que tu as déjà ne sont pas recopiées. Ensuite, vérifie-les avec la liste ci-dessus, et seulement celles qui passent la vérification vont dans `entreprises.csv`. Pour un fichier CSV reçu en pièce jointe, utilise plutôt **Ouvrir une sauvegarde ou une liste**.

**Supprime le courriel une fois les entreprises ajoutées**, corbeille comprise : il contient l'adresse de l'élève.

**Conseils :**

- Crée un filtre dans ta boîte de courriel pour ranger automatiquement les messages dont le sujet commence par « Suivi de stage – » ou « Entreprises à ajouter ».
- Pas besoin de répondre au jour le jour. Une mise à jour au début de chaque session de stages suffit : regroupe les propositions, vérifie-les avec la liste ci-dessus, ajoute-les au CSV, publie.

---

## Changer de responsable (passation)

### Donner l'accès au projet GitHub

Sur la page du projet : **Settings → Collaborators → Add people**, puis ajoute le compte GitHub de la nouvelle personne.

**Évite de « transférer » le projet** (Settings → Danger Zone → Transfer). Le lien de l'application changerait, et les applications déjà installées sur les téléphones pointeraient vers l'ancienne adresse. Ajouter un collaborateur garde le même lien.

### Changer l'adresse qui reçoit les propositions

Elle est écrite dans `index.html`.

1. Sur GitHub, ouvre `index.html` et clique sur le crayon (**Edit this file**).
2. Cherche `const RESP=` (Ctrl+F).
3. Tu verras : `const RESP=["yanikbergeron96","gmail.com"].join("@");`
4. Remplace les deux parties par celles de la nouvelle adresse. Par exemple, pour `stages.ti@exemple.com`, écris `["stages.ti","exemple.com"]`. L'adresse est séparée en deux pour compliquer la tâche aux robots qui ramassent des adresses courriel sur le web.
5. Clique sur **Commit changes**.

L'idéal est une adresse réservée à l'application, comme une boîte Gmail créée pour ça. On peut la passer d'une personne à l'autre sans partager son courriel personnel.

---

## Données et vie privée

- Tout ce que l'élève entre (profil, statuts, notes, historique) reste **dans son navigateur, sur son appareil**. Rien n'est envoyé sur GitHub ni ailleurs.
- Le téléphone et l'ordinateur ne se synchronisent pas. Pour passer de l'un à l'autre : **Sauvegarder mes données** sur un appareil, puis **Ouvrir une sauvegarde ou une liste → « C'est ma sauvegarde »** sur l'autre.
- Le fichier de sauvegarde contient le profil et toutes les fiches de l'élève. **On ne l'envoie à personne**, et l'application le rappelle sur le bouton. Pour envoyer des entreprises à la personne responsable, on utilise **Partager mes entreprises**. Pour partager une liste d'entreprises entre élèves, l'autre personne choisit **« C'est le fichier de quelqu'un d'autre »** : seules les entreprises sont ajoutées, sans les notes ni le profil.
- **Loi 25** (protection des renseignements personnels au Québec) : la personne responsable ne reçoit que des informations publiques d'entreprises. Elle ne garde aucune sauvegarde d'élève, et supprime les courriels reçus une fois les entreprises ajoutées. Le principe : ne recueillir que ce dont on a besoin.

---

## Modifier l'application elle-même

Toute l'application tient dans `index.html` : le texte, les boutons et le fonctionnement. Avant de publier un changement, teste-le en ouvrant le fichier dans Chrome sur ton ordinateur.

`index.html` contient aussi une copie de secours de la liste d'entreprises. Elle sert seulement la toute première fois que l'application s'ouvre sans internet. La vraie liste est `entreprises.csv`.

---

## Licence

© 2026 Yanik Bergeron. Ce projet est sous licence **Creative Commons Attribution – Pas d'utilisation commerciale 4.0 (CC BY-NC 4.0)**.

- ✅ Tu peux utiliser, partager et modifier l'application, par exemple pour l'adapter à ton école ou à ton programme.
- ✅ Garde le crédit à l'auteur (Yanik Bergeron) et un lien vers la licence.
- ❌ Pas d'utilisation commerciale (vente, revente, service facturé) sans l'autorisation écrite de l'auteur.

Détails dans le fichier [`LICENSE`](LICENSE) et sur https://creativecommons.org/licenses/by-nc/4.0/deed.fr

