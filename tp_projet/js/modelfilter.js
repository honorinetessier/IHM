//cache/affiche les différetes classess (salles,bâtiment,service )
class ModelFilter extends Observable {

    constructor(){
        super();
        this.batiment =true; //affiche par défault 
        this.salle=true; 
        this.service =true; 

    }

    setBat(status){
        this.batiment=status; //true ou false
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
