class View {

  constructor(){

    let nodeParent = document.querySelector('#outer');

    nodeParent.innerHTML = ""; // Nettoie le contenu existant

    nodeParent.style.minHeight = "100vh";
    nodeParent.style.display = "flex";
    nodeParent.style.justifyContent = "center";
    nodeParent.style.alignItems = "center";
    nodeParent.style.backgroundColor = "#1a1a1a";

    this.div = document.createElement('div');
    // Conteneur principal simulant l'écran du téléphone
    this.div.className = "d-flex flex-column p-3 text-white rounded-4 shadow-lg";
    this.div.style.backgroundColor = "#113c8c"; // Fond sombre type Figma
    this.div.style.maxWidth = "450px";
    this.div.style.width = "100%";
    this.div.style.height = "90vh"; 
    this.div.style.maxHeight = "850px";
    this.div.style.margin = "0 auto";

    this.div.innerHTML = `
      <!-- haut de la page-->
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h3 class="m-0 fw-bold" style="color: #ffffff;">Lombarderie</h3>
          <small class="text-uppercase text-white fw-bold" 
          style="font-size: 0.75rem; letter-spacing: 1px;">Nantes Université</small>
        </div>
        <div class="rounded-circle d-flex justify-content-center align-items-center" 
        style="width: 32px; height: 32px; background-color: #3b82f6; color: white;">
          <span>i</span>
        </div>
      </div>

      <!-- barre de recherche -->
      <div class="mb-3">
        <style>
          .form-control::placeholder {
            color: #adb5bd !important;
            opacity: 1 !important;
          }
        </style>
        <div class="input-group">
          <span class="input-group-text bg-dark border-secondary text-muted"><i class="bi bi-search">🔍</i></span>
          <input type="text" class="form-control bg-dark border-secondary text-white" placeholder="Rechercher une salle, un bâtiment, un service ..." readonly style="box-shadow: none;">
        </div>
      </div>

      <!-- Zone pour le plan -->
      <div id="map-container" class="flex-grow-1 bg-white rounded-4 position-relative mb-3 overflow-hidden shadow-sm" style="min-height: 300px;">
        <!-- Image du plan -->
        <img src="images/plan.jpg" alt="Plan du campus" class="w-100 h-100" style="object-fit: cover; position: absolute; top: 0; left: 0;">
        
      <!--légende avec filtrage-->
        <div class="position-absolute bg-white text-dark p-2 rounded-3 shadow" style="bottom: 12px; right: 12px; font-size: 0.75rem; z-index: 10;">
          <div class="form-check mb-1">
            <input class="form-check-input" type="checkbox" id="filter-batiment" checked style="cursor: pointer;">
            <label class="form-check-label fw-bold" style="color: #3b82f6;" for="filter-batiment">Bâtiment</label>
          </div>
          <div class="form-check mb-1">
            <input class="form-check-input" type="checkbox" id="filter-service" checked style="cursor: pointer;">
            <label class="form-check-label fw-bold" style="color: #20b631;" for="filter-service">Service</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="filter-salle" checked style="cursor: pointer;">
            <label class="form-check-label fw-bold" style="color: #f97316;" for="filter-salle">Salle / TP</label>
          </div>
        </div>


        <!--batiment-->
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-bat" style="top: 36%; 
        left: 24%; width: 23px; height: 23px; background-color: #3b82f6; font-size: 0.7rem; font-weight: bold; z-index: 5;" title="Bâtiment 1">1</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-bat" style="top: 27%; 
        left: 12%; width: 23px; height: 23px; background-color: #3b82f6; font-size: 0.7rem; font-weight: bold; z-index: 5;" title="Bâtiment 2">2</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-bat" style="top: 50%; 
        left: 35%; width: 23px; height: 23px; background-color: #3b82f6; font-size: 0.7rem; font-weight: bold; z-index: 5;" title="Bâtiment 15">15</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-bat" style="top: 48%; 
        left: 40%; width: 23px; height: 23px; background-color: #3b82f6; font-size: 0.7rem; font-weight: bold; z-index: 5;" title="Bâtiment 14">14</div>
       

       <!--salles-->
       <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 37%; 
       left: 21%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi A">A</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 34%; 
        left: 27%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi B">B</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 33%; 
        left: 30%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi C">C</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 34%; 
        left: 35%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi D">D</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 33%; 
        left: 39%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi E">E</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 50%; 
        left: 50%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi F">F</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 51%; 
        left: 47%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi G">G</div>
        <div class="position-absolute text-white rounded-circle d-flex justify-content-center align-items-center shadow-sm marker-salle" style="top: 52%; 
        left: 44%; width: 23px; height: 23px; background-color: #f97316; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Amphi H">H</div>

        <!--service-->
        <div class="position-absolute text-white rounded-pill px-2 py-1 shadow-sm d-flex justify-content-center align-items-center marker-ser" style="top: 50%; 
        left: 21%; background-color: #20b631; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Bibliothèque Universitaire">BU</div>
        <div class="position-absolute text-white rounded-pill px-2 py-1 shadow-sm d-flex justify-content-center align-items-center marker-ser" style="top: 75%; 
        left: 10%; background-color: #20b631; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Restaurant Universitaire">RU</div>
        <div class="position-absolute text-white rounded-pill px-2 py-1 shadow-sm d-flex justify-content-center align-items-center marker-ser" style="top: 50%; 
        left: 67%; background-color: #20b631; font-size: 0.65rem; font-weight: bold; z-index: 5;" title="Club d'Aviron">AV</div>
      </div>


      <!-- bas de la page -->
      <div class="d-flex justify-content-around align-items-center pt-2 border-top border-secondary text-center" style="font-size: 0.85rem;">
        <div class="text-primary fw-bold">
          <div></div>
          <span>CARTE</span>
        </div>
        <div class="text-white fw-bold">
          <div></div>
          <span>RECHERCHE</span>
        </div>
        <div class="text-white fw-bold">
          <div></div>
          <span>MES LIEUX</span>
        </div>
      </div>
      
    `;

    nodeParent.appendChild(this.div);
  }
}