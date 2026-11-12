// La vue : construit l'écran avec Bootstrap et expose des méthodes pour le modifier.
// Elle ne contient aucune logique métier.
class View {

  constructor(){

    // --- Conteneur de la page ---
    const conteneurParent = document.querySelector('#outer');
    conteneurParent.innerHTML = ""; // nettoie le contenu existant

    // Classes Bootstrap : centre l'écran du téléphone sur fond sombre
    conteneurParent.className = "d-flex justify-content-center align-items-center min-vh-100 bg-dark";

    // --- "Écran de téléphone" ---
    this.ecran = document.createElement('div');
    this.ecran.className = "d-flex flex-column p-3 text-white rounded-4 shadow-lg w-100 mx-auto";
    // Styles inline conservés : couleur personnalisée et hauteurs (pas d'équivalent Bootstrap exact)
    this.ecran.style.backgroundColor = "#113c8c";
    this.ecran.style.maxWidth = "450px";
    this.ecran.style.height = "90vh";
    this.ecran.style.maxHeight = "850px";

    this.ecran.innerHTML = `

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

      <!-- La liste est positionnée sous le champ, au-dessus du plan. -->
      <div class="mb-3 position-relative z-3">
        <div class="input-group">
          <span class="input-group-text bg-dark border-secondary" aria-hidden="true">🔍</span>
          <input id="search-input" type="search" autocomplete="off"
                 class="form-control bg-dark border-secondary text-white"
                 aria-label="Rechercher un lieu" placeholder="Rechercher un lieu...">
        </div>
        <div id="search-results"
             class="list-group position-absolute top-100 start-0 end-0 mt-1 shadow"></div>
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

    conteneurParent.appendChild(this.ecran);

    // Rend les marqueurs cliquables : identifiant = texte du marqueur ("A", "1", "BU"...)
    this.ecran.querySelectorAll('.marker-bat, .marker-salle, .marker-ser').forEach(pastille => {
      pastille.dataset.id = pastille.textContent.trim();
      pastille.setAttribute('role', 'button'); // Bootstrap affiche alors le curseur "main"
    });

    // Références gardées pour les méthodes ci-dessous
    this.champRecherche = this.ecran.querySelector('#search-input');
    this.listeSuggestions = this.ecran.querySelector('#search-results');
    this.plan = this.ecran.querySelector('#map-container');
    this.fiche = this.ecran.querySelector('#sheet');
    this.boutonReouverture = this.ecran.querySelector('#sheet-reopen');
  }

  // Le modèle transmet des identifiants et des noms. La vue en fait des boutons.
  // Remplacer les anciens boutons évite de cumuler les résultats à chaque frappe.
  afficherSuggestions(resultats) {
    this.listeSuggestions.replaceChildren();
    for (const { identifiant, nom } of resultats) {
      const bouton = document.createElement('button');
      bouton.type = 'button';
      bouton.className = 'list-group-item list-group-item-action';
      bouton.textContent = nom;
      // Le clic utilisera cet identifiant, même si le nom affiché est plus long.
      bouton.dataset.id = identifiant;
      this.listeSuggestions.appendChild(bouton);
    }
  }

  // Agrandit l'élément quand on clique dessus 
  highlightMarker(identifiant) {
    const pastilles = this.ecran.querySelectorAll('.marker-salle, .marker-ser, .marker-bat');

    pastilles.forEach(pastille => {
      const selectionnee = pastille.dataset.id === identifiant;

      // Les services ont déjà un espacement Bootstrap au repos
      if (pastille.classList.contains('marker-ser')) {
        pastille.classList.toggle('px-2', !selectionnee);
        pastille.classList.toggle('py-1', !selectionnee);
      }

      // p-3 agrandit le fond, fs-6 la lettre, z-2 place la pastille au premier plan.
      pastille.classList.toggle('p-3', selectionnee);
      pastille.classList.toggle('fs-6', selectionnee);
      pastille.classList.toggle('z-2', selectionnee);
    });
  }

  // Affiche la fenêtre avec le nom et la description du lieu
  showSheet(lieu){
    this.ecran.querySelector('#sheet-title').textContent = lieu.nom;
    this.ecran.querySelector('#sheet-desc').textContent = lieu.description;
    this.fiche.classList.remove('d-none');
  }

  // Cache la fenêtre
  hideSheet(){
    this.fiche.classList.add('d-none');
  }

  // Affiche le bouton de réouverture avec le nom du lieu
  showReopen(nom){
    this.boutonReouverture.textContent = "▴ " + nom;
    this.boutonReouverture.classList.remove('d-none');
  }

  // Cache le bouton de réouverture
  hideReopen(){
    this.boutonReouverture.classList.add('d-none');
  }
}
