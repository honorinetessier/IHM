//gère la barre de recherche et ensuite la selection du le plan 
class ModelSearch extends Observable {
  constructor(lieux) {
    super();
    this.lieux = lieux; //liste des lieux déclarer dans le main 
    this.texte = ""; //barre de recherche vide 
    this.resultats = []; //pas de résultats car barre de recherche vide au départ 
  }

  rechercher(texte) {
    this.texte = texte;
    // trim retire les espaces et gère les minuscule,  " a " et "A" donnent la même recherche 
    const saisie = texte.trim().toUpperCase();
    this.resultats = [];

    if (saisie !== "") {
      for (const [identifiant, lieu] of Object.entries(this.lieux)) {
        const suggestion = { identifiant, nom: lieu.nom };
        if (identifiant === saisie) {
          //la correspondance exacte passe devant les autres : A avant AV.
          this.resultats.unshift(suggestion);
        } else if (identifiant.startsWith(saisie)) {
          //par exemple, taper 1 propose aussi les bâtiments 14 et 15.
          this.resultats.push(suggestion);
        }
      }
    }

    //limite les propositions à 5 
    this.resultats = this.resultats.slice(0, 5);
    this.notifyObservers(); 
  }
}
