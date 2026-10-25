import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
} from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import type { ShowSearchResult } from "../api/search";
import useDebouncedValue from "../hooks/useDebouncedValue";
import useShowSearch from "../hooks/useShowSearch";
import CloseIcon from "./icons/CloseIcon";
import SearchIcon from "./icons/SearchIcon";

const QUICK_RESULTS_LIMIT = 5;

export default function HeaderSearch() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const urlQuery = pathname === "/search" ? (searchParams.get("q") ?? "") : "";

  const [value, setValue] = useState(urlQuery);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the box in sync when the results page changes (e.g. browser back).
  useEffect(() => {
    if (pathname === "/search") setValue(urlQuery);
  }, [pathname, urlQuery]);

  const query = value.trim();
  const debouncedQuery = useDebouncedValue(isOpen ? query : "", 300);
  const { results, status } = useShowSearch(debouncedQuery);
  const quickResults = results.slice(0, QUICK_RESULTS_LIMIT);

  function showAllResults(event?: FormEvent) {
    event?.preventDefault();
    if (!query) return;
    setIsOpen(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  function clearSearch() {
    setValue("");
    inputRef.current?.focus();
  }

  // Close when focus leaves the whole search (input, button and dropdown).
  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
      setIsOpen(false);
  }

  return (
    <form
      role="search"
      className="relative w-full max-w-sm"
      onSubmit={showAllResults}
      onBlur={handleBlur}
    >
      <label className="input input-sm flex items-center gap-2 border-lilac bg-lilac/25 focus-within:border-lilac focus-within:outline-lilac">
        <input
          ref={inputRef}
          type="search"
          className="grow"
          placeholder="Search shows"
          aria-label="Search shows"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsOpen(false);
          }}
        />
        {value && (
          <button
            type="button"
            className="text-muted hover:text-base-content"
            aria-label="Clear search"
            onClick={clearSearch}
          >
            <CloseIcon />
          </button>
        )}
        <button
          type="submit"
          className="text-muted hover:text-base-content"
          aria-label="Show all results"
        >
          <SearchIcon />
        </button>
      </label>

      {isOpen && query && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded-box border border-base-300 bg-base-200 p-2 shadow-lg">
          {status === "loading" && (
            <div className="flex justify-center p-4">
              <span
                className="loading loading-spinner loading-sm text-primary"
                aria-label="Searching"
              />
            </div>
          )}

          {status === "error" && (
            <p className="p-3 text-sm text-error">
              Search isn’t available right now.
            </p>
          )}

          {status === "success" && quickResults.length === 0 && (
            <p className="p-3 text-sm text-muted">No shows found.</p>
          )}

          {status === "success" && quickResults.length > 0 && (
            <>
              <ul aria-label="Top results">
                {quickResults.map((show) => (
                  <QuickResult key={show.tmdb_id} show={show} />
                ))}
              </ul>
              <button
                type="submit"
                className="btn btn-ghost btn-sm mt-1 w-full justify-start font-semibold text-primary"
              >
                See all results for “{query}”
              </button>
            </>
          )}
        </div>
      )}
    </form>
  );
}

function QuickResult({ show }: { show: ShowSearchResult }) {
  return (
    <li className="flex items-center gap-3 rounded p-2 hover:bg-base-100">
      <div className="h-[60px] w-10 shrink-0 overflow-hidden rounded bg-base-300">
        {show.poster_url && (
          <img
            src={show.poster_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate font-semibold">{show.name}</p>
        {show.first_air_year !== null && (
          <p className="label-caps text-muted">{show.first_air_year}</p>
        )}
      </div>
    </li>
  );
}
