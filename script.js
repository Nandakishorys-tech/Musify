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
    },
    {
        title: "Pappi Appacha",
        artist: "Ranjith, Gemon",
        album: "Pappi Appacha",
        dateAdded: "Just now",
        duration: "4:15",
        src: "https://res.cloudinary.com/dvimls6sq/video/upload/q_auto/f_auto/v1777828474/Pappi_Appacha_-_Ranjith_Gemon_qatipa.mp3"
    }
];

// State
let customPlaylists = {};
let currentSongs = songs; // Points to active playlist or main songs array
let songIndex = 0;
let isPlaying = false;
let targetSongForPlaylist = null; // Used by context menu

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
const searchSuggestions = document.getElementById('search-suggestions');
const createPlaylistBtn = document.getElementById('create-playlist-btn');
const sidebarPlaylists = document.getElementById('sidebar-playlists');
const contextMenu = document.getElementById('context-menu');
const contextPlaylistList = document.getElementById('context-playlist-list');
const homeBtn = document.getElementById('home-btn');

// Initialize App
function init() {
    renderSongList();
    if(currentSongs.length > 0) {
        loadSong(currentSongs[songIndex]);
    }
    audioPlayer.volume = 1;
}

// Render Songs
function renderSongList() {
    songListEl.innerHTML = '';
    
    if (currentSongs.length === 0) {
        songListEl.innerHTML = '<div style="padding: 24px; color: var(--text-base);">This playlist is empty. Add songs from the Home view!</div>';
        return;
    }

    currentSongs.forEach((song, index) => {
        const item = document.createElement('div');
        item.classList.add('song-item');
        item.setAttribute('data-index', index);
        
        // Highlight active song
        if (song === currentSongs[songIndex]) {
            item.classList.add('active');
        }
        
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
            <div class="col-duration">
                <button class="song-options-btn"><i class="fas fa-ellipsis-h"></i></button>
                <span style="margin-left: 12px;">${song.duration}</span>
            </div>
        `;
        
        // Click on song to play
        item.addEventListener('click', (e) => {
            // Prevent playing if options button is clicked
            if (e.target.closest('.song-options-btn')) return;
            
            songIndex = index;
            loadSong(currentSongs[songIndex]);
            playSong();
        });

        // Click on options button
        const optionsBtn = item.querySelector('.song-options-btn');
        optionsBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent playing song
            showContextMenu(e, song);
        });
        
        songListEl.appendChild(item);
    });
}

// Load Song
function loadSong(song) {
    if (!song) return;
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    audioPlayer.src = song.src;
    
    // Update Active Class
    const allSongs = document.querySelectorAll('.song-item');
    allSongs.forEach(el => el.classList.remove('active'));
    
    const activeSong = document.querySelector(`.song-item[data-index="${songIndex}"]`);
    if(activeSong) activeSong.classList.add('active');
}

// Play / Pause Logic
function playSong() {
    isPlaying = true;
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    mainPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audioPlayer.play();
}

function pauseSong() {
    isPlaying = false;
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
    mainPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
    audioPlayer.pause();
}

function prevSong() {
    if (currentSongs.length === 0) return;
    songIndex--;
    if (songIndex < 0) {
        songIndex = currentSongs.length - 1;
    }
    loadSong(currentSongs[songIndex]);
    playSong();
}

function nextSong() {
    if (currentSongs.length === 0) return;
    songIndex++;
    if (songIndex > currentSongs.length - 1) {
        songIndex = 0;
    }
    loadSong(currentSongs[songIndex]);
    playSong();
}

// Progress Bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    let currentMins = Math.floor(currentTime / 60);
    let currentSecs = Math.floor(currentTime % 60);
    if(currentSecs < 10) currentSecs = `0${currentSecs}`;
    
    if(currentMins && currentSecs) currentTimeEl.textContent = `${currentMins}:${currentSecs}`;

    if(duration) {
        let durationMins = Math.floor(duration / 60);
        let durationSecs = Math.floor(duration % 60);
        if(durationSecs < 10) durationSecs = `0${durationSecs}`;
        totalDurationEl.textContent = `${durationMins}:${durationSecs}`;
    }
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}

// Search Suggestions functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    searchSuggestions.innerHTML = '';
    
    if (term === '') {
        searchSuggestions.style.display = 'none';
        return;
    }
    
    // Search only in the main songs array globally
    const matches = songs.filter(song => 
        song.title.toLowerCase().includes(term) || 
        song.artist.toLowerCase().includes(term)
    );
    
    if (matches.length > 0) {
        matches.forEach(song => {
            const item = document.createElement('div');
            item.classList.add('suggestion-item');
            item.innerHTML = `
                <img src="cover.png" class="suggestion-img">
                <div class="suggestion-details">
                    <span class="suggestion-title">${song.title}</span>
                    <span class="suggestion-artist">${song.artist}</span>
                </div>
            `;
            
            // Click suggestion to play immediately
            item.addEventListener('click', () => {
                // Switch context to main songs array so queue works normally
                currentSongs = songs;
                songIndex = songs.indexOf(song);
                document.querySelector('.playlist-title').textContent = "Top Hits Mix";
                renderSongList();
                loadSong(songs[songIndex]);
                playSong();
                
                // Clear search
                searchInput.value = '';
                searchSuggestions.style.display = 'none';
            });
            
            searchSuggestions.appendChild(item);
        });
        searchSuggestions.style.display = 'block';
    } else {
        searchSuggestions.style.display = 'none';
    }
});

// Hide suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
        searchSuggestions.style.display = 'none';
    }
    if (!e.target.closest('.context-menu')) {
        contextMenu.style.display = 'none';
    }
});

// Playlists Logic
function updateSidebarPlaylists() {
    sidebarPlaylists.innerHTML = '';
    for (const playlistName in customPlaylists) {
        const li = document.createElement('li');
        li.textContent = playlistName;
        li.addEventListener('click', () => {
            // Switch current view to this playlist
            currentSongs = customPlaylists[playlistName];
            songIndex = 0;
            document.querySelector('.playlist-title').textContent = playlistName;
            
            // Highlight active in sidebar
            document.querySelectorAll('.sidebar-playlists li').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            homeBtn.classList.remove('active');
            
            renderSongList();
            if(currentSongs.length > 0) {
                loadSong(currentSongs[0]);
                if(isPlaying) playSong();
            }
        });
        sidebarPlaylists.appendChild(li);
    }
}

createPlaylistBtn.addEventListener('click', () => {
    const name = prompt("Enter playlist name:");
    if (name && name.trim() !== '') {
        if (!customPlaylists[name]) {
            customPlaylists[name] = [];
            updateSidebarPlaylists();
        } else {
            alert("Playlist already exists!");
        }
    }
});

// Home Button returns to main songs array
homeBtn.addEventListener('click', () => {
    currentSongs = songs;
    document.querySelector('.playlist-title').textContent = "Top Hits Mix";
    homeBtn.classList.add('active');
    document.querySelectorAll('.sidebar-playlists li').forEach(el => el.classList.remove('active'));
    renderSongList();
});

// Context Menu (Add to Playlist)
function showContextMenu(e, song) {
    targetSongForPlaylist = song;
    contextPlaylistList.innerHTML = '';
    
    const playlistNames = Object.keys(customPlaylists);
    if (playlistNames.length === 0) {
        const li = document.createElement('li');
        li.textContent = "No playlists created";
        li.style.color = "var(--text-base)";
        contextPlaylistList.appendChild(li);
    } else {
        playlistNames.forEach(name => {
            const li = document.createElement('li');
            li.textContent = name;
            li.addEventListener('click', () => {
                // Avoid duplicates
                if (!customPlaylists[name].includes(targetSongForPlaylist)) {
                    customPlaylists[name].push(targetSongForPlaylist);
                }
                contextMenu.style.display = 'none';
                
                // if we are currently viewing that playlist, re-render
                if (currentSongs === customPlaylists[name]) {
                    renderSongList();
                }
            });
            contextPlaylistList.appendChild(li);
        });
    }

    contextMenu.style.display = 'block';
    
    // Position menu near cursor
    let x = e.clientX;
    let y = e.clientY;
    
    // Keep it on screen
    if (x + 160 > window.innerWidth) x = window.innerWidth - 160;
    if (y + 150 > window.innerHeight) y = window.innerHeight - 150;
    
    contextMenu.style.left = `${x}px`;
    contextMenu.style.top = `${y}px`;
}

// Global Event Listeners
playPauseBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());
mainPlayBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audioPlayer.addEventListener('timeupdate', updateProgress);
progressArea.addEventListener('click', setProgress);
audioPlayer.addEventListener('ended', nextSong);

// Start
init();
