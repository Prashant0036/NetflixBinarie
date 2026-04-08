import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, fetchAction }) => {
  const [movies, setMovies] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const rowRef = useRef(null);
  const containerRef = useRef(null);

  // Lazy loading the row itself to prevent initial heavy network/DOM load
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only load once
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const loadMovies = async () => {
        const data = await fetchAction();
        if (data && data.titles) {
          setMovies(data.titles);
        }
      };
      loadMovies();
    }
  }, [isVisible, fetchAction]);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="space-y-2 lg:space-y-4 px-4 lg:px-12 my-8 min-h-[250px]">
      <h2 className="text-lg lg:text-2xl font-bold text-zinc-100 transition-colors duration-200 hover:text-white cursor-pointer inline-flex items-center gap-1 group">
        {title} <span className="text-cyan-400 text-xs hidden group-hover:block ml-2 font-semibold">Explore All {'>'}</span>
      </h2>
      
      <div className="relative group">
        <ChevronLeft 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-black/50 h-full w-10 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80" 
        />
        
        <div 
          ref={rowRef}
          className="flex items-center gap-2 overflow-x-hidden scroll-smooth pb-4"
        >
          {movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          ) : (
            // Skeletons
            Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-40 lg:w-56 aspect-[2/3] bg-zinc-900 animate-pulse rounded" />
            ))
          )}
        </div>

        <ChevronRight 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-black/50 h-full w-10 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80" 
        />
      </div>
    </div>
  );
};

export default MovieRow;
