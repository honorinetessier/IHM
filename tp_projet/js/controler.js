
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

class Controler {

  constructor(model){
    this.view = new View();
    this.model = model;

    // Observateur
    let updateFilter = new UpdateFilter(this.view);
    this.model.addObserver(updateFilter);

    // Écoute des checkboxes de la légende
    const checkBat = document.getElementById('filter-batiment');
    const checkSalle = document.getElementById('filter-salle');
    const checkSer = document.getElementById('filter-service');

    if (checkBat) {
      checkBat.addEventListener('change', (e) => {
        this.model.setBat(e.target.checked);
      });
    }

    if (checkSalle) {
      checkSalle.addEventListener('change', (e) => {
        this.model.setSalle(e.target.checked);
      });
    }

    if (checkSer) {
      checkSer.addEventListener('change', (e) => {
        this.model.setSer(e.target.checked);
      });
    }
  }
}
