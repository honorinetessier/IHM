

// implementation class

class Model extends Observable {

    constructor(){
        super();
        this.batiment =true; 
        this.salle=true; 
        this.service =true; 

    }

    setBat(status){
        this.batiment=status;
        this.notifyObservers();
    }

    setSalle(status){
        this.salle=status;
        this.notifyObservers();
    }

    setSer(status){
        this.service=status;
        this.notifyObservers();
    }
}
