// Data Wisata
const tourismData = [
    {
        id: 1,
        name: "Pantai Kuta Bali",
        location: "Bali",
        category: "pantai",
        image: "https://files.catbox.moe/uzmkbh.jpg",
        description: "Pantai Kuta terkenal dengan ombaknya yang cocok untuk surfing dan sunset yang memukau. Pantai ini menjadi favorit wisatawan domestik maupun mancanegara."
    },
    {
        id: 2,
        name: "Gunung Bromo",
        location: "Jawa Timur",
        category: "gunung",
        image: "https://files.catbox.moe/slr9sd.webp",
        description: "Gunung berapi aktif di Jawa Timur, dengan ketinggian 2.329 mdpl. Kawahnya menawarkan pemandangan matahari terbit yang spektakuler dan lautan pasir yang luas.."
    },
    {
        id: 3,
        name: "Candi Borobudur",
        location: "Jawa Tengah",
        category: "sejarah",
        image: "https://files.catbox.moe/3uufzw.jpg",
        description: "Candi Borobudur adalah candi Buddha terbesar di dunia, warisan UNESCO dengan relief indah dan pemandangan magis saat matahari terbit."
    },
    {
        id: 4,
        name: "Raja Ampat",
        location: "Papua Barat",
        category: "pantai",
        image: "https://files.catbox.moe/581hzm.webp",
        description: "Raja Ampat memiliki biodiversitas laut tertinggi di dunia dengan 75% spesies karang global. Surga penyelam dunia."
    },
    {
        id: 5,
        name: "Tana Toraja",
        location: "Sulawesi Selatan",
        category: "budaya",
        image: "https://files.catbox.moe/v244o7.jpg",
        description: "Tana Toraja terkenal dengan tradisi pemakaman unik dan rumah adat Tongkonan yang berbentuk tanduk kerbau."
    },
    {
        id: 6,
        name: "Gunung Rinjani",
        location: "Lombok, NTB",
        category: "gunung",
        image: "https://files.catbox.moe/uzf8x3.jpg",
        description: "Gunung Rinjani adalah gunung berapi kedua tertinggi di Indonesia dengan danau Segara Anak yang eksotis di dalamnya."
    },
    {
        id: 7,
        name: "Kota Tua Jakarta",
        location: "DKI Jakarta",
        category: "sejarah",
        image: "https://files.catbox.moe/6y3o22.jpg",
        description: "Kota Tua Jakarta menyimpan sejarah kolonial Belanda dengan bangunan berarsitektur klasik dan museum Fatahillah."
    },
    {
        id: 8,
        name: "Taman Mini Indonesia",
        location: "DKI Jakarta",
        category: "budaya",
        image: "https://files.catbox.moe/k8rl2h.jpg",
        description: "Taman Mini menampilkan miniatur budaya 33 provinsi Indonesia dengan paviliun tradisional dan pertunjukan seni."
    }
];

// State
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentFilter = 'all';
let currentSearch = '';

// DOM Elements
const tourismGrid = document.getElementById('tourismGrid');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.category-btn');
const detailModal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const favoritesSection = document.getElementById('favoritesSection');
const favoritesGrid = document.getElementById('favoritesGrid');
const mainContent = document.getElementById('mainContent');
const contactPage = document.getElementById('contactPage');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderTourismCards();
    setupEventListeners();
});

function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', handleCategoryFilter);
    });

    closeModal.addEventListener('click', closeModalHandler);
    detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) closeModalHandler();
    });

    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });

    contactForm.addEventListener('submit', handleContactSubmit);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModalHandler();
    });
}

function renderTourismCards(data = tourismData) {
    tourismGrid.innerHTML = '';
    const filteredData = filterData(data);

    if (filteredData.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    filteredData.forEach(item => {
        const card = createTourismCard(item);
        tourismGrid.appendChild(card);
    });
}

function createTourismCard(item) {
    const card = document.createElement('div');
    card.className = 'tourism-card';
    card.dataset.id = item.id;
    card.dataset.category = item.category;

    const isFavorite = favorites.some(fav => fav.id === item.id);
    
    card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="card-image" loading="lazy">
        <div class="card-content">
            <h3 class="card-title">${item.name}</h3>
            <p class="card-location">📍 ${item.location}</p>
            <div class="card-buttons">
                <button class="btn btn-detail" onclick="showDetail(${item.id})">Detail</button>
                <button class="btn btn-favorite ${isFavorite ? 'active' : ''}" 
                        onclick="toggleFavorite(${item.id})">
                    ${isFavorite ? '❤️' : '💚'} Favorite
                </button>
            </div>
        </div>
    `;

    return card;
}

function filterData(data) {
    return data.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase());
        const matchesCategory = currentFilter === 'all' || item.category === currentFilter;
        return matchesSearch && matchesCategory;
    });
}

function handleSearch(e) {
    currentSearch = e.target.value;
    renderTourismCards();
}

function handleCategoryFilter(e) {
    const category = e.target.dataset.category;
    currentFilter = category;

    categoryBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    renderTourismCards();
}

function toggleFavorite(id) {
    const index = favorites.findIndex(fav => fav.id === id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        const item = tourismData.find(t => t.id === id);
        favorites.push(item);
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderTourismCards();
    renderFavorites();
}

function showDetail(id) {
    const item = tourismData.find(t => t.id === id);
    if (!item) return;

    document.getElementById('modalTitle').textContent = item.name;
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalLocation').textContent = `📍 ${item.location}`;

    detailModal.classList.add('active');
}

function closeModalHandler() {
    detailModal.classList.remove('active');
}

function renderFavorites() {
    favoritesGrid.innerHTML = '';
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #a0aec0;">Belum ada wisata favorite</p>';
        return;
    }

    favorites.forEach(item => {
        const favItem = document.createElement('div');
        favItem.className = 'favorite-item';
        favItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="favorite-image">
            <div>
                <strong>${item.name}</strong>
                <br><small>📍 ${item.location}</small>
            </div>
            <button class="btn btn-favorite active" onclick="toggleFavorite(${item.id})" style="width: auto; padding: 0.5rem 1rem;">Hapus</button>
        `;
        favoritesGrid.appendChild(favItem);
    });
}

function handleNavClick(e) {
    e.preventDefault();
    const page = e.target.dataset.page;

    navLinks.forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');

    mainContent.style.display = page === 'home' ? 'block' : 'none';
    favoritesSection.style.display = page === 'favorites' ? 'block' : 'none';
    contactPage.classList.toggle('active', page === 'contact');

    if (page === 'favorites') {
        renderFavorites();
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString('id-ID')
    };

    const suggestions = JSON.parse(sessionStorage.getItem('suggestions') || '[]');
    suggestions.push(formData);
    sessionStorage.setItem('suggestions', JSON.stringify(suggestions));

    document.getElementById('successMessage').classList.add('active');

    contactForm.reset();

    document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth' });
}
