import handleReq from "./utils/handle-req.js";

chrome.runtime.onMessage.addListener((request, _ , sendResponse) => {
  if (request.type === "getLyrics") {
    console.log(request);
    const { artist, title } = request;
    
    const URL= "http://127.0.0.1:8000/get-metadata"; 
    const Body = {
      method: "POST", 
      body : JSON.stringify({artist,title}) , 
      headers : {
        "content-type": "application/json"
      }
    }

    handleReq(URL,Body,sendResponse);

    return true; 
  }
});
