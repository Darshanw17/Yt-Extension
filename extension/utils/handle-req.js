
async function handleReq(URL, Body, sendResponse) {
    try {
        const response = await fetch(URL, Body);
        const responseData = await response.json();

        if (!response.ok) {
            throw Error(response?.error || "backend failed to fetch data!");
        }


        const hits = responseData.response.hits;
        console.log({hits,responseData});

        if (hits.length > 0) {
            const songUrl = hits[0].result.url;
            sendResponse({ lyrics: `Found on Genius:\n${songUrl}` });
        }
        else {
            sendResponse({ lyrics: "No fucking layrics found!" });
        }


    }
    catch (err) {
        return sendResponse({ error: err?.message || "something went wrong!" });
    }
}

export default handleReq;