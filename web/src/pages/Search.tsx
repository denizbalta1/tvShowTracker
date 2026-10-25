import { useSearchParams } from "react-router-dom";

import ShowCard from "../components/ShowCard";
import useShowSearch from "../hooks/useShowSearch";

// Full results for the header search: /search?q=...
export default function Search() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const { results, status } = useShowSearch(query);

  return (
    <section className="flex flex-col gap-6 pt-2">
      <h1 className="text-2xl font-semibold tracking-tight">
        {query ? `Results for “${query}”` : "Search"}
      </h1>

      {!query && (
        <p className="text-muted">Use the search bar above to find a show.</p>
      )}

      {status === "loading" && (
        <span
          className="loading loading-spinner text-primary"
          aria-label="Searching"
        />
      )}

      {status === "error" && (
        <p className="text-error">
          Search isn’t available right now. Is the API running?
        </p>
      )}

      {status === "success" && results.length === 0 && (
        <p className="text-muted">No shows found.</p>
      )}

      {status === "success" && results.length > 0 && (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-x-5 gap-y-8">
          {results.map((show) => (
            <li key={show.tmdb_id}>
              <ShowCard show={show} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
