import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative flex-shrink-0 w-40 lg:w-56 h-auto cursor-pointer transition-all duration-300 ease-out z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative w-full aspect-[2/3] rounded-sm overflow-hidden transition-all duration-300 ${isHovered ? 'shadow-2xl scale-110 -translate-y-4 z-20' : ''}`}>
        <img 
          src={movie.primaryImage?.url || 'https://via.placeholder.com/300x450/1c1c1c/FFFFFF?text=No+Poster'} 
          alt={movie.primaryTitle}
          className="w-full h-full object-cover rounded-sm"
          loading="lazy"
        />
        
        {isHovered && (
          <div className="absolute inset-x-0 bottom-0 p-3 bg-zinc-900 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-zinc-200 transition-colors">
                <Play className="fill-black text-black w-4 h-4 ml-0.5" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-zinc-500 flex items-center justify-center hover:border-white transition-colors">
                <Plus className="text-white w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-zinc-500 flex items-center justify-center hover:border-white transition-colors">
                <ThumbsUp className="text-white w-4 h-4" />
              </div>
              <div className="ml-auto w-8 h-8 rounded-full border-2 border-zinc-500 flex items-center justify-center hover:border-white transition-colors">
                <ChevronDown className="text-white w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-xs lg:text-sm font-bold truncate">{movie.primaryTitle}</h3>
              <div className="flex items-center gap-2 text-[10px] lg:text-[12px] text-zinc-400 font-semibold">
                <span className="text-green-500">{movie.rating?.aggregateRating || 'N/A'}</span>
                <span>{movie.startYear}</span>
                <span className="border px-1 border-zinc-600 rounded">16+</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {movie.genres?.slice(0, 3).map((genre, i) => (
                  <span key={i} className="text-[9px] text-zinc-300 whitespace-nowrap">
                    {genre}{i < 2 ? ' • ' : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
