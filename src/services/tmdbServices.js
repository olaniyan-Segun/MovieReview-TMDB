import axios from "axios";

const API_KEY = "f7c96dedfb2ea10eddcb7d6467a6eb5c";
const BASE_URL = "https://api.themoviedb.org/3";

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "en-US",
  }
});

export const fetchPopularMovies = async () => {
  try {
    const response = await tmdb.get("/movie/popular");
    return response.data.results; // Make sure `response` is defined here
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    throw error; // Optional: re-throw the error for handling in the calling function
  }
};


// fetch Top Rated
export const fetchTopratedMovies = async () => {
  try {
    const response = await tmdb.get("/movie/top_rated");
    return response.data.results;
  } catch (error) {
    console.error("Error fetching Top Rated movies:", error);
    throw error; // Optional: re-throw the error for handling in the calling function
  }
}

// Fetch Now Playing
export const fetchNowPlayingMovie =  async () => {
  try {
    const response = await tmdb.get('/movie/now_playing');
    return response.data.results;
  } catch (error) {
    console.error("Error fetching Top Rated movies:", error);
    throw error;
  }
}

export const fetchNowPlayingMoviesPages = async (page = 2) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&page=${page}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching now playing movies:', error);
    throw error;
  }
};

// Fetch Now Playing
export const fetchmovieGenreList =  async () => {
  try {
    const response = await tmdb.get('/genre/movie/list');
    return response.data.genres;    
  } catch (error) {
    console.error("Error fetching Movies Genre:", error);
    throw error;
  }
}

export const fetchWatchProviders = async (movieId, userRegion = 'US') => {
  const API_KEY = 'f7c96dedfb2ea10eddcb7d6467a6eb5c';
  const url = `https://api.themoviedb.org/3/movie/${movieId}/watch/providers?api_key=${API_KEY}`;

  try {
    const response = await axios.get(url);
    const providers = response.data.results;

    // Check if user's region has watch providers, fallback to 'US' if not available
    if (providers[userRegion]) {
      return providers[userRegion];
    } else if (providers['US']) {
      console.warn(`No providers found for region "${userRegion}". Defaulting to US.`);
      return providers['US'];
    } else {
      console.warn('No providers found for either user region or US.');
      return 'null';
    }
  } catch (error) {
    console.error('Error fetching watch providers:', error);
    throw error;
  }
};

export const fetchGenres = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching genres:', error);
    throw error;
  }
};


