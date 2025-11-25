const songCards = document.querySelectorAll('.song-card');
const currentSongText = document.getElementById('current-song');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const volumeSlider = document.getElementById('volume');

let currentSongIndex = 0; // Start with first song
let isPlaying = false;

const audio = new Audio();
audio.volume = 0.5;

// Load first song initially (no autoplay)
audio.src = songCards[0].dataset.file;
currentSongText.textContent = `Ready: ${songCards[0].querySelector('p').textContent}`;
songCards[0].classList.add('active');

// Play/Pause button
playBtn.addEventListener('click', () => {
    if (!isPlaying) {
        playSong(currentSongIndex);
    } else {
        pauseSong();
    }
});

// Play a song
function playSong(index) {
    const card = songCards[index];
    const file = card.dataset.file;

    // Remove active class from previous
    songCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    audio.src = file;
    audio.play();
    isPlaying = true;
    playBtn.textContent = '⏸';
    currentSongText.textContent = `Playing: ${card.querySelector('p').textContent}`;
}

// Pause song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '▶️';
    const card = songCards[currentSongIndex];
    currentSongText.textContent = `Paused: ${card.querySelector('p').textContent}`;
}

// Song card click
songCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        currentSongIndex = index;
        playSong(index);
    });
});

// Next / Prev buttons
nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songCards.length;
    playSong(currentSongIndex);
});
prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songCards.length) % songCards.length;
    playSong(currentSongIndex);
});

// Volume control
volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// Auto-play next song when current ends
audio.addEventListener('ended', () => {
    currentSongIndex = (currentSongIndex + 1) % songCards.length;
    playSong(currentSongIndex);
});

// Keyboard controls: Space=Play/Pause, Left=Prev, Right=Next
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (!isPlaying) playSong(currentSongIndex);
        else pauseSong();
    } else if (e.code === 'ArrowRight') {
        currentSongIndex = (currentSongIndex + 1) % songCards.length;
        playSong(currentSongIndex);
    } else if (e.code === 'ArrowLeft') {
        currentSongIndex = (currentSongIndex - 1 + songCards.length) % songCards.length;
        playSong(currentSongIndex);
    }
});

// Optional: Click outside profile modal closes it (if you add profile modal)
document.addEventListener('click', (e) => {
    const modal = document.querySelector('.profile-modal');
    if (modal && !modal.contains(e.target) && !e.target.closest('.profile')) {
        modal.style.display = 'none';
    }
});
