let audio = document.getElementById("audio");
let playlist = document.getElementById("playlist");
let fileInput = document.getElementById("fileInput");
let searchBar = document.getElementById("searchBar");

let songs = [];
let currentIndex = 0;

// Upload songs
fileInput.onchange = () => {
    for (let file of fileInput.files) {
        songs.push({ name: file.name, file: URL.createObjectURL(file) });
    }
    renderPlaylist(songs);
};

// Display playlist
function renderPlaylist(list) {
    playlist.innerHTML = "";

    list.forEach((song, index) => {
        let li = document.createElement("li");
        li.textContent = song.name;

        li.onclick = () => playSelectedSong(index);

        playlist.appendChild(li);
    });
}

// Play selected song
function playSelectedSong(index) {
    currentIndex = index;
    audio.src = songs[index].file;
    document.getElementById("currentSong").innerText = songs[index].name;
    audio.play();
}

// Play/Pause
function playPause() {
    if (audio.paused) audio.play();
    else audio.pause();
}

// Next Song
function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    playSelectedSong(currentIndex);
}

// Previous Song
function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    playSelectedSong(currentIndex);
}

// Volume Control
document.getElementById("volume").oninput = function () {
    audio.volume = this.value;
};

// Search
searchBar.oninput = () => {
    let filtered = songs.filter(song =>
        song.name.toLowerCase().includes(searchBar.value.toLowerCase())
    );
    renderPlaylist(filtered);
};
