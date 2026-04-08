import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { api } from '../utils/api';

const Home = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);

  useEffect(() => {
    const fetchHero = async () => {
      const data = await api.getTitles();
      if (data && data.titles && data.titles.length > 0) {
        // Just pick one for hero
        setFeaturedMovie(data.titles[Math.floor(Math.random() * 5)]);
      }
    };
    fetchHero();
  }, []);

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      <main className="pb-20">
        <Hero movie={featuredMovie} />
        
        <div className="-mt-16 relative z-20">
          <MovieRow 
            title="Trending Now" 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title="Popular on Netflix" 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title="New Releases" 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title="Watch It Again" 
            fetchAction={() => api.getTitles()} 
          />
          <MovieRow 
            title="Award-Winning TV Shows" 
            fetchAction={() => api.getTitles()} 
          />
        </div>
      </main>
    </div>
  );
};

export default Home;
