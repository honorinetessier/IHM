// Mémorise le lieu choisi et l'état de sa fiche.
// Un clic sur le plan et un clic sur une suggestion utilisent le même modèle.
class ModelSelection extends Observable {
  constructor(lieux) {
    super();
    this.lieux = lieux;
    this.identifiantSelectionne = null;
    this.etatFiche = "fermee";
  }

  // La clé "A" donne accès au nom et à la description de l'amphi A.
  getElement(identifiant) {
    return this.lieux[identifiant];
  }

  open(identifiant) {
    this.identifiantSelectionne = identifiant;
    this.etatFiche = "ouverte";
    // UpdateSelection peut maintenant actualiser la pastille et la fiche ensemble.
    this.notifyObservers();
  }

  close() {
    this.etatFiche = "fermee";
    this.identifiantSelectionne = null;
    this.notifyObservers();
  }

  // Replier garde le lieu sélectionné. Le petit bouton permet de rouvrir sa fiche.
  openClose() {
    if (this.etatFiche === "ouverte") {
      this.etatFiche = "repliee";
    } else if (this.etatFiche === "repliee") {
      this.etatFiche = "ouverte";
    }
    this.notifyObservers();
  }
}
