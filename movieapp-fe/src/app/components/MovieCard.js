'use client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './MovieCard.css';

export default function MovieCard({ movie }) {
  return (
    <div className="col-6 col-sm-4 col-md-3 col-lg-2 mb-4">
      <div className="card h-100 shadow-sm movie-card rounded-4">
        <img
          src={movie.image}
          className="card-img-top"
          alt={movie.title}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title" style={{ fontSize: '1rem' }}>{movie.title}</h5>
          <p className="card-text text-muted" style={{ fontSize: '0.85rem' }}>
            {movie.year}
          </p>
          <div className="mt-auto d-grid gap-2">
            <button className="btn btn-outline-danger btn-sm">
              <i className="bi bi-heart me-1"></i> Favorite
            </button>
            <button className="btn btn-outline-warning btn-sm">
              <i className="bi bi-bookmark-plus me-1"></i> Watchlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
