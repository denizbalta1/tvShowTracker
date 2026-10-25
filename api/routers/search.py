from typing import Annotated, Any

from fastapi import APIRouter, Depends, HTTPException, Query, status

from dependencies import get_tmdb
from schemas import SearchResponse, ShowSearchResult
from tmdb_client import TMDBClient, TMDBError, poster_url

router = APIRouter(tags=["search"])


@router.get("/search", response_model=SearchResponse)
async def search_shows(
    q: Annotated[str, Query(min_length=1, max_length=100, description="Show title")],
    tmdb: Annotated[TMDBClient, Depends(get_tmdb)],
    page: Annotated[int, Query(ge=1, le=500)] = 1,
) -> SearchResponse:
    try:
        data = await tmdb.search_tv(q, page)
    except TMDBError as exc:
        raise HTTPException(status.HTTP_502_BAD_GATEWAY, "Could not reach TMDB") from exc

    return SearchResponse(
        query=q,
        page=data["page"],
        total_pages=data["total_pages"],
        total_results=data["total_results"],
        results=[_to_search_result(item) for item in data["results"]],
    )


def _to_search_result(item: dict[str, Any]) -> ShowSearchResult:
    # TMDB sends "" (not null) when the first air date is unknown.
    year = (item.get("first_air_date") or "")[:4]
    return ShowSearchResult(
        tmdb_id=item["id"],
        name=item["name"],
        original_name=item.get("original_name") or item["name"],
        first_air_year=int(year) if year.isdigit() else None,
        overview=item.get("overview") or "",
        poster_url=poster_url(item.get("poster_path")),
        vote_average=item.get("vote_average") or 0.0,
    )
