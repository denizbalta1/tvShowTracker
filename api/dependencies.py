from fastapi import HTTPException, Request, status

from tmdb_client import TMDBClient


def get_tmdb(request: Request) -> TMDBClient:
    client: TMDBClient | None = request.app.state.tmdb
    if client is None:
        raise HTTPException(
            status.HTTP_503_SERVICE_UNAVAILABLE, "Show search is not configured (TMDB_API_TOKEN)"
        )
    return client
