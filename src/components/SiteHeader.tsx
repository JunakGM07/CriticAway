import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export async function SiteHeader() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  let displayName: string | null = null;
  let isAdmin = false;

  if (supabaseConfigured) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("display_name, is_admin")
          .eq("id", user.id)
          .maybeSingle();
        displayName =
          profile?.display_name ??
          (user.user_metadata?.display_name as string | undefined) ??
          user.email?.split("@")[0] ??
          "Member";
        isAdmin = Boolean(profile?.is_admin);
      }
    } catch {
      // Supabase not reachable / tables missing yet
    }
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-logo" aria-label="CriticAway home">
          Critic<span>Away</span>
        </Link>

        <form className="site-search" action="/search" method="get" role="search">
          <label className="sr-only" htmlFor="site-search-input">
            Search CriticAway
          </label>
          <input
            id="site-search-input"
            type="search"
            name="q"
            placeholder="Search movies, series, games..."
            autoComplete="off"
          />
          <button type="submit">Search</button>
        </form>

        <nav className="site-nav" aria-label="Primary">
          <Link href="/#movies">Movies</Link>
          <Link href="/#new-releases">New Releases</Link>
          <Link href="/#critics-picks">Critics Picks</Link>
          <Link href="/series">Series</Link>
          <Link href="/games">Games</Link>
          {isAdmin ? <Link href="/admin/reviews">Admin</Link> : null}
          {displayName ? (
            <>
              <span className="site-nav__user">{displayName}</span>
              <form action={signOut}>
                <button type="submit" className="site-nav__button">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link href="/signup" className="site-nav__cta">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
