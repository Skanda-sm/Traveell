// Slider Logic
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;
let slideInterval;

function initSlider() {
    if(slides.length === 0) return;
    slides[currentSlide].classList.add('active');
    startSlideTimer();
}

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = index;
    if(currentSlide >= slides.length) currentSlide = 0;
    else if (currentSlide < 0) currentSlide = slides.length - 1;
    slides[currentSlide].classList.add('active');
}

function nextSlide() { showSlide(currentSlide + 1); resetTimer(); }
function prevSlide() { showSlide(currentSlide - 1); resetTimer(); }

function startSlideTimer() { slideInterval = setInterval(nextSlide, 5000); }
function resetTimer() { clearInterval(slideInterval); startSlideTimer(); }

if(prevBtn && nextBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
}


// Modals Logic - Refactored to handle multiple modals
const authModal = document.getElementById('authModal');
const expertModal = document.getElementById('expertModal');

const navLoginBtn = document.getElementById('navLoginBtn');
const bookExpertBtn = document.getElementById('bookExpertBtn');

const closeBtns = document.querySelectorAll('.close-btn');

function openModal(modalEl) {
    modalEl.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalEl) {
    modalEl.classList.remove('show');
    document.body.style.overflow = 'auto';
}

if(navLoginBtn) {
    navLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(authModal);
    });
}

if(bookExpertBtn) {
    bookExpertBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(expertModal);
    });
}

// Bind all existing AND dynamically created .book-btn elements
document.addEventListener('click', (e) => {
    const bookBtn = e.target.closest('.book-btn');
    const packageCard = e.target.closest('.package-card');
    
    // If a package card or book button is clicked
    if(bookBtn || packageCard) {
        // Skip if it is intended to navigate somewhere else
        const target = bookBtn || packageCard;
        if(target.classList.contains('no-modal') || packageCard?.classList.contains('no-modal')) {
            return; // let HTML onclick navigate to details page
        }

        // Distinctly partition "Book Online" direct-click versus "Card Body" quick look click
        if (e.target.closest('.book-btn')) {
             openModal(authModal);
        } else {
             // It's a click to view info, pop up the Quick Info modal instead
             const titleEl = packageCard.querySelector('h3');
             const imgEl = packageCard.querySelector('.card-img');
             const priceEl = packageCard.querySelector('.price');
             const metaEl = packageCard.querySelector('.tour-meta');
             const durationBadge = packageCard.querySelector('.duration-badge');

             if(titleEl && imgEl) {
                 const title = titleEl.textContent;
                 const price = priceEl ? priceEl.textContent : "₹45,000*";
                 const meta = metaEl ? metaEl.textContent : "International Tour";
                 const duration = durationBadge ? durationBadge.textContent : "4N | 5D";

                 // Get CSS background url
                 let styleStr = imgEl.getAttribute('style') || "";
                 let imgUrlMatch = styleStr.match(/url\(['"]?(.*?)['"]?\)/);
                 let imgUrl = imgUrlMatch ? imgUrlMatch[1] : '';

                 // Fetch Data From Engine
                 const data = toursProceduralEngine.getDetails(title);

                 // Map to DOM Elements
                 document.getElementById('quickInfoTitle').textContent = title;
                 document.getElementById('quickInfoHero').style.backgroundImage = `url(${imgUrl})`;
                 document.getElementById('quickInfoDesc').textContent = data.description;
                 document.getElementById('quickInfoPrice').textContent = price;
                 document.getElementById('quickInfoLocation').textContent = meta;
                 document.getElementById('quickInfoDuration').textContent = duration;
                 
                 // Map Timeline (Itinerary)
                 const timelineContainer = document.getElementById('quickInfoTimeline');
                 timelineContainer.innerHTML = "";
                 
                 data.itinerary.forEach(item => {
                     const itemDiv = document.createElement('div');
                     itemDiv.className = 'modal-timeline-item';
                     itemDiv.innerHTML = `
                        <div class="timeline-day">${item.day}</div>
                        <div class="timeline-title">${item.title}</div>
                        <div class="timeline-desc">${item.desc}</div>
                     `;
                     timelineContainer.appendChild(itemDiv);
                 });

                 const qModal = document.getElementById('quickInfoModal');
                 if(qModal) openModal(qModal);
             }
        }
    }
});

// Quick Info 'Book Now' -> routes straight to auth
const quickInfoBookBtn = document.getElementById('quickInfoBookBtn');
if (quickInfoBookBtn) {
    quickInfoBookBtn.addEventListener('click', () => {
        closeModal(document.getElementById('quickInfoModal'));
        openModal(authModal);
    });
}


const proceedToBookBtn = document.getElementById('proceedToBookBtn');
if(proceedToBookBtn) {
    proceedToBookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(authModal);
    });
}

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        closeModal(authModal);
        closeModal(expertModal);
        const qModal = document.getElementById('quickInfoModal');
        if (qModal) closeModal(qModal);
    });
});

window.addEventListener('click', (e) => {
    if(e.target === authModal) closeModal(authModal);
    if(e.target === expertModal) closeModal(expertModal);
    const qModal = document.getElementById('quickInfoModal');
    if(e.target === qModal) closeModal(qModal);
});

