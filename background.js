const GENIUS_TOKEN = "L17p4-IZSoJUBxB0f3RjagFzn0st3ewKpFZkR5kWgOYsdHhI0J1sk87_r8MFDYp16VeNnxOZrrVo0fxsQNewRA";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "getLyrics") {
    console.log(request);
    const { artist, title } = request;

    
    fetch(`https://api.genius.com/search?q=${encodeURIComponent(artist + " " + title)}`, {
      headers: {
        Authorization: `Bearer ${GENIUS_TOKEN}`
      }
    })
      .then(res => res.json())
      .then(data => {
        const hits = data.response.hits;
        if (hits.length > 0) {
          const songUrl = hits[0].result.url;
          sendResponse({ lyrics: `Found on Genius:\n${songUrl}` });
        } else {
          sendResponse({ lyrics: "No lyrics found on Genius." });
        }
      })
      .catch(() => sendResponse({ lyrics: "Error fetching from Genius API." }));

    return true; 
  }
});
