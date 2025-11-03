function createLyricsPanel() {
  const existing = document.getElementById("lyrics-panel");
  if (existing) return existing;

  const panel = document.createElement("div");
  panel.id = "lyrics-panel";
  panel.innerHTML = `
    <div id="lyrics-header">
         Lyrics
      <button id="toggle-btn">−</button>
    </div>
    <div id="lyrics-content">Loading...</div>
  `;
  document.body.appendChild(panel);

  const btn = panel.querySelector("#toggle-btn");
  const content = panel.querySelector("#lyrics-content");

  btn.addEventListener("click", () => {
    const isCollapsed = content.style.display === "none";
    content.style.display = isCollapsed ? "block" : "none";
    btn.textContent = isCollapsed ? "−" : "+";
  });

  return panel;
}

function extractSongInfo() {
  const titleEl = document.querySelector('h1.title, h1.ytd-video-primary-info-renderer');
  if (!titleEl) return null;

  const title = titleEl.textContent.trim();
  let artist = "unknown";
  let song = title;

  if (title.includes(" - ")) {
    const parts = title.split(" - ");
    artist = parts[0];
    song = parts[1];
  }

  return { artist, song };
}

function fetchAndDisplayLyrics() {
  const panel = createLyricsPanel();
  const contentDiv = panel.querySelector("#lyrics-content");
  const songInfo = extractSongInfo();

  if (!songInfo) {
    contentDiv.textContent = "Could not detect song info.";
    return;
  }

  const { artist, song } = songInfo;
  contentDiv.textContent = `Fetching lyrics for ${song} by ${artist}...`;

  chrome.runtime.sendMessage({ type: "getLyrics", artist, title: song }, (response) => {
    contentDiv.textContent = response.lyrics || "No lyrics found.";
  });
}

let lastUrl = location.href;
setInterval(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    setTimeout(fetchAndDisplayLyrics, 2000);
  }
}, 1000);

window.addEventListener("load", () => {
  setTimeout(fetchAndDisplayLyrics, 3000);
});
