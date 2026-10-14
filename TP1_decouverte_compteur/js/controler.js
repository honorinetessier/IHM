
// class Update
class UpdateTxt extends Observer {
  constructor(view){
    super();
    this.view = view;
  }

  update(observable, object){ //récupère la nouvelle valeur de x (observable.x) et l'injecte dans la vue (this.view.valueX.textContent)
    this.view.valueX.textContent = observable.x ; 
  }
}

class UpdateDisable extends Observer {
  constructor(view){
    super();
    this.view=view;
  }

  update(observable,object){
    this.view.buttonPlus.disabled = observable.x == Model.max;
    this.view.buttonMinus.disabled = observable.x == Model.min; 
  }
}

class Controler {

  constructor(model){

      this.view = new View();
      this.model = model;

      // update
      let updateTxt = new UpdateTxt(this.view);
      this.model.addObserver(updateTxt); //met un observeur sur le updatetxt 

      let updateDisable = new UpdateDisable(this.view) ; 
      this.model.addObserver(updateDisable); 

      //  action
      let actionPlus = (event) => {
        this.model.plusX();
      }

      let actionMinus = (event) => {
        this.model.minusX(); 
      }

      this.view.buttonPlus.addEventListener('click',actionPlus); //ecoute les clics 
      this.view.buttonMinus.addEventListener('click',actionMinus); 


  }
}
