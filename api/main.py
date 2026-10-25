import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import search
from tmdb_client import TMDBClient

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    # One shared HTTP client for TMDB, so connections are reused between requests.
    token = os.getenv("TMDB_API_TOKEN")
    app.state.tmdb = TMDBClient(token) if token else None
    yield
    if app.state.tmdb is not None:
        await app.state.tmdb.aclose()


app = FastAPI(title="TV Show Tracker API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search.router)


@app.get("/")
async def root():
    return {"message": "TV Show Tracker API is running"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
