// Mock data for tours
// Kombinovanje osnovnih i korisničkih tura
function getTours() {
    const defaultTours = [
        {
            id: 1,
            title: "Skriveni Beograd",
            description: "Otkrijte skrivene kafane, street art i lokalne priče daleko od turističke gužve",
            price: 2500,
            duration: "3h",
            rating: 4.8,
            reviews: 127,
            image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400"
        },
        {
            id: 2,
            title: "Gastronomska Avantura",
            description: "Probajte najbolje lokalne specijalitete i upoznajte našu kulinarsku tradiciju",
            price: 3500,
            duration: "4h",
            rating: 4.9,
            reviews: 95,
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400"
        },
        {
            id: 3,
            title: "Noćni Život Lokalaca",
            description: "Istražite najbolje klubove i barove koje lokalci stvarno posećuju",
            price: 2000,
            duration: "5h",
            rating: 4.7,
            reviews: 83,
            image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400"
        }
    ];

    // Učitaj ture koje su dodali lokalci
    const userTours = JSON.parse(localStorage.getItem('customTours') || '[]').map(tour => ({
        ...tour,
        image: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=400", // default slika
        duration: "3h",
        rating: 5.0,
        reviews: Math.floor(Math.random() * 50) + 10
    }));

    // Spoji sve
    return [...defaultTours, ...userTours];
}


// Create tour card HTML
function createTourCard(tour) {
    return `
        <div class="col-md-6 col-lg-4">
            <div class="card tour-card shadow-sm">
                <img src="${tour.image}" class="card-img-top" alt="${tour.title}">
                <div class="card-body">
                    <h5 class="card-title">${tour.title}</h5>
                    <p class="card-text text-muted">${tour.description}</p>
                    <p class="text-muted small mb-1">
                        <i class="bi bi-person-circle"></i> ${tour.owner ? "Lokalac: " + tour.owner : "LocalEyes Team"}
                    </p>

                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="text-warning">
                            <i class="bi bi-star-fill"></i> ${tour.rating} (${tour.reviews})
                        </span>
                        <span class="text-muted">
                            <i class="bi bi-clock"></i> ${tour.duration}
                        </span>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="tour-price">${tour.price} RSD</span>
                        <a href="#" class="btn btn-primary btn-sm" onclick="bookTour(${tour.id})">Rezerviši</a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function bookTour(tourId) {
    const user = getCurrentUser();
    if (!user) {
        alert('Morate biti prijavljeni da biste rezervisali turu.');
        window.location.href = 'auth.html';
        return;
    }

    // Pronađi turu
    const allTours = [...getTours(), ...(JSON.parse(localStorage.getItem('customTours') || '[]'))];
    const tour = allTours.find(t => t.id === tourId);
    if (!tour) return alert('Tura nije pronađena.');

    // Učitaj sve postojeće rezervacije
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

    // Proveri da li je već rezervisana ista tura
    const alreadyBooked = bookings.find(b => b.tourId === tourId && b.userEmail === user.email);
    if (alreadyBooked) {
        alert('Već ste rezervisali ovu turu!');
        return;
    }

    // Dodaj novu rezervaciju
    const newBooking = {
        id: Date.now(),
        tourId: tour.id,
        tourTitle: tour.title,
        userEmail: user.email,
        date: new Date().toISOString()
    };

    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    alert(`Uspešno ste rezervisali turu: ${tour.title}!`);
}


// User management (localStorage)
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('currentUser');
    }
}

function updateNavbar() {
    const user = getCurrentUser();
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    const userEmail = document.getElementById('userEmail');
    const logoutBtn = document.getElementById('logoutBtn');

    if (user) {
        if (authButtons) authButtons.classList.add('d-none');
        if (userMenu) {
            userMenu.classList.remove('d-none');
            if (userEmail) userEmail.textContent = user.email;
        }


        // Ako je lokalac — dodaj "Moje ture" i ukloni "Postani Lokalac"
        const nav = document.querySelector('.navbar-nav');
        const becomeLocalLink = document.querySelector('a[href="become-local.html"]');
        
        if (user.role === 'local') {
            if (!document.getElementById('dashboardLink')) {
                const li = document.createElement('li');
                li.className = 'nav-item';
                li.innerHTML = `<a class="nav-link" id="dashboardLink" href="local-dashboard.html">Moje Ture</a>`;
                nav.insertBefore(li, nav.lastElementChild);
            }

            // ukloni "Postani Lokalac" ako postoji
            if (becomeLocalLink) {
                becomeLocalLink.parentElement.remove();
            }
        }
        

        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                setCurrentUser(null);
                window.location.href = 'index.html';
            });
        }
    } else {
        if (authButtons) authButtons.classList.remove('d-none');
        if (userMenu) userMenu.classList.add('d-none');
    }


    ////////////////////////////////////////////////////////// 
    // Prikaz rezervacija

    const bookingList = document.getElementById('bookingList');
    if(bookingList){
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        const userBookings = bookings.filter(b => b.userEmail === user.email);

        if (userBookings.length === 0) {
            bookingList.innerHTML = `<div class="alert alert-info">Nemate aktivnih rezervacija.</div>`;
        } else {
            userBookings.forEach(booking => {
                const item = document.createElement('div');
                item.className = 'list-group-item d-flex justify-content-between align-items-center';
                item.innerHTML = `
                    <div>
                        <h6 class="mb-1">${booking.tourTitle}</h6>
                        <small class="text-muted">Rezervisano: ${new Date(booking.date).toLocaleDateString('sr-RS')}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="cancelBooking(${booking.id})">
                        <i class="bi bi-x-circle"></i> Otkaži
                    </button>
                `;
                bookingList.appendChild(item);
            });
        }
    }
}
function cancelBooking(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const updated = bookings.filter(b => b.id !== bookingId);
    localStorage.setItem('bookings', JSON.stringify(updated));
    alert('Rezervacija je uspešno otkazana.');
    window.location.reload(); // osveži profil
}

// Initialize navbar on page load
document.addEventListener('DOMContentLoaded', updateNavbar);