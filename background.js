

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "getLyrics") {
    console.log(request);
    const { artist, title } = request;

    
    fetch(`https://api.genius.com/search?q=${encodeURIComponent(artist + " " + title)}`, {
      headers: {
        Authorization: `Bearer ${process.env.GENIUS_ACCESS_TOKEN}`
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
      .catch((error) => sendResponse({err:error?.message || "Some went wrong!"}));

    return true; 
  }
});
