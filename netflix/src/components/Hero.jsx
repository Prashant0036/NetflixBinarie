import React from 'react';
import { Play, Info } from 'lucide-react';

const Hero = ({ movie }) => {
  if (!movie) return <div className="h-[95vh] bg-black" />;

  return (
    <div className="relative h-[95vh] w-full">
      {/* Background Poster */}
      <img 
        src={movie.primaryImage?.url || 'https://via.placeholder.com/1920x1080/000000/FFFFFF?text=Featured'} 
        alt={movie.primaryTitle}
        className="w-full h-full object-cover"
      />

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent">
        <div className="flex flex-col justify-center h-full px-4 lg:px-12 pt-32 pb-48 max-w-3xl space-y-4">
          <h1 className="text-4xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
            {movie.primaryTitle}
          </h1>
          
          <div className="flex items-center gap-3 text-zinc-300 font-semibold">
            <span className="text-green-500">{movie.rating?.aggregateRating * 10}% Match</span>
            <span>{movie.startYear}</span>
            <span className="border border-zinc-500 px-1 text-xs">HDR</span>
            <span className="text-xs uppercase px-1 border border-zinc-500 rounded">{movie.type}</span>
          </div>

          <p className="text-sm lg:text-lg text-zinc-100 line-clamp-3 lg:line-clamp-4 drop-shadow-md">
            {movie.plot}
          </p>

          <div className="flex items-center gap-4 pt-4">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded font-bold hover:bg-white/80 transition-colors">
              <Play className="fill-black w-6 h-6" /> Play
            </button>
            <button className="flex items-center gap-2 bg-zinc-600/60 text-white px-8 py-2 rounded font-bold hover:bg-zinc-600/40 transition-colors backdrop-blur-sm">
              <Info className="w-6 h-6" /> More Info
            </button>
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 w-full h-64 bg-gradient-to-t from-black via-black/50 to-transparent" />
    </div>
  );
};

export default Hero;
