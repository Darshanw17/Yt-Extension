from pydantic import BaseModel ,Field
from typing import Annotated

class Body(BaseModel) : 
    artist : Annotated[str,Field(...,description="Give the artist name here.")]
    title : Annotated[str,Field(...,description="Give the yt-video title here.")]