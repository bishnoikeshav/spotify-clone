console.log("WELCOME TO SPOTIFY");

let songIndex = 0;

let audioElement = new Audio();

let masterPlay = document.getElementById("masterPlay");

let myProgressBar = document.getElementById("myProgressBar");

let gif = document.getElementById("giff");

let currentSong = document.querySelector(".currentSong");

let songHolder = document.querySelector(".song-holder");

let next = document.getElementById("play-after");

let previous = document.getElementById("play-before");

let bannerCover = document.getElementById("bannerCover");

let bannerSongName = document.getElementById("bannerSongName");

let bannerArtist = document.getElementById("bannerArtist");

let bannerListeners = document.getElementById("bannerListeners");

let bannerDuration = document.getElementById("bannerDuration");

let bannerPlay = document.getElementById("bannerPlay");

let previewSongIndex = 0;

let songs = [
  {
    songName: "Maruti",
    songPath: "resource/audio/Maruti_1.mp3",
    songCover: "resource/cover/maruti.png",
    duration: "3:33",
    listeners: "15.2M listeners",
    artist: "Dhanda Nyoliwala,Ron Likhari,Miki Malang",
  },

  {
    songName: "Hola Amigo",
    songPath: "resource/audio/hola.mp3",
    songCover: "resource/cover/hola.jpg",
    duration: "3:46",
    listeners: "7.2M listeners",
    artist: "KR$NA,Seedhe Maut,Umair",
  },

  {
    songName: "Naam Chale",
    songPath: "resource/audio/naam.mp3",
    songCover: "resource/cover/naam.jpg",
    duration: "2:29",
    listeners: "1.2M listeners",
    artist: "Vikram Sarkar",
  },

  {
    songName: "Jaat Bangdo",
    songPath: "resource/audio/jaat.mp3",
    songCover: "resource/cover/jaat.jpg",
    duration: "3:09",
    listeners: "9.2M listeners",
    artist: "Khasa Aala Chahar,Dj Sky",
  },

  {
    songName: "Kaala Asla",
    songPath: "resource/audio/kaala.mp3",
    songCover: "resource/cover/kaala.jpg",
    duration: "2:29",
    listeners: "2.2M listeners",
    artist: "MC SQUARE,Simran Choudhary",
  },

  {
    songName: "Boom Shaka",
    songPath: "resource/audio/boom.mp3",
    songCover: "resource/cover/boom.jpg",
    duration: "3:38",
    listeners: "8.2M listeners",
    artist: "KI$NA,Dhanda Nyoliwala",
  },
  {
    songName: "Bhid Mat",
    songPath: "resource/audio/mat.mp3",
    songCover: "resource/cover/mat.jpg",
    duration: "3:14",
    listeners: "5.2M listeners",
    artist: "Duryodhan Rana,Prodysoundspace",
  },
];

// CREATE SONG LIST AUTOMATICALLY

songs.forEach((song, index) => {
  songHolder.innerHTML += `

    <div class="songItems">

        <img src="${song.songCover}">

        <span class="title-song">
            ${song.songName}
        </span>

        <div class="duration">

         <span>
        ${song.duration}
    </span>

            <span class="player"
            data-index="${index}">

                <i class="fa-solid fa-circle-play"></i>

            </span>

        </div>

    </div>

    `;
});

let allSongItems = document.querySelectorAll(".songItems");

allSongItems.forEach((element, index) => {
  element.addEventListener("click", () => {
    previewSongIndex = index;

    updateBanner(index);
  });
});

bannerPlay.addEventListener("click", () => {
  // SWITCH TO NEW SONG

  if (songIndex !== previewSongIndex) {
    playSong(previewSongIndex);

    return;
  }

  // PAUSE

  if (!audioElement.paused) {
    audioElement.pause();

    updatePlayUI(false);
  }

  // RESUME
  else {
    audioElement.play();

    updatePlayUI(true);
  }
});

