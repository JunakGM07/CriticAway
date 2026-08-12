import { CatalogCard } from "@/components/CatalogCard";
import { searchCatalog } from "@/data/catalog";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  return {
    title: query ? `Search: ${query} · CriticAway` : "Search · CriticAway",
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = searchCatalog(query);

  return (
    <section className="section catalog-page">
      <div className="section__head">
        <h1>Search</h1>
        {query ? (
          <p>
            Results for <strong>&ldquo;{query}&rdquo;</strong> — {results.length}{" "}
            found across movies, series, and games.
          </p>
        ) : (
          <p>Type something in the search bar above to find titles.</p>
        )}
      </div>

      {query && results.length === 0 ? (
        <p className="search-empty">
          No matches yet. Try &ldquo;spider&rdquo;, &ldquo;harbor&rdquo;, or
          &ldquo;echo&rdquo;.
        </p>
      ) : null}

      {results.length > 0 ? (
        <div className="movie-grid">
          {results.map((item) => (
            <CatalogCard key={`${item.kind}-${item.slug}`} item={item} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
