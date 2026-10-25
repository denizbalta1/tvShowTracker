import type { ShowSearchResult } from "../api/search";

type ShowCardProps = {
  show: ShowSearchResult;
};

export default function ShowCard({ show }: ShowCardProps) {
  return (
    <article className="group flex flex-col gap-2">
      <div className="aspect-[2/3] overflow-hidden rounded bg-base-300">
        {show.poster_url ? (
          <img
            src={show.poster_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-200 group-hover:brightness-75 group-hover:grayscale"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-sm text-muted transition duration-200 group-hover:brightness-90">
            No poster
          </div>
        )}
      </div>
      <div>
        <h2 className="font-semibold leading-snug">{show.name}</h2>
        {show.first_air_year !== null && (
          <p className="label-caps text-muted">{show.first_air_year}</p>
        )}
      </div>
    </article>
  );
}
