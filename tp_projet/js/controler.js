class UpdateFilter extends Observer {
  constructor(view) {
    super();
    this.view = view;
  }

  update(modeleFiltre) {
    this.afficherCategorie('.marker-bat', modeleFiltre.batiment);
    this.afficherCategorie('.marker-salle', modeleFiltre.salle);
    this.afficherCategorie('.marker-ser', modeleFiltre.service);
  }

  afficherCategorie(selecteur, visible) {
    for (const pastille of this.vue.plan.querySelectorAll(selecteur)) {
      pastille.classList.toggle('d-none', !visible); //d-none classe bootstrap pour cacher un élément, avec toggle si true affiche et false non 
    }
  }
}

class UpdateSelection extends Observer {
  constructor(vue) {
    super();
    this.vue = vue;
  }

  update(modeleSelection) {
    const identifiant = modeleSelection.identifiantSelectionne;
    //si l'identifiant vaut null, toutes les pastilles reprennent leur taille normale
    this.vue.highlightMarker(identifiant);
    if (modeleSelection.etatFiche === "fermee") {
      this.vue.hideSheet();
      this.vue.hideReopen();
      return;
    }

    const lieu = modeleSelection.getElement(identifiant);
    if (modeleSelection.etatFiche === "ouverte") {
      this.vue.showSheet(lieu);
      this.vue.hideReopen();
    } else {
      //la fiche repliée garde le nom du lieu sur le bouton de réouverture
      this.vue.hideSheet();
      this.vue.showReopen(lieu.nom);
    }
  }
}


class UpdateSearch extends Observer {
  constructor(vue) {
    super();
    this.vue = vue;
  }

  update(modeleRecherche) {
    this.vue.afficherSuggestions(modeleRecherche.resultats);
  }
}


class Controler {
  constructor(modeleFiltre, modeleSelection, modeleRecherche) {
    this.vue = new View();

    //chaque modele avertit son propre observateur
    modeleFiltre.addObserver(new UpdateFilter(this.vue));
    modeleSelection.addObserver(new UpdateSelection(this.vue));
    modeleRecherche.addObserver(new UpdateSearch(this.vue));

    const caseBatiment = this.vue.ecran.querySelector('#filter-batiment');
    const caseSalle = this.vue.ecran.querySelector('#filter-salle');
    const caseService = this.vue.ecran.querySelector('#filter-service');

    //une case cochée transmet true au modèle de filtre
    caseBatiment.addEventListener('change', () => modeleFiltre.setBat(caseBatiment.checked));
    caseSalle.addEventListener('change', () => modeleFiltre.setSalle(caseSalle.checked));
    caseService.addEventListener('change', () => modeleFiltre.setSer(caseService.checked));

    //un seul écouteur sur le plan traite les clics sur toutes les pastilles
    this.vue.plan.addEventListener('click', evenement => {
      const pastille = evenement.target.closest('[data-id]');
      if (pastille) modeleSelection.open(pastille.dataset.id);
    });

    //la croix ferme la fiche., La flèche et le bouton de réouverture alternent son état
    this.vue.ecran.querySelector('#sheet-close').addEventListener('click', () => modeleSelection.close());
    this.vue.ecran.querySelector('#sheet-toggle').addEventListener('click', () => modeleSelection.openClose());
    this.vue.boutonReouverture.addEventListener('click', () => modeleSelection.openClose());

    //l'événement input couvre la frappe, le collage et l'effacement du texte.
    this.vue.champRecherche.addEventListener('input', () => {
      modeleRecherche.rechercher(this.vue.champRecherche.value);
    });

    // Les boutons de suggestion sont recréés après chaque frappe.
    // Leur parent reste le même, on peut donc y placer un seul écouteur de clic.
    this.vue.listeSuggestions.addEventListener('click', evenement => {
      const bouton = evenement.target.closest('button[data-id]');
      if (!bouton) return;

      const identifiant = bouton.dataset.id;
      const pastille = this.vue.plan.querySelector(`[data-id="${identifiant}"]`);

      // Si le filtre masque le lieu, cliquer sur sa case synchronise case, modèle et plan.
      if (pastille.classList.contains('marker-salle') && !caseSalle.checked) caseSalle.click();
      if (pastille.classList.contains('marker-bat') && !caseBatiment.checked) caseBatiment.click();
      if (pastille.classList.contains('marker-ser') && !caseService.checked) caseService.click();

      // Même action que lors du clic direct sur le plan.
      modeleSelection.open(identifiant);
      this.vue.champRecherche.value = "";
      modeleRecherche.rechercher("");
    });
  }
}
