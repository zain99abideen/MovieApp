'use client';
import { useEffect, useState } from 'react';

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We'll replace this with real API call later
    const fetchWatchlist = async () => {
      try {
        // Simulated empty response
        const data = []; // ← Replace with API response later
        setWatchlist(data);
      } catch (error) {
        console.error('Error fetching watchlist:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">🎬 Your Watchlist</h2>

      {loading ? (
        <p>Loading...</p>
      ) : watchlist.length === 0 ? (
        <div className="text-center text-muted">
          <i className="bi bi-bookmark-plus fs-1"></i>
          <p className="mt-3">Nothing added here</p>
        </div>
      ) : (
        <div className="row">
          {/* Map MovieCard here when data available */}
        </div>
      )}
    </div>
  );
}
