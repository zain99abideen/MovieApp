'use client';
import { useEffect, useState } from 'react';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We'll replace this with real API call later
    const fetchFavorites = async () => {
      try {
        // Simulated API response (empty for now)
        const data = []; // ← Replace with API response
        setFavorites(data);
      } catch (error) {
        console.error('Error fetching favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">⭐ Your Favorite Movies</h2>

      {loading ? (
        <p>Loading...</p>
      ) : favorites.length === 0 ? (
        <div className="text-center text-muted">
          <i className="bi bi-heart fs-1"></i>
          <p className="mt-3">Nothing added here</p>
        </div>
      ) : (
        <div className="row">
          {/* We'll map MovieCard here later */}
        </div>
      )}
    </div>
  );
}
