// DOM Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const current = document.getElementById('current');
const total = document.getElementById('total');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const volume = document.getElementById('volume');
const volText = document.getElementById('volText');
const volIcon = document.getElementById('volIcon');
const playlistBtn = document.getElementById('playlistBtn');
const playlist = document.getElementById('playlist');
const songList = document.getElementById('songList');
const totalSongs = document.getElementById('totalSongs');
const albumCover = document.querySelector('.album-cover');

// Songs Array - 20 Tamil Songs
const songs = [
    { title: 'Arabic Kuthu', artist: 'Anirudh Ravichander', src: 'songs/arabic_kuthu.mp3', cover: 'images/arabic_kuthu.jpg' },
    { title: 'Vaathi Coming', artist: 'Anirudh Ravichander', src: 'songs/vaathi_coming.mp3', cover: 'images/vaathi_coming.jpg' },
    { title: 'Rowdy Baby', artist: 'Dhanush & Dhee', src: 'songs/rowdy_baby.mp3', cover: 'images/rowdy_baby.jpg' },
    { title: 'Enjoy Enjaami', artist: 'Dhee & Arivu', src: 'songs/enjoy_enjaami.mp3', cover: 'images/enjoy_enjaami.jpg' },
    { title: 'Kutty Story', artist: 'Vijay', src: 'songs/kutty_story.mp3', cover: 'images/kutty_story.jpg' },
    { title: 'Megham Karukatha', artist: 'Dhanush', src: 'songs/megham_karukatha.mp3', cover: 'images/megham_karukatha.jpg' },
    { title: 'Naa Ready', artist: 'Thalapathy Vijay', src: 'songs/naa_ready.mp3', cover: 'images/naa_ready.jpg' },
    { title: 'Hukum', artist: 'Jailer', src: 'songs/hukum.mp3', cover: 'images/hukum.jpg' },
    { title: 'Vikram Title Track', artist: 'Anirudh', src: 'songs/vikram_title.mp3', cover: 'images/vikram_title.jpg' },
    { title: 'Mallipoo', artist: 'Madhushree', src: 'songs/mallipoo.mp3', cover: 'images/mallipoo.jpg' },
    { title: 'Thalli Pogathey', artist: 'Sid Sriram', src: 'songs/thalli_pogathey.mp3', cover: 'images/thalli_pogathey.jpg' },
    { title: 'Mental Manadhil', artist: 'A.R. Rahman', src: 'songs/mental_manadhil.mp3', cover: 'images/mental_manadhil.jpg' },
    { title: 'Kannazhaga', artist: 'Dhanush & Shruti Haasan', src: 'songs/kannazhaga.mp3', cover: 'images/kannazhaga.jpg' },
    { title: 'Why This Kolaveri Di', artist: 'Dhanush', src: 'songs/kolaveri_di.mp3', cover: 'images/kolaveri_di.jpg' },
    { title: 'Munbe Vaa', artist: 'Shreya Ghoshal', src: 'songs/munbe_vaa.mp3', cover: 'images/munbe_vaa.jpg' },
    { title: 'Vaseegaran', artist: 'Bombay Jayashri', src: 'songs/vaseegaran.mp3', cover: 'images/vaseegaran.jpg' },
    { title: 'Nenjukkul Peidhidum', artist: 'Hariharan', src: 'songs/nenjukkul_peidhidum.mp3', cover: 'images/nenjukkul_peidhidum.jpg' },
    { title: 'Verithanam', artist: 'Vijay', src: 'songs/verithanam.mp3', cover: 'images/verithanam.jpg' },
    { title: 'Pathala Pathala', artist: 'Kamal Haasan', src: 'songs/pathala_pathala.mp3', cover: 'images/pathala_pathala.jpg' },
    { title: 'Soorarai Pottru Theme', artist: 'G.V. Prakash', src: 'songs/soorarai_pottru.mp3', cover: 'images/soorarai_pottru.jpg' }
];

// Player State
let index = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 0; // 0: off, 1: all, 2: one

// Initialize
function init() {
    loadSong(index);
    createPlaylist();
    totalSongs.textContent = songs.length;
    audio.volume = 0.7;
}

