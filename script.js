const songs = [
    {
        title: "Illuminati",
        artist: "Sushin Shyam",
        album: "Aavesham",
        dateAdded: "2 days ago",
        duration: "3:45",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/v1777821964/Illuminati_-_Sushin_Shyam_xc0x5q.mp3"
    },
    {
        title: "Udhungada Sangu",
        artist: "Anirudh Ravichander",
        album: "Velaiyilla Pattathari",
        dateAdded: "3 days ago",
        duration: "3:16",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777821950/Udhungada_Sangu_-_Anirudh_Ravichander_hknh2t.mp3"
    },
    {
        title: "Mona Gasolina",
        artist: "Mano, Neeti Mohan, Tanvi Shah",
        album: "Lingaa",
        dateAdded: "5 days ago",
        duration: "6:00",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777822051/Mona_Gasolina_-_Mano_Neeti_Mohan_Tanvi_Shah_fy1pk9.mp3"
    },
    {
        title: "Karutha Penne",
        artist: "Berny-Ignatius, M.G. Sreekumar, K. S. Chithra",
        album: "Thenmavin Kombath",
        dateAdded: "1 week ago",
        duration: "4:59",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777821983/Karutha_Penne_-_Berny-Ignatius_M.G._Sreekumar_K._S._Chithr_zolhpn.mp3"
    },
    {
        title: "Jingunamani",
        artist: "Ranjith, Sunidhi Chauhan, D. Imman",
        album: "Jilla",
        dateAdded: "1 week ago",
        duration: "4:24",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777821980/Jingunamani_-_Ranjith_Sunidhi_Chauhan_D._Imman_cwlppr.mp3"
    },
    {
        title: "Machi Open the Bottle",
        artist: "Yuvan Shankar Raja, Mano, Premgi",
        album: "Mankatha",
        dateAdded: "2 weeks ago",
        duration: "4:46",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777822029/Machi_Open_the_Bottle_-_Yuvan_Shankar_Raja_Mano_Premgi_Ama_gloift.mp3"
    },
    {
        title: "Kanne Kanne Veesathe",
        artist: "Swetha Ashok, Narayani Gopan",
        album: "Kalki",
        dateAdded: "2 weeks ago",
        duration: "3:30",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777821978/Kanne_Kanne_Veesathe_-_Swetha_Ashok_Narayani_Gopan_Nanda_J_rv992p.mp3"
    },
    {
        title: "Thakili Pukilu",
        artist: "M.G. Sreekumar, Mohanlal, Sujatha Mohan",
        album: "Ravanaprabhu",
        dateAdded: "3 weeks ago",
        duration: "5:06",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777822038/Thakili_Pukilu_-_M.G._Sreekumar_Mohanlal_Sujatha_Mohan_zravxt.mp3"
    },
    {
        title: "Ada All Thotta Boopathi",
        artist: "Mani Sharma, Shankar Mahadevan",
        album: "Youth",
        dateAdded: "1 month ago",
        duration: "5:05",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777821957/Ada_All_Thotta_Boopathi_-_Mani_Sharma_Shankar_Mahadevan_nvx9zr.mp3"
    }
];

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const mainPlayBtn = document.getElementById('main-play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressArea = document.getElementById('progress-area');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');

const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');
const songListEl = document.getElementById('song-list');

const searchInput = document.getElementById('search-input');
const uploadBtn = document.getElementById('upload-btn');
const fileUpload = document.getElementById('file-upload');

let songIndex = 0;
let isPlaying = false;

// Initialize App
function init() {
    renderSongList();
    loadSong(songs[songIndex]);
    
    // Set initial volumes
    audioPlayer.volume = 1;
}

// Render Songs
function renderSongList() {
    songListEl.innerHTML = '';
    songs.forEach((song, index) => {
        const item = document.createElement('div');
        item.classList.add('song-item');
        item.setAttribute('data-index', index);
        
        item.innerHTML = `
            <div class="col-index">
                <span class="index-number">${index + 1}</span>
                <i class="fas fa-play play-hover-icon"></i>
            </div>
            <div class="song-info-col">
                <img src="cover.png" alt="${song.title}" class="song-img">
                <div class="song-details">
                    <div class="song-title">${song.title}</div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            </div>
            <div class="col-album">${song.album}</div>
            <div class="col-date">${song.dateAdded}</div>
            <div class="col-duration">${song.duration}</div>
        `;
        
        item.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        
        songListEl.appendChild(item);
    });
}

// Load Song
function loadSong(song) {
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    audioPlayer.src = song.src;
    
    // Update Active Class
    const allSongs = document.querySelectorAll('.song-item');
    allSongs.forEach(el => el.classList.remove('active'));
    
    const activeSong = document.querySelector(`.song-item[data-index="${songIndex}"]`);
    if(activeSong) activeSong.classList.add('active');
}

// Play Song
function playSong() {
    isPlaying = true;
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    mainPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audioPlayer.play();
}

// Pause Song
function pauseSong() {
    isPlaying = false;
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
    mainPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
    audioPlayer.pause();
}

// Prev Song
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// Next Song
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// Update Progress
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // Update Progress Bar Width
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    // Calculate display time
    let currentMins = Math.floor(currentTime / 60);
    let currentSecs = Math.floor(currentTime % 60);
    if(currentSecs < 10) currentSecs = `0${currentSecs}`;
    
    if(currentMins && currentSecs) {
       currentTimeEl.textContent = `${currentMins}:${currentSecs}`;
    }

    if(duration) {
        let durationMins = Math.floor(duration / 60);
        let durationSecs = Math.floor(duration % 60);
        if(durationSecs < 10) durationSecs = `0${durationSecs}`;
        totalDurationEl.textContent = `${durationMins}:${durationSecs}`;
    }
}

// Set Progress
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / width) * duration;
}

// Event Listeners
playPauseBtn.addEventListener('click', () => {
    const isPlayingNow = playIcon.classList.contains('fa-pause');
    if (isPlayingNow) {
        pauseSong();
    } else {
        playSong();
    }
});

mainPlayBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audioPlayer.addEventListener('timeupdate', updateProgress);
progressArea.addEventListener('click', setProgress);
audioPlayer.addEventListener('ended', nextSong);

// Search functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const allItems = document.querySelectorAll('.song-item');
    allItems.forEach((item, index) => {
        const song = songs[index];
        if (song.title.toLowerCase().includes(term) || song.artist.toLowerCase().includes(term)) {
            item.style.display = 'grid';
        } else {
            item.style.display = 'none';
        }
    });
});

// Upload functionality
uploadBtn.addEventListener('click', () => {
    fileUpload.click();
});

fileUpload.addEventListener('change', (e) => {
    const files = e.target.files;
    if (files.length === 0) return;
    
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileUrl = URL.createObjectURL(file);
        
        songs.push({
            title: file.name.replace(/\.[^/.]+$/, ""),
            artist: "Local Upload",
            album: "Local Files",
            dateAdded: "Just now",
            duration: "-:--",
            src: fileUrl
        });
    }
    
    renderSongList();
    
    // Maintain active class
    const activeSong = document.querySelector(`.song-item[data-index="${songIndex}"]`);
    if(activeSong) activeSong.classList.add('active');
    
    // Trigger search filter
    searchInput.dispatchEvent(new Event('input'));
});

// Run init
init();
