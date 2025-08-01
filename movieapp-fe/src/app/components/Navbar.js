'use client';
import Link from 'next/link';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" href="/home">🎬 MovieApp</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className={`nav-link ${pathname === '/home' ? 'active' : ''}`} href="/home">Home</Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${pathname === '/favorites' ? 'active' : ''}`} href="/favorites">Favorites</Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${pathname === '/watchlist' ? 'active' : ''}`} href="/watchlist">Watchlist</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
