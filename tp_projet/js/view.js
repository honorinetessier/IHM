// La vue : construit l'écran avec Bootstrap et expose des méthodes pour le modifier.
// Elle ne contient aucune logique métier.
class View {

  constructor(){

    // --- Conteneur de la page ---
    const nodeParent = document.querySelector('#outer');
    nodeParent.innerHTML = ""; // nettoie le contenu existant

    // Classes Bootstrap : centre l'écran du téléphone sur fond sombre
    nodeParent.className = "d-flex justify-content-center align-items-center min-vh-100 bg-dark";

    // --- "Écran de téléphone" ---
    this.div = document.createElement('div');
    this.div.className = "d-flex flex-column p-3 text-white rounded-4 shadow-lg w-100 mx-auto";
    // Styles inline conservés : couleur personnalisée et hauteurs (pas d'équivalent Bootstrap exact)
    this.div.style.backgroundColor = "#113c8c";
    this.div.style.maxWidth = "450px";
    this.div.style.height = "90vh";
    this.div.style.maxHeight = "850px";

    this.div.innerHTML = `

      <!-- ===== HAUT DE LA PAGE : titre + bouton info ===== -->
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h3 class="m-0 fw-bold">Lombarderie</h3>
          <small class="text-uppercase fw-bold">Nantes Université</small>
        </div>
        <div class="rounded-circle d-flex justify-content-center align-items-center text-bg-primary"
             style="width: 32px; height: 32px;">
          <span>i</span>
        </div>
      </div>

      <!-- ===== BARRE DE RECHERCHE (non interactive pour l'instant) ===== -->
      <div class="mb-3">
        <div class="input-group">
          <span class="input-group-text bg-dark border-secondary text-secondary">🔍</span>
          <input type="text" class="form-control bg-dark border-secondary text-white shadow-none"
                 placeholder="Rechercher une salle, un bâtiment, un service ..." readonly>
        </div>
      </div>

      <!-- ===== ZONE DU PLAN (position-relative : sert de repère aux éléments positionnés) ===== -->
      <div id="map-container" class="flex-grow-1 bg-white rounded-4 position-relative mb-3 overflow-hidden shadow-sm"
           style="min-height: 300px;">

        <!-- Image du plan -->
        <img src="images/plan.jpg" alt="Plan du campus"
             class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover">

        <!-- ===== LÉGENDE AVEC FILTRES (en haut à droite) ===== -->
        <div class="position-absolute top-0 end-0 m-2 bg-white text-dark p-2 rounded-3 shadow small z-2">
          <div class="form-check mb-1">
            <input class="form-check-input" type="checkbox" id="filter-batiment" checked role="button">
            <label class="form-check-label fw-bold text-primary" for="filter-batiment">Bâtiment</label>
          </div>
          <div class="form-check mb-1">
            <input class="form-check-input" type="checkbox" id="filter-service" checked role="button">
            <label class="form-check-label fw-bold text-success" for="filter-service">Service</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="filter-salle" checked role="button">
            <label class="form-check-label fw-bold text-warning" for="filter-salle">Salle / TP</label>
          </div>
        </div>

        <!-- ===== MARQUEURS : BÂTIMENTS (classe marker-bat) =====
             Seules top/left/taille restent en inline : ce sont des positions en % propres au plan -->
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-primary fw-bold shadow-sm marker-bat"
             style="top: 36%; left: 24%; width: 23px; height: 23px; font-size: 0.7rem;" title="Bâtiment 1">1</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-primary fw-bold shadow-sm marker-bat"
             style="top: 27%; left: 12%; width: 23px; height: 23px; font-size: 0.7rem;" title="Bâtiment 2">2</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-primary fw-bold shadow-sm marker-bat"
             style="top: 50%; left: 35%; width: 23px; height: 23px; font-size: 0.7rem;" title="Bâtiment 15">15</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-primary fw-bold shadow-sm marker-bat"
             style="top: 48%; left: 40%; width: 23px; height: 23px; font-size: 0.7rem;" title="Bâtiment 14">14</div>

        <!-- ===== MARQUEURS : SALLES (classe marker-salle) ===== -->
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 37%; left: 21%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi A">A</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 34%; left: 27%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi B">B</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 33%; left: 30%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi C">C</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 34%; left: 35%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi D">D</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 33%; left: 39%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi E">E</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 50%; left: 50%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi F">F</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 51%; left: 47%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi G">G</div>
        <div class="position-absolute z-1 rounded-circle d-flex justify-content-center align-items-center text-bg-warning fw-bold shadow-sm marker-salle"
             style="top: 52%; left: 44%; width: 23px; height: 23px; font-size: 0.65rem;" title="Amphi H">H</div>

        <!-- ===== MARQUEURS : SERVICES (classe marker-ser) ===== -->
        <div class="position-absolute z-1 rounded-pill px-2 py-1 d-flex justify-content-center align-items-center text-bg-success fw-bold shadow-sm marker-ser"
             style="top: 50%; left: 21%; font-size: 0.65rem;" title="Bibliothèque Universitaire">BU</div>
        <div class="position-absolute z-1 rounded-pill px-2 py-1 d-flex justify-content-center align-items-center text-bg-success fw-bold shadow-sm marker-ser"
             style="top: 75%; left: 10%; font-size: 0.65rem;" title="Restaurant Universitaire">RU</div>
        <div class="position-absolute z-1 rounded-pill px-2 py-1 d-flex justify-content-center align-items-center text-bg-success fw-bold shadow-sm marker-ser"
             style="top: 50%; left: 67%; font-size: 0.65rem;" title="Club d'Aviron">AV</div>

        <!-- ===== FENÊTRE D'INFORMATION (cachée par d-none au départ) ===== -->
        <div id="sheet" class="position-absolute bottom-0 start-0 end-0 bg-white text-dark rounded-top-4 shadow-lg p-3 z-3 d-none">
          <!-- En-tête : nom du lieu + boutons rétrécir / fermer -->
          <div class="d-flex justify-content-between align-items-center">
            <h5 id="sheet-title" class="m-0 fw-bold"></h5>
            <div>
              <button id="sheet-toggle" class="btn btn-sm btn-light me-1" title="Rétrécir">▾</button>
              <button id="sheet-close" class="btn btn-sm btn-light" title="Fermer">✕</button>
            </div>
          </div>
          <!-- Corps : description + bouton itinéraire non interactif (disabled) -->
          <div class="mt-2">
            <p id="sheet-desc" class="mb-3 small text-secondary"></p>
            <button class="btn btn-primary w-100" disabled>Itinéraire</button>
          </div>
        </div>

        <!-- ===== BOUTON POUR ROUVRIR LA FENÊTRE RÉTRÉCIE (caché au départ) ===== -->
        <button id="sheet-reopen"
                class="btn btn-sm btn-light shadow position-absolute bottom-0 start-50 translate-middle-x mb-2 z-3 d-none"></button>
      </div>

      <!-- ===== BAS DE LA PAGE : navigation ===== -->
      <div class="d-flex justify-content-around align-items-center pt-2 border-top border-secondary text-center small">
        <div class="text-primary fw-bold"><span>CARTE</span></div>
        <div class="fw-bold"><span>RECHERCHE</span></div>
        <div class="fw-bold"><span>MES LIEUX</span></div>
      </div>
    `;

    nodeParent.appendChild(this.div);

    // Rend les marqueurs cliquables : identifiant = texte du marqueur ("A", "1", "BU"...)
    this.div.querySelectorAll('.marker-bat, .marker-salle, .marker-ser').forEach(el => {
      el.dataset.id = el.textContent.trim();
      el.setAttribute('role', 'button'); // Bootstrap affiche alors le curseur "main"
    });

    // Références gardées pour les méthodes ci-dessous
    this.sheet = this.div.querySelector('#sheet');
    this.reopen = this.div.querySelector('#sheet-reopen');
  }

  // Affiche la fenêtre avec le nom et la description du lieu
  showSheet(element){
    this.div.querySelector('#sheet-title').textContent = element.name;
    this.div.querySelector('#sheet-desc').textContent = element.description;
    this.sheet.classList.remove('d-none');
  }

  // Cache la fenêtre
  hideSheet(){
    this.sheet.classList.add('d-none');
  }

  // Affiche le bouton de réouverture avec le nom du lieu
  showReopen(name){
    this.reopen.textContent = "▴ " + name;
    this.reopen.classList.remove('d-none');
  }

  // Cache le bouton de réouverture
  hideReopen(){
    this.reopen.classList.add('d-none');
  }
}