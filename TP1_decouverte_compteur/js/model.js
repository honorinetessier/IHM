

// implementation class

class Model extends Observable {

    static max = 10;
    static min = 0; 

    constructor(){
        super();
        this.x=0;

    }

    setX(x){
        if(this.x!=x && x<=Model.max && x>=Model.min){
            this.x = x;
            this.notifyObservers();
        }
    }

    plusX(){
        this.setX(this.x + 1); 
    }

    minusX(){
        this.setX(this.x -1); 
    }
}
