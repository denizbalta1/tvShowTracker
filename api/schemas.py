from pydantic import BaseModel


class ShowSearchResult(BaseModel):
    tmdb_id: int
    name: str
    original_name: str
    first_air_year: int | None
    overview: str
    poster_url: str | None
    vote_average: float


class SearchResponse(BaseModel):
    query: str
    page: int
    total_pages: int
    total_results: int
    results: list[ShowSearchResult]