// Auth Tabs Logic
const tabBtns = document.querySelectorAll('.tab-btn');
const authForms = document.querySelectorAll('.auth-form');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        authForms.forEach(f => f.classList.remove('active'));
        
        btn.classList.add('active');
        const targetFormId = btn.getAttribute('data-tab') + 'Form';
        document.getElementById(targetFormId).classList.add('active');
    });
});

// Search & Filter Logic
const searchInput = document.getElementById('searchInput');

if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        // Filter Domestic
        const domesticGrid = document.getElementById('packageGrid');
        const noResults = document.getElementById('noResults');
        let domesticFound = false;

        if(domesticGrid) {
            const cards = domesticGrid.querySelectorAll('.package-card');
            cards.forEach(card => {
                const searchTags = card.getAttribute('data-search').toLowerCase();
                const title = card.querySelector('h3').textContent.toLowerCase();
                if(searchTags.includes(query) || title.includes(query)) {
                    card.style.display = 'block';
                    domesticFound = true;
                } else {
                    card.style.display = 'none';
                }
            });
            if(!domesticFound && query !== "") noResults.style.display = 'block';
            else noResults.style.display = 'none';
        }

        // Filter International
        const intGrid = document.getElementById('intPackageGrid');
        const noIntResults = document.getElementById('noIntResults');
        let intFound = false;

        if(intGrid) {
            const intCards = intGrid.querySelectorAll('.package-card');
            intCards.forEach(card => {
                const searchTags = card.getAttribute('data-search').toLowerCase();
                const title = card.querySelector('h3').textContent.toLowerCase();
                if(searchTags.includes(query) || title.includes(query)) {
                    card.style.display = 'block';
                    intFound = true;
                } else {
                    card.style.display = 'none';
                }
            });
            if(!intFound && query !== "") noIntResults.style.display = 'block';
            else noIntResults.style.display = 'none';
        }

        // Filter Speciality
        const specialGrid = document.getElementById('specialPackageGrid');
        const noSpecialResults = document.getElementById('noSpecialResults');
        let specialFound = false;

        if(specialGrid) {
            const specialCards = specialGrid.querySelectorAll('.package-card');
            specialCards.forEach(card => {
                const searchTags = card.getAttribute('data-search').toLowerCase();
                const title = card.querySelector('h3').textContent.toLowerCase();
                if(searchTags.includes(query) || title.includes(query)) {
                    card.style.display = 'block';
                    specialFound = true;
                } else {
                    card.style.display = 'none';
                }
            });
            if(!specialFound && query !== "") noSpecialResults.style.display = 'block';
            else noSpecialResults.style.display = 'none';
        }
    });
}

// Form Submissions
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

if(loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('loginSubmit');
        btn.textContent = 'Processing...';
        setTimeout(() => {
            alert('Login successful! Proceeding to Booking Portal.');
            closeModal(authModal);
            btn.textContent = 'Submit';
        }, 1000);
    });
}

if(registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('regSubmit');
        btn.textContent = 'Registering...';
        setTimeout(() => {
            alert('Registration completed! Please login to book your domestic or international tour.');
            tabBtns[0].click(); // Switch to login tab
            btn.textContent = 'Join Us';
        }, 1000);
    });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    initSlider();

    // Bind Speciality Filter Links from Dropdown
    const filterLinks = document.querySelectorAll('.filter-link');
    const searchBox = document.getElementById('searchInput');
    
    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const filterKeyword = link.getAttribute('data-filter');
            if(searchBox && filterKeyword) {
                // Populate search bar programmatically 
                searchBox.value = filterKeyword;
                // Dispatch input event to immediately filter the grids
                searchBox.dispatchEvent(new Event('input', { bubbles: true }));
                
                // Auto-trigger search button click to scroll
                setTimeout(() => {
                    const mainBtn = document.getElementById('mainSearchBtn');
                    if(mainBtn) mainBtn.click();
                }, 100);
            }
        });
    });

    // Execute Search Button Scrolling Logic
    const mainSearchBtn = document.getElementById('mainSearchBtn');
    if (mainSearchBtn && searchBox) {
        mainSearchBtn.addEventListener('click', () => {
            const query = searchBox.value.toLowerCase().trim();
            if(!query) return;

            // Find the first grid section container that has active filtered results
            const grids = [
                document.getElementById('popPackageGrid'),
                document.getElementById('intPackageGrid'),
                document.getElementById('specialPackageGrid')
            ];
            
            for(let grid of grids) {
                if(grid) {
                    const hasVisibleCards = Array.from(grid.querySelectorAll('.package-card')).some(card => card.style.display !== 'none');
                    if(hasVisibleCards) {
                        // Offset scroll slightly so section headers remain visible
                        const offsetPosition = grid.parentElement.offsetTop - 80;
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: "smooth"
                        });
                        return; // Stop looking after scrolling to first valid grid
                    }
                }
            }
        });

        // Map 'Enter' Key to the Search Button
        searchBox.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                e.preventDefault();
                mainSearchBtn.click();
            }
        });
    }
});