// Load Song
function loadSong(i) {
    const song = songs[i];
    audio.src = song.src;
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    cover.onerror = () => {
        cover.src = `https://via.placeholder.com/300/14b8a6/ffffff?text=${encodeURIComponent(song.title)}`;
    };
    updatePlaylist();
}

// Play/Pause
function togglePlay() {
    if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        albumCover.classList.remove('playing');
    } else {
        audio.play();
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        albumCover.classList.add('playing');
    }
    isPlaying = !isPlaying;
}

// Previous
function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    if (isPlaying) audio.play();
}

// Next
function nextSong() {
    if (isShuffle) {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * songs.length);
        } while (newIndex === index && songs.length > 1);
        index = newIndex;
    } else {
        index = (index + 1) % songs.length;
    }
    loadSong(index);
    if (isPlaying) audio.play();
}

// Shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
}

// Repeat
function toggleRepeat() {
    repeatMode = (repeatMode + 1) % 3;
    const icon = repeatBtn.querySelector('i');
    
    if (repeatMode === 0) {
        repeatBtn.classList.remove('active');
        icon.className = 'fas fa-redo';
    } else if (repeatMode === 1) {
        repeatBtn.classList.add('active');
        icon.className = 'fas fa-redo';
    } else {
        repeatBtn.classList.add('active');
        icon.className = 'fas fa-redo-alt';
    }
}

// Update Progress
function updateProgress() {
    const { currentTime, duration } = audio;
    const percent = (currentTime / duration) * 100;
    progress.style.width = `${percent}%`;
    current.textContent = formatTime(currentTime);
    if (duration) total.textContent = formatTime(duration);
}

// Seek
function seek(e) {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
}

// Format Time
function formatTime(sec) {
    if (isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// Update Volume
function updateVolume() {
    const vol = volume.value;
    audio.volume = vol / 100;
    volText.textContent = `${vol}%`;
    
    if (vol == 0) {
        volIcon.className = 'fas fa-volume-mute';
    } else if (vol < 50) {
        volIcon.className = 'fas fa-volume-down';
    } else {
        volIcon.className = 'fas fa-volume-up';
    }
}

// Create Playlist
function createPlaylist() {
    songs.forEach((song, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="num">${i + 1}</span>
            <div class="info">
                <div class="name">${song.title}</div>
                <div class="singer">${song.artist}</div>
            </div>
            <i class="fas fa-play icon"></i>
        `;
        li.addEventListener('click', () => {
            index = i;
            loadSong(i);
            audio.play();
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            albumCover.classList.add('playing');
            isPlaying = true;
        });
        songList.appendChild(li);
    });
}

// Update Playlist
function updatePlaylist() {
    const items = songList.querySelectorAll('li');
    items.forEach((item, i) => {
        item.classList.toggle('active', i === index);
        const icon = item.querySelector('.icon');
        if (i === index && isPlaying) {
            icon.className = 'fas fa-pause icon';
        } else {
            icon.className = 'fas fa-play icon';
        }
    });
}

// Toggle Playlist
function togglePlaylist() {
    const isVisible = playlist.style.display !== 'none';
    playlist.style.display = isVisible ? 'none' : 'block';
    playlistBtn.innerHTML = isVisible 
        ? '<i class="fas fa-list"></i> Show Playlist' 
        : '<i class="fas fa-times"></i> Hide Playlist';
}

// Song End
function onSongEnd() {
    if (repeatMode === 2) {
        audio.currentTime = 0;
        audio.play();
    } else if (repeatMode === 1 || index < songs.length - 1 || isShuffle) {
        nextSong();
    } else {
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        albumCover.classList.remove('playing');
        isPlaying = false;
    }
}

// Event Listeners
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
shuffleBtn.addEventListener('click', toggleShuffle);
repeatBtn.addEventListener('click', toggleRepeat);
audio.addEventListener('timeupdate', () => {
    updateProgress();
    updatePlaylist();
});
progressBar.addEventListener('click', seek);
volume.addEventListener('input', updateVolume);
audio.addEventListener('ended', onSongEnd);
playlistBtn.addEventListener('click', togglePlaylist);

audio.addEventListener('error', () => {
    alert(`Cannot load: ${songs[index].title}\nPlease ensure the MP3 file exists in the songs folder.`);
});

// Initialize
init();

// Show playlist on desktop
if (window.innerWidth > 1024) {
    playlist.style.display = 'block';
}
