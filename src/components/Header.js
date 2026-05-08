import { regions } from '../data/regions';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-logo" href="#top">
          France &amp; Outre-Mer
        </a>
        <nav className="site-nav" aria-label="Destinations">
          <ul className="site-nav__list">
            {regions.map((r) => (
              <li key={r.id}>
                <a href={`#${r.id}`}>{r.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
