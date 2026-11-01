
// class Update
class UpdateFilter extends Observer {

  constructor(view){
    super();
    this.view = view;
  }

  update(observable, object){
    this.toggle('.marker-bat', observable.batiment);
    this.toggle('.marker-salle', observable.salle);
    this.toggle('.marker-ser', observable.service);
  }

  // d-none = display:none !important, il l'emporte sur d-flex
  toggle(selector, visible){
    document.querySelectorAll(selector).forEach(el => {
      el.classList.toggle('d-none', !visible);
    });
  }
}

class UpdateSelection extends Observer {
  
  constructor(view){
    super();
    this.view=view;
  }

  update(observable,object){
    const element = observable.getElement(observable.selected); 

    if (observable.state === "open") { //fenetre visible et bouton de réouverture fermé
      this.view.showSheet(element); 
      this.view.hideReopen(); 
    }else if (observable.state === "collapsed" ){  //fenetre caché et bouton de réouverture ouvert
      this.view.hideSheet()
      this.view.showReopen(element.name);
    } else { //close fenetre fermé et bouton de réouverture fermé 
      this.view.hideSheet();
      this.view.hideReopen(); 
    }
  }
}

class Controler {

  constructor(modelfilter,modelselection){
    this.view = new View();
    this.modelfilter = modelfilter;
    this.modelselection = modelselection; 

    // Observateur
    let updateFilter = new UpdateFilter(this.view);
    this.modelfilter.addObserver(updateFilter);

    let updateSelection = new UpdateSelection(this.view); 
    this.modelselection.addObserver(updateSelection); 

    // Écoute des checkboxes de la légende
    const checkBat = document.getElementById('filter-batiment');
    const checkSalle = document.getElementById('filter-salle');
    const checkSer = document.getElementById('filter-service');

    if (checkBat) {
      checkBat.addEventListener('change', (e) => {
        this.modelfilter.setBat(e.target.checked);
      });
    }

    if (checkSalle) {
      checkSalle.addEventListener('change', (e) => {
        this.modelfilter.setSalle(e.target.checked);
      });
    }

    if (checkSer) {
      checkSer.addEventListener('change', (e) => {
        this.modelfilter.setSer(e.target.checked);
      });
    }

    //clic sur un element 
    document.getElementById('map-container').addEventListener('click', (e) => {
      const marker = e.target.closest('[data-id]');
      if(marker){
        this.modelselection.open(marker.dataset.id); 
      }
    }); 

    //boutons
    document.getElementById('sheet-close').addEventListener('click', () => this.modelselection.close());
    document.getElementById('sheet-toggle').addEventListener('click', () => this.modelselection.openClose());
    document.getElementById('sheet-reopen').addEventListener('click', () => this.modelselection.openClose());

  }
}
