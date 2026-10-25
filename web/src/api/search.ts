import { apiGet } from "./client";

// Mirrors api/schemas.py (field names as the API sends them).
export type ShowSearchResult = {
  tmdb_id: number;
  name: string;
  original_name: string;
  first_air_year: number | null;
  overview: string;
  poster_url: string | null;
  vote_average: number;
};

export type SearchResponse = {
  query: string;
  page: number;
  total_pages: number;
  total_results: number;
  results: ShowSearchResult[];
};

export function searchShows(
  query: string,
  signal?: AbortSignal,
): Promise<SearchResponse> {
  return apiGet<SearchResponse>("/search", { q: query }, signal);
}
