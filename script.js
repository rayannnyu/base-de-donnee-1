// --- NAVIGATION ---
function goTo(screenId) {
    document.getElementById('hub-menu').style.display = 'none';
    document.getElementById('screen-database').style.display = 'none';
    document.getElementById('screen-settings').style.display = 'none';

    if (screenId === 'hub') {
        document.getElementById('hub-menu').style.display = 'flex';
    } else if (screenId === 'database') {
        document.getElementById('screen-database').style.display = 'block';
    } else if (screenId === 'settings') {
        document.getElementById('screen-settings').style.display = 'flex';
    }
}

// --- LOGIQUE PROFILS ---
let profiles = [];
let currentEditId = null;
let currentImageData = "";

function openModal() { resetForm(); document.getElementById('profile-modal').style.display = 'flex'; }
function closeModal() { document.getElementById('profile-modal').style.display = 'none'; }
function triggerFileInput() { document.getElementById('file-input').click(); }

function previewImage(event) {
    const reader = new FileReader();
    reader.onload = () => {
        currentImageData = reader.result;
        document.getElementById('photo-preview').style.backgroundImage = `url(${currentImageData})`;
    };
    reader.readAsDataURL(event.target.files[0]);
}

function saveProfile() {
    const profile = {
        id: currentEditId || Date.now(),
        nom: document.getElementById('p-nom').value,
        prenom: document.getElementById('p-prenom').value,
        tel: document.getElementById('p-tel').value,
        taille: document.getElementById('p-taille').value,
        poids: document.getElementById('p-poids').value,
        photo: currentImageData
    };
    if (currentEditId) {
        const index = profiles.findIndex(p => p.id === currentEditId);
        profiles[index] = profile;
    } else {
        profiles.push(profile);
    }
    renderProfiles(profiles);
    closeModal();
}

function renderProfiles(data) {
    const list = document.getElementById('profiles-list');
    list.innerHTML = "";
    data.forEach(p => {
        const photo = p.photo ? `style="background-image:url(${p.photo})"` : "";
        list.innerHTML += `
            <div class="profile-card">
                <div class="menu-dots" onclick="toggleDropdown(${p.id})">⋮</div>
                <div id="dropdown-${p.id}" class="dropdown-menu">
                    <button onclick="editProfile(${p.id})">[ MODIFIER ]</button>
                    <button onclick="deleteProfile(${p.id})" style="color: #FF0000">[ EFFACER ]</button>
                </div>
                <div class="profile-img" ${photo}></div>
                <h3>${p.prenom} ${p.nom}</h3>
                <p>TEL_LINK: ${p.tel}</p>
                <p>DATA: ${p.taille}cm / ${p.poids}kg</p>
            </div>
        `;
    });
}

function filterProfiles() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = profiles.filter(p => p.prenom.toLowerCase().includes(query) || p.nom.toLowerCase().includes(query));
    renderProfiles(filtered);
}

function toggleDropdown(id) {
    const menu = document.getElementById(`dropdown-${id}`);
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

function deleteProfile(id) { profiles = profiles.filter(p => p.id !== id); renderProfiles(profiles); }

function editProfile(id) {
    const p = profiles.find(prof => prof.id === id);
    currentEditId = id;
    document.getElementById('p-nom').value = p.nom;
    document.getElementById('p-prenom').value = p.prenom;
    document.getElementById('p-tel').value = p.tel;
    document.getElementById('p-taille').value = p.taille;
    document.getElementById('p-poids').value = p.poids;
    currentImageData = p.photo;
    document.getElementById('photo-preview').style.backgroundImage = p.photo ? `url(${p.photo})` : "";
    document.getElementById('profile-modal').style.display = 'flex';
}

function resetForm() {
    document.getElementById('p-nom').value = "";
    document.getElementById('p-prenom').value = "";
    document.getElementById('p-tel').value = "";
    document.getElementById('p-taille').value = "";
    document.getElementById('p-poids').value = "";
    document.getElementById('photo-preview').style.backgroundImage = "";
    currentImageData = "";
    currentEditId = null;
}