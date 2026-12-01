// 0. Container Pembuka Melayang (Ukuran HP)
document.body.classList.add('no-scroll');

const params = new URLSearchParams(window.location.search);
const tamu = params.get('to');
if (tamu) {
    document.getElementById('guestName').innerText = tamu;
}

function masukUndangan() {
    const page = document.getElementById('welcomePage');
    const backdrop = document.getElementById('welcomeBackdrop');

    page.classList.add('swallow-out');
    backdrop.classList.add('hide');
    document.body.classList.remove('no-scroll');

    if (!isPlaying) {
        toggleMusic();
    }

    setTimeout(() => {
        backdrop.style.display = 'none';
    }, 760);
}

// 1. Kontrol Musik Latar
const audio = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        musicIcon.className = 'fas fa-play';
    } else {
        audio.play().catch(() => {});
        musicIcon.className = 'fas fa-pause';
    }
    isPlaying = !isPlaying;
}

// 2. Hitung Mundur
const targetDate = new Date("2026-12-19T08:00:00").getTime(); 

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days < 10 ? '0' + days : days;
        document.getElementById("hours").innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? '0' + seconds : seconds;
    } else {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// 3. Form RSVP & Komentar (Diperbarui)
// ==========================================

// Muat komentar tersimpan saat halaman pertama kali dibuka
document.addEventListener("DOMContentLoaded", function() {
    loadComments();
});

document.getElementById('wishForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('nameInput').value;
    const status = document.getElementById('attendanceInput').value;
    const msg = document.getElementById('msgInput').value;

    const newComment = {
        name: name,
        status: status,
        msg: msg
    };

    // Simpan ke localStorage (bisa diganti kode API database nantinya)
    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];
    comments.unshift(newComment); // Taruh di urutan paling atas
    localStorage.setItem('weddingComments', JSON.stringify(comments));

    // Tampilkan ulang daftar komentar
    renderComments();
    
    // Reset form
    this.reset();
});

function renderComments() {
    const container = document.getElementById('commentsContainer');
    if (!container) return;

    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];

    // Pertahankan ucapan statis bawaan awal (Budi Santoso), lalu tambahkan yang baru di atasnya
    let htmlContent = `
        <div class="comment-item">
            <h5>Budi Santoso <span class="badge-hadir">✔ Hadir</span></h5>
            <p>Selamat untuk Barkah dan Arvy! Semoga menjadi keluarga yang sakinah mawaddah warahmah.</p>
        </div>
    `;

    comments.forEach(comment => {
        let badgeClass = 'badge-hadir';
        let iconCheck = '✔';
        
        if (comment.status && comment.status.toLowerCase().includes('tidak')) {
            badgeClass = 'badge-tidak-hadir';
            iconCheck = '✖';
        } else if (comment.status && comment.status.toLowerCase().includes('ragu')) {
            badgeClass = 'badge-ragu'; // Sesuaikan jika ada kelas CSS untuk ragu-ragu
            iconCheck = '❓';
        }

        htmlContent += `
            <div class="comment-item">
                <h5>${escapeHtml(comment.name)} <span class="${badgeClass}">${iconCheck} ${escapeHtml(comment.status)}</span></h5>
                <p>${escapeHtml(comment.msg)}</p>
            </div>
        `;
    });

    container.innerHTML = htmlContent;
}

function loadComments() {
    renderComments();
}

function escapeHtml(text) {
    if (!text) return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.toString().replace(/[&<>"']/g, function(m) { return map[m]; });
}

// 4. Toggle Dropdown Menu
function toggleMenu() {
    const menu = document.getElementById('dropdownMenu');
    menu.classList.toggle('show');
}

window.addEventListener('click', function(e) {
    const btn = document.getElementById('menuDotsBtn');
    const menu = document.getElementById('dropdownMenu');
    if (btn && menu && !btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// 5. Toggle Desktop Mode
function toggleDesktopMode() {
    document.body.classList.toggle('desktop-mode');
    const isDesktop = document.body.classList.contains('desktop-mode');
    
    const desktopText = document.getElementById('desktopText');
    const desktopIcon = document.getElementById('desktopIcon');
    
    if (isDesktop) {
        desktopText.innerText = "Mode Mobile";
        desktopIcon.className = "fas fa-mobile-alt";
    } else {
        desktopText.innerText = "Mode Desktop";
        desktopIcon.className = "fas fa-desktop";
    }
    
    toggleMenu();
}