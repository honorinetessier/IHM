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
        
        <!-- Petite case blanche flottante (bien intégrée en bas à droite DE LA CARTE) -->
        <div class="position-absolute bg-white text-dark p-2 rounded-3 shadow" style="bottom: 12px; right: 12px; font-size: 0.75rem; z-index: 10;">
          <div class="form-check mb-1">
            <input class="form-check-input" type="checkbox" id="filter-batiment" checked>
            <label class="form-check-label" for="filter-batiment">Bâtiment</label>
          </div>
          <div class="form-check mb-1">
            <input class="form-check-input" type="checkbox" id="filter-service" checked>
            <label class="form-check-label" for="filter-service">Service</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="filter-salle" checked>
            <label class="form-check-label" for="filter-salle">Salle / TP</label>
          </div>
        </div>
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