import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { api } from '../utils/api';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const performSearch = async () => {
      setLoading(true);
      const data = await api.searchTitles(query);
      if (data && data.titles) {
        setResults(data.titles);
      } else {
        setResults([]);
      }
      setLoading(false);
    };

    // Debounce is handled by the Navbar's input timing, 
    // but we add an extra layer if needed here.
    const timeoutId = setTimeout(performSearch, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar />
      
      <main className="pt-24 px-4 lg:px-12 pb-10">
        <h2 className="text-zinc-500 text-sm mb-6">
          Search results for: <span className="text-white font-bold">"{query}"</span>
        </h2>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
          </div>
        ) : (
          <>
            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-y-12 gap-x-4">
                {results.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-zinc-400">Your search for "{query}" did not have any matches.</p>
                <div className="mt-4 text-zinc-500 text-sm">
                  <p>Suggestions:</p>
                  <ul className="list-disc list-inside mt-2 inline-block text-left">
                    <li>Try different keywords</li>
                    <li>Looking for a movie or TV show?</li>
                    <li>Try using a title, actor, or director</li>
                  </ul>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Search;
