from fastapi import FastAPI
from fastapi.responses import JSONResponse
from schema.meta_data import Body 
from dotenv import load_dotenv
from utils.helper import encodeURIComponent
from fastapi.middleware.cors import CORSMiddleware

import requests
import os
import json


# Load environment variables from .env file
load_dotenv()

# creating application // 
app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],
)


# root endpoint // 
@app.get('/')
def rootPage() : 
    return JSONResponse(status_code=200,content={"message":"good to go.."})


# health // 
@app.get('/health') 
def health() : 
    return JSONResponse(status_code=200,content={
        "status" : "ok" , 
        "fast_api_version" : "25.2" ,
        "loaded" : True  
    })

@app.post('/get-metadata')
def handleMetaData(Body:Body) :

    try : 
        token= os.getenv("GENIUS_ACCESS_TOKEN")

        url=f"https://api.genius.com/search?q={encodeURIComponent(f"{Body.artist} {Body.title}")}" 
        headers= {
            "Authorization" : f"Bearer {token}"
        }

        if token is None : 
            return JSONResponse(status_code=404,content={"error":"GENIUS_ACCESS_TOKEN NOT FOUND!"})


        response= requests.get(url,headers=headers)
        
        if response.status_code != 200 : 
            return JSONResponse(status_code=response.status_code,content={"error":str(response.text)})
        
        data= json.loads(response.text).get("response")
        return JSONResponse(status_code=200,content={"response":data})

    except Exception as error : 
        return JSONResponse(status_code=500,content={"error":str(error)})

