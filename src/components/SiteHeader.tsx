import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import { SiteNavMenu } from "@/components/SiteNavMenu";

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

  const browseLinks = [
    { href: "/#trailers", label: "Trailers" },
    { href: "/#news", label: "News" },
    { href: "/#movies", label: "Movies" },
    { href: "/#new-releases", label: "New Releases" },
    { href: "/#critics-picks", label: "Critics Picks" },
    { href: "/series", label: "Series" },
    { href: "/games", label: "Games" },
    ...(isAdmin ? [{ href: "/admin/reviews", label: "Admin" }] : []),
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <SiteNavMenu links={browseLinks} />
          <Link href="/" className="site-logo" aria-label="CriticAway home">
            Critic<span>Away</span>
          </Link>
        </div>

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

        <nav className="site-header__auth" aria-label="Account">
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