export const searchMovies = async (query, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

const getUserRegion = async () => {
  try {
    const response = await axios.get('https://ipapi.co/json/'); // Use a free IP geolocation API
    const regionCode = response.data.country; // The ISO country code (e.g., 'US', 'IN')
    return regionCode || 'US'; // Fallback to US if no region is found
  } catch (error) {
    console.error('Error fetching user region:', error);
    return 'US'; // Fallback to US on error
  }
};


export const getWatchProvidersForUser = async (movieId) => {
  try {
    const userRegion = await getUserRegion();
    const providers = await fetchWatchProviders(movieId, userRegion);
    return providers;
  } catch (error) {
    console.error('Error fetching watch providers:', error);
    throw error;
  }
};


export const fetchMovieCredits = async (movieId) => {
  try {
    const response = await tmdb.get(`/movie/${movieId}/credits`);
    return response.data;
  } catch (error) {
    console.error("Error fetching movie credits:", error);
    throw error;
  }
}

export const fetchSimilarMovies = async (movieId) => {
  try {
    const response = await tmdb.get(`/movie/${movieId}/similar`);
    return response.data.results;
  } catch (error) {
    console.error("Error fetching similar movies:", error);
    throw error;
  }
}

export const fetchMovieDetails = async (movieId) => {
  const url =  `/movie/${movieId}`;

  try {
    const response = await tmdb.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details", error);
    throw error;
  }
}

export const fetchMovieVideos = async (movieId) => {
  try {
    const response = await tmdb.get(`/movie/${movieId}/videos`);
    return response.data.results;
  } catch (error) {
    console.error("Error fetching movie videos:", error);
    throw error;
  }
};

export const fetchMovieReviews = async (movieId) => {
  try {
    const response = await tmdb.get(`/movie/${movieId}/reviews`);
    return response.data.results;
  } catch (error) {
    console.error("Error fetching movie reviews:", error);
    throw error;
  }
};

export const fetchUpcomingMovies = async () => {
  try {
    const response = await tmdb.get('/movie/upcoming');
    return response.data.results;
  } catch (error) {
    console.error("Error fetching upcoming movies:", error);
    throw error;
  }
};

export const fetchMoviesByGenre = async (genreId, page = 1) => {
  try {
    const response = await tmdb.get('/discover/movie', {
      params: {
        with_genres: genreId,
        page: page
      }
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching movies by genre:", error);
    throw error;
  }
};

export default tmdb;

export const fetchLatestTvSeries = async (page = 1) => {
  try {
    const response = await tmdb.get('/tv/on_the_air', {
      params: { page }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching latest TV series:", error);
    throw error;
  }
};

export const fetchTvSeriesDetails = async (seriesId) => {
  try {
    const response = await tmdb.get(`/tv/${seriesId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching TV series details:", error);
    throw error;
  }
};

export const searchTvSeries = async (query, page = 1) => {
  try {
    const response = await tmdb.get('/search/tv', {
      params: {
        query: encodeURIComponent(query),
        page
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error searching TV series:", error);
    throw error;
  }
};

export const fetchTvGenreList = async () => {
  try {
    const response = await tmdb.get('/genre/tv/list');
    return response.data.genres;
  } catch (error) {
    console.error("Error fetching TV genres:", error);
    throw error;
  }
};

// Person/Cast Related Endpoints
export const fetchPersonDetails = async (personId) => {
  try {
    const response = await tmdb.get(`/person/${personId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching person details:", error);
    throw error;
  }
};

export const fetchPersonMovieCredits = async (personId) => {
  try {
    const response = await tmdb.get(`/person/${personId}/movie_credits`);
    return response.data;
  } catch (error) {
    console.error("Error fetching person movie credits:", error);
    throw error;
  }
};

export const fetchPersonSocialMedia = async (personId) => {
  try {
    const response = await tmdb.get(`/person/${personId}/external_ids`);
    return response.data;
  } catch (error) {
    console.error("Error fetching person social media:", error);
    throw error;
  }
};

// Additional Movie Endpoints
export const fetchLatestMovies = async (page = 1) => {
  try {
    const response = await tmdb.get('/movie/now_playing', {
      params: { page }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching latest movies:", error);
    throw error;
  }
};

export const fetchTrendingMovies = async () => {
  try {
    const response = await tmdb.get('/trending/movie/week');
    return response.data;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    throw error;
  }
};

export const fetchTopRatedMovies = async () => {
  try {
    const response = await tmdb.get('/movie/top_rated');
    return response.data;
  } catch (error) {
    console.error("Error fetching top rated movies:", error);
    throw error;
  }
};


export const discoverMovies = async (params = {}) => {
  try {
    // Ensure date parameters are properly formatted
    const formattedParams = {
      ...params,
      'primary_release_date.gte': params['primary_release_date_gte'],
      'primary_release_date.lte': params['primary_release_date_lte'],
      'vote_average.gte': params['vote_average'],
    };
    
    const response = await tmdb.get('/discover/movie?include_adult=false', { params: formattedParams });
    return response.data;
  } catch (error) {
    console.error("Error discovering movies:", error);
    throw error;
  }
};

export const discoverTvSeries = async (params = {}) => {
  try {
    // Ensure date parameters are properly formatted
    const formattedParams = {
      ...params,
      'first_air_date.gte': params['first_air_date_gte'],
      'first_air_date.lte': params['first_air_date_lte'],
      'vote_average.gte': params['vote_average'],
    };
    
    const response = await tmdb.get('/discover/tv?include_adult=false', { params: formattedParams });
    return response.data;
  } catch (error) {
    console.error("Error discovering TV series:", error);
    throw error;
  }
};

// Update the existing functions to use discover API
export const fetchAllMovies = async (page = 1, filters = {}) => {
  try {
    // console.log(filters);
    
    const params = {
      page,
      sort_by: 'popularity.desc',
      ...filters
    };
    
    // console.log(params);
    
    return await discoverMovies(params);
  } catch (error) {
    console.error('Error fetching all movies:', error);
    throw error;
  }
};

export const fetchAllTvSeries = async (page = 1, filters = {}) => {
  try {
    const params = {
      page,
      sort_by: 'popularity.desc',
      ...filters
    };
    return await discoverTvSeries(params);
  } catch (error) {
    console.error('Error fetching TV series:', error);
    throw error;
  }
};


// TV Series specific endpoints
export const fetchTvCredits = async (seriesId) => {
  try {
    const response = await tmdb.get(`/tv/${seriesId}/credits`);
    return response.data;
  } catch (error) {
    console.error("Error fetching TV credits:", error);
    throw error;
  }
}

export const fetchSimilarTvSeries = async (seriesId) => {
  try {
    const response = await tmdb.get(`/tv/${seriesId}/similar`);
    return response.data;
  } catch (error) {
    console.error("Error fetching similar TV series:", error);
    throw error;
  }
}

export const getWatchProvidersForTv = async (seriesId) => {
  try {
    const userRegion = await getUserRegion();
    const response = await tmdb.get(`/tv/${seriesId}/watch/providers`);
    const providers = response.data.results;
    return providers[userRegion] || providers['US'] || null;
  } catch (error) {
    console.error("Error fetching TV watch providers:", error);
    throw error;
  }
}


// the sort filter option is not working, for AllMoviesView and AllTvseriesView make sure the items gotten are only between the year range selected not above or below also make sure that the select language filter option is working. Create an UpComingMoviesViews and UpComingTvseriesViews for not released movies and series. for the movieDetails add the number of reviews in a small text. for the TvseriesView and MoviesView i don't know if there should be a different and specific filter from the LatestTvseriesView and LatestMoviesView. for LatestTvseriesView and LatestMoviesView should only get items that are within one year of the current year. create a NowPlayingMovies and NowPlayingTvSeries for the currently available items to watch and add another filter options for it.