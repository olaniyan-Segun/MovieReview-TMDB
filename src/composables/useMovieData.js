import { ref, onMounted } from "vue";
import {
  fetchPopularMovies,
  fetchNowPlayingMovie,
  fetchmovieGenreList,
  fetchWatchProviders,
  fetchMovieDetails,
} from "@/services/tmdbServices";

export function useMovieData() {
  const isLoadingPopularMovies = ref(true);
  const isLoadingNowPlayingMovies = ref(true);
  const popularMovies = ref([]);
  const nowPlaying = ref([]);
  const genres = ref([]);

  // Fetch Now Playing movies data
  const fetchNowPlayingData = async () => {
    try {
      const [genreList, nowPlayingMovies] = await Promise.all([
        fetchmovieGenreList(),
        fetchNowPlayingMovie(),
      ]);

      genres.value = genreList;

      nowPlaying.value = await Promise.all(
        nowPlayingMovies.map(async (movie) => {
          const movieGenres = movie.genre_ids.map(
            (id) => genres.value.find((genre) => genre.id === id)?.name || "Unknown"
          );

          const providers = await fetchWatchProviders(movie.id);
          const details = await fetchMovieDetails(movie.id);
          
          return {
            ...movie,
            genres: movieGenres,
            providers: providers?.flatrate || [],
            details: details
          };
        })
      );
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      isLoadingNowPlayingMovies.value = false;
    }
  };

  // Fetch Popular movies data
  const fetchPopularMoviesData = async () => {
    try {
      popularMovies.value = await fetchPopularMovies();
    } catch (error) {
      console.error("Error fetching Popular Movies", error);
    } finally {
      isLoadingPopularMovies.value = false;
    }
  };

  onMounted(() => {
    fetchNowPlayingData();
    fetchPopularMoviesData();
  });

  return {
    popularMovies,
    isLoadingPopularMovies,
    nowPlaying,
    isLoadingNowPlayingMovies,
  };
}