'use client';
import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

export default function HomePage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch('https://api.tvmaze.com/search/shows?q=batman')
      .then((res) => res.json())
      .then((data) => {
        // Extract relevant fields
        const cleanedData = data.map((item) => ({
          id: item.show.id,
          title: item.show.name,
          year: item.show.premiered ? item.show.premiered.split('-')[0] : 'N/A',
          image: item.show.image?.medium || 'https://via.placeholder.com/300x400?text=No+Image',
        }));
        setMovies(cleanedData);
      })
      .catch((err) => console.error('Error fetching data:', err));
  }, []);

  return (
    <div className="container">
      <h2 className="mb-4">🎬 Batman Movies</h2>
      <div className="row">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}
