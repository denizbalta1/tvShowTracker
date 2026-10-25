from typing import Any

import httpx

TMDB_BASE_URL = "https://api.themoviedb.org/3"
TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p"


class TMDBError(Exception):
    """TMDB couldn't be reached or answered with an error status."""


class TMDBClient:
    """Thin async wrapper around the TMDB v3 API. Keep all TMDB calls in here
    so the data source can be swapped later without touching the routes."""

    def __init__(self, token: str, timeout: float = 10.0) -> None:
        self._http = httpx.AsyncClient(
            base_url=TMDB_BASE_URL,
            headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
            timeout=timeout,
        )

    async def search_tv(self, query: str, page: int = 1) -> dict[str, Any]:
        return await self._get(
            "/search/tv", {"query": query, "page": page, "include_adult": "false"}
        )

    async def aclose(self) -> None:
        await self._http.aclose()

    async def _get(self, path: str, params: dict[str, Any]) -> dict[str, Any]:
        try:
            response = await self._http.get(path, params=params)
            response.raise_for_status()
        except httpx.HTTPError as exc:
            raise TMDBError(f"TMDB request to {path} failed: {exc}") from exc
        return response.json()


def poster_url(path: str | None, size: str = "w342") -> str | None:
    return f"{TMDB_IMAGE_BASE_URL}/{size}{path}" if path else None
