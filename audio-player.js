const nowPlaying = document.querySelector(".now-playing");
const trackArt = document.querySelector(".track-art");
const trackNameContainer = document.querySelector(".track-name");
const trackName = trackNameContainer.querySelector("span");
const trackArtist = document.querySelector(".track-artist");
const playPauseButton = document.querySelector(".play-pause-track");
const nextButton = document.querySelector(".next-track");
const previousButton = document.querySelector(".previous-track");

// Mixtape state
let trackIndex = 0;
let isPlaying = false;
let trackList = [];
const currentTrack = document.createElement("audio");
const artFrames = [
  "./assets/mixtape-frame-1.png",
  "./assets/mixtape-frame-2.png",
  "./assets/mixtape-frame-3.png",
  "./assets/mixtape-frame-4.png",
  "./assets/mixtape-frame-5.png",
  "./assets/mixtape-frame-6.png",
];
let artFrameIndex = 0;
let artAnimationTimer;

// Preload artwork frames to reduce flicker when the mixtape animation starts
artFrames.forEach((src) => {
  const image = new Image();
  image.src = src;
});

previousButton.addEventListener("click", previousTrack);
playPauseButton.addEventListener("click", togglePlayPause);
nextButton.addEventListener("click", nextTrack);
currentTrack.addEventListener("ended", nextTrack);
trackName.addEventListener("animationend", (event) => {
  // first-pass animation ended. Looping (enter-from-right) animation starts.
  if (
    event.animationName === "first-pass" &&
    trackNameContainer.classList.contains("is-playing")
  ) {
    trackNameContainer.classList.add("looping");
  }
});

async function loadTracklist() {
  const response = await fetch("./audio/tracklist.json");

  if (!response.ok) {
    throw new Error(`Could not load tracklist: ${response.status}`);
  }

  trackList = await response.json();

  if (!Array.isArray(trackList) || trackList.length === 0) {
    throw new Error("tracklist is empty or invalid");
  }
}

// Animates the artwork frames.
// This starts when a track loads and continues even while paused.
function startArtAnimation() {
  clearInterval(artAnimationTimer);

  trackArt.style.backgroundImage = `url("${artFrames[artFrameIndex]}")`;

  artAnimationTimer = setInterval(() => {
    artFrameIndex = (artFrameIndex + 1) % artFrames.length;
    trackArt.style.backgroundImage = `url("${artFrames[artFrameIndex]}")`;
  }, 270);
}

function loadTrack(index) {
  const track = trackList[index];

  trackNameContainer.classList.remove("is-playing", "looping");

  currentTrack.src = track.file;
  currentTrack.load();

  startArtAnimation();

  trackName.textContent = track.title;
  trackArtist.textContent = track.artist;
  nowPlaying.textContent = `PLAYING ${index + 1} OF ${trackList.length}`;
}

function togglePlayPause() {
  isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
  currentTrack.play();
  isPlaying = true;
  trackNameContainer.classList.add("is-playing"); //triggers first-pass animation
  playPauseButton.textContent = "⏸";
}

function pauseTrack() {
  currentTrack.pause();
  isPlaying = false;
  playPauseButton.textContent = "▶";
}

function nextTrack() {
  trackIndex = (trackIndex + 1) % trackList.length;
  loadTrack(trackIndex);
  playTrack();
}

function previousTrack() {
  trackIndex = (trackIndex - 1 + trackList.length) % trackList.length;
  loadTrack(trackIndex);
  playTrack();
}

async function startPlayer() {
  await loadTracklist();
  loadTrack(trackIndex);
}

startPlayer().catch(console.error);
