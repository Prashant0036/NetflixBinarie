const BASE_URL = 'https://api.imdbapi.dev';

/*
  API Service for IMDb Title operations.
  Includes local caching to avoid duplicate requests.
 */

class ApiService {
  constructor() {
    this.cache = new Map();
  }

  async fetchWithCache(url) {
    if (this.cache.has(url)) {
      return this.cache.get(url);
    }

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      const data = await response.json();
      this.cache.set(url, data);
      return data;
    } catch (error) {
      console.error('Fetch error:', error);
      return null;
    }
  }


  async getTitles() {
    const url = `${BASE_URL}/titles`;
    return this.fetchWithCache(url);
  }

  /*
    Get title details by ID.
   */
  async getTitleById(id) {
    const url = `${BASE_URL}/titles/${id}`;
    return this.fetchWithCache(url);
  }

  /*
    Search titles by query.
    Search can be done on ID, name, or release year (query string).
   */
  async searchTitles(query) {
    if (!query) return null;
    const url = `${BASE_URL}/search/titles?query=${encodeURIComponent(query)}`;
    return this.fetchWithCache(url);
  }
}

export const api = new ApiService();
