

// implementation class

class ModelSelection extends Observable {

    constructor(){
        super();

        this.selected = null  //A pour amphi A, RU pour resto universitaire ...
        this.state = "closed" //closed, open et collapsed

        this.elements = {
            "A": { name: "Amphi A", description : "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
            "B": { name: "Amphi B", description : "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
            "C": { name: "Amphi C", description : "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
            "D": { name: "Amphi D", description : "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
            "E": { name: "Amphi E", description : "Grand amphithéâtre, bâtiment 1, capacité 300 places." },
            "F": { name: "Amphi F", description : "Moyen amphithéâtre, bâtiment 14, capacité 200 places." },
            "G": { name: "Amphi G", description : "Moyen amphithéâtre, bâtiment 14, capacité 200 places." },
            "H": { name: "Amphi H", description : "Moyen amphithéâtre, bâtiment 14, capacité 200 places." },
            "1" : {name : "Bât 1", description : "Bâtiment 1, contient les amphithéâtre A,B,C,D et E."}, 
            "2" : {name : "Bât 2", description : "Bâtiment 2."}, 
            "14" : {name : "Bât 14", description : "Bâtiment 14, contient les amphithéâtre F,G et H."}, 
            "15" : {name : "Bât 15", description : "Bâtiment 15."}, 
            "BU" : {name : "BU", description : "Bibliothèque Universitaire, ouverte du Lundi au Samedi de 8h à 20h."},
            "RU" : {name : "RU", description : "Restaurant Universitaire, ouvert du Lundi au Vendredi le midi."},
            "AV" : {name : "AV", description : "Base d'Aviron."}
            
        }; 
    }

    getElement(id){ //id = A/B/AV ...
        return this.elements[id]; 
    }

    open(id){
        this.selected = id; 
        this.state = "open"; 
        this.notifyObservers(); 
    }

    close(){
        this.state="closed";
        this.notifyObservers(); 
    }

    openClose(){
        if(this.state == "open"){
            this.state = "collapsed"; 
        } else if (this.state== "collapsed"){
            this.state="open"; 
        }
        this.notifyObservers(); 
    }
}