function updateBanner(index) {
  const playlistBanner = document.querySelector(".playlistBanner");

  // SHRINK OLD BANNER

  playlistBanner.classList.add("bannerChanging");

  setTimeout(() => {
    // CHANGE CONTENT

    bannerCover.src = songs[index].songCover;

    bannerSongName.innerHTML = songs[index].songName;

    bannerArtist.innerHTML = songs[index].artist;

    bannerListeners.innerHTML = songs[index].listeners;

    bannerDuration.innerHTML = songs[index].duration;

    // EXPAND NEW BANNER

    playlistBanner.classList.remove("bannerChanging");

    // PLAY ICON STATE

    if (index === songIndex && !audioElement.paused) {
      bannerPlay.innerHTML = '<i class="fa-solid fa-circle-pause"></i>';
    } else {
      bannerPlay.innerHTML = '<i class="fa-solid fa-circle-play"></i>';
    }
  }, 180);
}

function pauseIcons() {
  masterPlay.innerHTML = '<i class="fa-solid fa-circle-play"></i>';

  bannerPlay.innerHTML = '<i class="fa-solid fa-circle-play"></i>';
}

function resetSongItemIcons() {
  let allIcons = document.querySelectorAll(".player i");

  allIcons.forEach((icon) => {
    icon.classList.remove("fa-circle-pause");

    icon.classList.add("fa-circle-play");
  });
}
function updatePlayUI(isPlaying) {
  // RESET ALL SONG LIST ICONS

  resetSongItemIcons();

  // CURRENT PLAYING SONG ICON

  let currentIcon = document.querySelector(
    `.player[data-index="${songIndex}"] i`,
  );

  // PLAY STATE

  if (isPlaying) {
    masterPlay.innerHTML = '<i class="fa-solid fa-circle-pause"></i>';

    bannerPlay.innerHTML = '<i class="fa-solid fa-circle-pause"></i>';

    if (currentIcon) {
      currentIcon.classList.remove("fa-circle-play");

      currentIcon.classList.add("fa-circle-pause");
    }

    gif.style.opacity = 1;
  }

  // PAUSE STATE
  else {
    masterPlay.innerHTML = '<i class="fa-solid fa-circle-play"></i>';

    bannerPlay.innerHTML = '<i class="fa-solid fa-circle-play"></i>';

    gif.style.opacity = 0;
  }
}

// PLAY SONG FUNCTION

function playSong(index) {
  resetSongItemIcons();

  songIndex = index;

  audioElement.src = songs[index].songPath;

  currentSong.innerHTML = songs[index].songName;

  audioElement.currentTime = 0;

  audioElement.play();

  updatePlayUI(true);

  updateBanner(index);
}

next.addEventListener("click", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }

  playSong(songIndex);
});

previous.addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex = songs.length - 1;
  } else {
    songIndex -= 1;
  }

  playSong(songIndex);
});

// CLICK ON SONG PLAY BUTTON

let songItemPlay = document.querySelectorAll(".player");

songItemPlay.forEach((element) => {
  element.addEventListener("click", (e) => {
    let index = e.currentTarget.dataset.index;

    previewSongIndex = index;

    playSong(index);
  });
});

// MASTER PLAY BUTTON

masterPlay.addEventListener("click", () => {
  if (audioElement.src == "") {
    playSong(songIndex);
  } else if (audioElement.paused) {
    audioElement.play();

    updatePlayUI(true);
  } else {
    audioElement.pause();

    masterPlay.innerHTML = '<i class="fa-solid fa-circle-play"></i>';

    updatePlayUI(false);
  }
});

// UPDATE PROGRESS BAR

audioElement.addEventListener("timeupdate", () => {
  let progress = (audioElement.currentTime / audioElement.duration) * 100;

  myProgressBar.value = progress;
  myProgressBar.style.setProperty("--progress", `${progress}%`);
});

// SEEK SONG

myProgressBar.addEventListener("input", () => {
  audioElement.currentTime =
    (myProgressBar.value * audioElement.duration) / 100;
});

audioElement.addEventListener("ended", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }

  playSong(songIndex);
});

updateBanner(0);

audioElement.src = songs[0].songPath;

currentSong.innerHTML = songs[0].songName;
