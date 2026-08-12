import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand" id="claps">
          <p className="site-footer__logo">
            Critic<span>Away</span>
          </p>
          <p>
            Movies, series, and games measured in claps from 1 (single clap) to
            10 (standing ovation).
          </p>
        </div>

        <div className="site-footer__links">
          <p className="site-footer__label">Explore</p>
          <Link href="/#trailers">Trailers</Link>
          <Link href="/#news">News</Link>
          <Link href="/#new-releases">New Releases</Link>
          <Link href="/#critics-picks">Critics Recommendation</Link>
          <Link href="/series">Series</Link>
          <Link href="/games">Games</Link>
          <Link href="/#claps">How Claps work</Link>
        </div>

        <div className="site-footer__socials">
          <p className="site-footer__label">Socials</p>
          <a
            href="https://www.instagram.com/criticaway/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link social-link--instagram"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
