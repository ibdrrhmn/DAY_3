// FUNGSI UNTUK MOBILE MENU (HAMBURGER)
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

// saat tombol hamburger di klik
hamburgerBtn.addEventListener('click', () => {
    // toggle class 'hidden' (jika ada dihapus, jika tidak ada ditambahkan)
    mobileMenu.classList.toggle('hidden');
});

// fungsi tambahan: tutup menu saat diklik (dipanggil di HTML onclick)
function toggleMenu() {
    mobileMenu.classList.add('hidden');
}

// FUNGSI UNTUK FORM
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = document.getElementById('nameInput').value;
    alert(`Terima kasih, ${nama}! Pesan anda telah diterima (simulasi)`);
    contactForm.reset();
});

// EFEK NAVBAR SCROLL (opsional)
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg'); // tambah bayangan saat di scroll
    } else {
        navbar.classList.remove('shadow-lg');
    }
});
