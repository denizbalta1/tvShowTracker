import { useEffect, useState } from "react";

import { searchShows, type ShowSearchResult } from "../api/search";

export type SearchStatus = "idle" | "loading" | "success" | "error";

// Fetches shows for `query`; an empty query resets to idle.
export default function useShowSearch(query: string) {
  const [results, setResults] = useState<ShowSearchResult[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");

  useEffect(() => {
    if (!query) {
      setResults([]);
      setStatus("idle");
      return;
    }

    // Cancel the previous request when the query changes, so old results never win.
    const controller = new AbortController();
    setStatus("loading");

    searchShows(query, controller.signal)
      .then((data) => {
        setResults(data.results);
        setStatus("success");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, [query]);

  return { results, status };
}
