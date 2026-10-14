
class View {

  constructor(){

    this.div = document.createElement('div');

    //classe bootstrap pour centrer et espacer proprement 
    this.div.className = "container text-center my-4 p-4 border rounded shadow-sm bg-light";

    this.div.innerHTML = `
      <div class="d-flex justify-content-center align-items-center gap-3">
        <button id="buttonMinus" class="btn btn-danger btn-lg">-</button>
        <p id="valueX" class="fs-3 fw-bold px-3">0</p>
        <button id="buttonPlus" class="btn btn-success btn-lg">+</button>
      </div>
    
    `;


    this.buttonPlus=this.div.querySelector('#buttonPlus');
    this.buttonMinus=this.div.querySelector('#buttonMinus');
    this.valueX=this.div.querySelector('#valueX'); 


    let nodeParent = document.querySelector('#outer');
    nodeParent.appendChild(this.div);
  }
}
