//affiche un élément en gros sur le plan quand on le sélectionne et sa description 
class ModelSelection extends Observable {
  constructor(lieux) {
    super();
    this.lieux = lieux; //lieux du main 
    this.identifiantSelectionne = null;
    this.etatFiche = "fermee"; //on ferme la fenêtre par défault car pas de salle sélectionné 
  }

  //par exemple la clé "A" donne accès au nom et à la description de l'amphi A.
  getElement(identifiant) {
    return this.lieux[identifiant];
  }

  open(identifiant) {
    this.identifiantSelectionne = identifiant;
    this.etatFiche = "ouverte";
    this.notifyObservers();
  }

  close() {
    this.etatFiche = "fermee";
    this.identifiantSelectionne = null;
    this.notifyObservers();
  }

  openClose() {
    if (this.etatFiche === "ouverte") {
      this.etatFiche = "repliee";
    } else if (this.etatFiche === "repliee") {
      this.etatFiche = "ouverte";
    }
    this.notifyObservers();
  }
}
