// Point de départ : les scripts de index.html sont chargés dans leur ordre d’apparition.
// Chaque clé est le texte de la pastille. Le nom sert aux suggestions et à la fiche.
// La description apparaît lorsqu’on sélectionne un lieu.
const lieux = {
  "A": { nom: "Amphi A", description: "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
  "B": { nom: "Amphi B", description: "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
  "C": { nom: "Amphi C", description: "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
  "D": { nom: "Amphi D", description: "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
  "E": { nom: "Amphi E", description: "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
  "F": { nom: "Amphi F", description: "Amphithéâtre de taille moyenne, bâtiment 14, capacité 200 places." },
  "G": { nom: "Amphi G", description: "Amphithéâtre de taille moyenne, bâtiment 14, capacité 200 places." },
  "H": { nom: "Amphi H", description: "Amphithéâtre de taille moyenne, bâtiment 14, capacité 200 places." },
  "1" : {nom: "Bât 1", description: "Bâtiment 1, contient les amphithéâtres A,B,C,D et E."},
  "2" : {nom: "Bât 2", description: "Bâtiment 2."},
  "14" : {nom: "Bât 14", description: "Bâtiment 14, contient les amphithéâtres F,G et H."},
  "15" : {nom: "Bât 15", description: "Bâtiment 15."},
  "BU" : {nom: "BU", description: "Bibliothèque Universitaire, ouverte du Lundi au Samedi de 8h à 20h."},
  "RU" : {nom: "RU", description: "Restaurant Universitaire, ouvert du Lundi au Vendredi de 11h30 à 14h."},
  "AV" : {nom: "AV", description: "Base d'Aviron."}
};

// Les deux modèles partagent le même catalogue de lieux.
// Ajouter ou corriger un nom ici met à jour la recherche et la fiche.
const modeleFiltre = new ModelFilter();
const modeleSelection = new ModelSelection(lieux);
const modeleRecherche = new ModelSearch(lieux);

// Le contrôleur construit la vue, branche les événements et enregistre les observateurs.
const controleur = new Controler(modeleFiltre, modeleSelection, modeleRecherche);
