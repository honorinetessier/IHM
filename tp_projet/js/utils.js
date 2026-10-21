// utils classes

class Observable {

  constructor(){ 
    this.observers=[]; 
  }

  addObserver(observer){
    this.observers.push(observer);
  }

  //permet de mettre à jour la vue ensuite
  //comme le updatetxt est dans la liste, le x est bien mis à jour dans la vue 
  notifyObservers(object = null){
    for (let observer of this.observers) {
      observer.update(this,object) ; 
    }
  }

  clearObservers(){
    this.observers = [];
  }

  removeObserver(observer){
    for (let i=0; i<this.observers.length; i++){
      if (this.observers[i]==observer){
        this.observers.splice(i,1) 
        break ; 
      }
    }
  }
}

class Observer {
  update(observable, object){
    
  }
}
