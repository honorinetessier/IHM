// Ce modèle calcule les suggestions à partir des identifiants inscrits sur le plan.
class ModelSearch extends Observable {
  constructor(lieux) {
    super();
    this.lieux = lieux;
    this.texte = "";
    this.resultats = [];
  }

  rechercher(texte) {
    this.texte = texte;
    // trim retire les espaces aux extrémités. " a " et "A" donnent la même recherche.
    const saisie = texte.trim().toUpperCase();
    this.resultats = [];

    if (saisie !== "") {
      for (const [identifiant, lieu] of Object.entries(this.lieux)) {
        const suggestion = { identifiant, nom: lieu.nom };
        if (identifiant === saisie) {
          // La correspondance exacte passe devant les autres : A avant AV.
          this.resultats.unshift(suggestion);
        } else if (identifiant.startsWith(saisie)) {
          // Par exemple, taper 1 propose aussi les bâtiments 14 et 15.
          this.resultats.push(suggestion);
        }
      }
    }

    // Cinq suggestions maximum pour laisser une partie du plan visible.
    this.resultats = this.resultats.slice(0, 5);
    // Même une recherche vide avertit la vue pour effacer la liste précédente.
    this.notifyObservers();
  }
}
