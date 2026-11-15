class UpdateFilter extends Observer { 
  constructor(view) {
    super();
    this.view = view;
  }

  update(modelFilter) {
    this.afficherCategorie('.marker-bat', modelFilter.batiment);
    this.afficherCategorie('.marker-salle', modelFilter.salle);
    this.afficherCategorie('.marker-ser', modelFilter.service);
  }

  afficherCategorie(pastille_categories, visible) {
    for (const pastille of this.view.plan.querySelectorAll(pastille_categories)) {
      pastille.classList.toggle('d-none', !visible); 
      //d-none classe bootstrap pour cacher un élément et toggle une méthode javascript qui modifie les classes d'un élément HTML  
      //si visible est false alors on ajoute d-none pour cacher la pastille
      //si vaut true on enlève d-none
    }
  }
}

class UpdateSelection extends Observer {
  constructor(view) {
    super();
    this.view = view;
  }

  update(modelSelection) {
    const identifiant = modelSelection.identifiantSelectionne; //par exemple A pour l'amphi A 
    //si l'identifiant vaut null, toutes les pastilles reprennent leur taille normale
    this.view.highlightMarker(identifiant); //highlightmarker méthode bootstrap pour modifier la taille de la pastille 
    if (modelSelection.etatFiche === "fermee") {
      this.view.hideSheet(); //cache la fenetre d'information 
      this.view.hideReopen(); //cache le bouton de réouverture  
      return;
    }

    const lieu = modelSelection.getElement(identifiant);
    if (modelSelection.etatFiche === "ouverte") {
      this.view.showSheet(lieu); //affiche les informations 
      this.view.hideReopen(); 
    } else {
      this.view.hideSheet();
      this.view.showReopen(lieu.nom); //affiche le bouton de réouverture
    }
  }
}


class UpdateSearch extends Observer {
  constructor(view) {
    super();
    this.view = view;
  }

  update(modelSearch) {
    this.view.afficherSuggestions(modelSearch.resultats);
  }
}


class Controler {
  constructor(modelFilter, modelSelection, modelSearch) {
    this.view = new View();

    modelFilter.addObserver(new UpdateFilter(this.view));
    modelSelection.addObserver(new UpdateSelection(this.view));
    modelSearch.addObserver(new UpdateSearch(this.view));

    //récupère les cases à chocher pour modelSelection et écoute sur ces cases 
    const caseBatiment = this.view.ecran.querySelector('#filter-batiment');
    const caseSalle = this.view.ecran.querySelector('#filter-salle');
    const caseService = this.view.ecran.querySelector('#filter-service');
    caseBatiment.addEventListener('change', () => modelFilter.setBat(caseBatiment.checked));
    caseSalle.addEventListener('change', () => modelFilter.setSalle(caseSalle.checked));
    caseService.addEventListener('change', () => modelFilter.setSer(caseService.checked));


    //une seul écoute sur tout le plan, clic donnée avec evenement.target, data.id cherche l'élément html
    //par exemple si on clic sur A, trouve l'élément qui a data.id="A"
    this.view.plan.addEventListener('click', evenement => {
      const pastille = evenement.target.closest('[data-id]');
      if (pastille) modelSelection.open(pastille.dataset.id);
    });
    //fermer, ouvrir ou replier la fenetre de description
    this.view.ecran.querySelector('#sheet-close').addEventListener('click', () => modelSelection.close()); //bouton X 
    this.view.ecran.querySelector('#sheet-toggle').addEventListener('click', () => modelSelection.openClose()); //bouton ^ de ouvert à plier 
    this.view.boutonReouverture.addEventListener('click', () => modelSelection.openClose()); //bouton ^ de plier à ouvert 


    //barre de recherche, traite la saisie 
    this.view.champRecherche.addEventListener('input', () => {
      modelSearch.rechercher(this.view.champRecherche.value);
    });

    this.view.listeSuggestions.addEventListener('click', evenement => {
      const bouton = evenement.target.closest('button[data-id]');
      if (!bouton) return; //si pas de solution de recherche stop le clic 

      const identifiant = bouton.dataset.id;
      const pastille = this.view.plan.querySelector(`[data-id="${identifiant}"]`); //on récupère la pastille qui correspond 

      //ici on vérifie que la pastille appartient à la bonne classe et que cette classe est décoché 
      //si par exemple on choisi A mais que salle est décoché, caseSalle.click() simule un clic sur la case salles et affiche donc toutes les salles 
      if (pastille.classList.contains('marker-salle') && !caseSalle.checked) caseSalle.click(); 
      if (pastille.classList.contains('marker-bat') && !caseBatiment.checked) caseBatiment.click();
      if (pastille.classList.contains('marker-ser') && !caseService.checked) caseService.click();


      modelSelection.open(identifiant); //affiche le lieu sélectionner sur le plan grace à modelSelection 
      this.view.champRecherche.value = ""; //efface le texte visible dans la barre
      modelSearch.rechercher(""); //vide les résultats 
    });
  }
}
