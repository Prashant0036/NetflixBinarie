import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { api } from '../utils/api';

const Category = () => {
  const { type } = useParams();
  
  // Format the title for display
  const title = type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      <main className="pb-20">
        <div className="pt-24 px-4 lg:px-12 flex items-center gap-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-white">{title}</h1>
          <div className="border border-white/40 px-3 py-0.5 text-xs text-white bg-black/50 cursor-pointer hover:bg-zinc-800 transition-colors">
            Genres <span className="ml-2">▼</span>
          </div>
        </div>

        <div className="mt-8">
          <MovieRow 
            title={`Top ${title}`} 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title={`Trending in ${title}`} 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title="Critically Acclaimed" 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title="New Releases" 
            fetchAction={() => api.getTitles()} 
          />
        </div>
      </main>
    </div>
  );
};

export default Category;
