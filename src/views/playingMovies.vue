<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { fetchNowPlayingMoviesPages, searchMovies, fetchmovieGenreList, fetchMovieDetails } from '@/services/tmdbServices';
import MovieDetails from '@/components/movies/MovieDetails.vue';
import MovieSearch from '@/components/movies/Search/MovieSearch.vue';
import MovieFilters from '@/components/movies/Filters/MovieFilters.vue';
import PartialBackground from '@/components/movies/common/PartialBackground.vue';

import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import Paginator from 'primevue/paginator';

const movies = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const currentPage = ref(0);
const itemsPerPage = 40;
const selectedGenres = ref([]);
const selectedYear = ref('');
const sortBy = ref('popularity');
const loadedImages = ref(new Set());
const totalMovies = ref(0);
const first = computed(() => currentPage.value * itemsPerPage);
const isSearching = ref(false);
const genreMap = ref({});
const numberOfPagesToFetch = 1; // Only fetch one page at a time

// Load genres
const loadGenres = async () => {
  try {
    const genres = await fetchmovieGenreList();
    genreMap.value = genres.reduce((acc, genre) => {
      acc[genre.id] = genre.name;
      return acc;
    }, {});
  } catch (error) {
    console.error('Error fetching genres:', error);
  }
};

// Load movies based on search or normal fetch
const loadMovies = async () => {
  try {
    isLoading.value = true;
    let response;
    
    if (searchQuery.value) {
      response = await searchMovies(searchQuery.value, currentPage.value + 1);
    } else {
      response = await fetchNowPlayingMoviesPages(currentPage.value + 1);
    }
    
    // Fetch details for each movie
    const moviesWithDetails = await Promise.all(
      response.results.slice(0, 40).map(async (movie) => { // Limit to 40 movies
        try {
          const details = await fetchMovieDetails(movie.id);
          return { ...movie, details };
        } catch (error) {
          console.error(`Error fetching details for movie ${movie.id}:`, error);
          return movie;
        }
      })
    );
    
    movies.value = moviesWithDetails;
    totalMovies.value = response.total_results;
    loadedImages.value = new Set();
  } catch (error) {
    console.error('Error fetching movies:', error);
  } finally {
    isLoading.value = false;
  }
};

const handleImageLoad = (movie) => {
  loadedImages.value.add(movie.id);
};

const handleImageError = (movie) => {
  console.error(`Failed to load image for movie: ${movie.title}`);
  loadedImages.value.add(movie.id);
};

// Apply filters and sorting
const filteredAndSortedMovies = computed(() => {
  let result = [...movies.value];

  // Apply genre filter
  if (selectedGenres.value.length > 0) {
    result = result.filter(movie => 
      movie.genre_ids.some(id => 
        selectedGenres.value.some(genre => genre.value === id)
      )
    );
  }

  // Apply year filter
  if (selectedYear.value !== '') {
    result = result.filter(movie => {
      if (!movie.release_date) return false;
      const movieYear = new Date(movie.release_date).getFullYear().toString();
      return movieYear === selectedYear.value;
    });
  }

  // Apply sorting
  result.sort((a, b) => {
    switch (sortBy.value) {
      case 'popularity':
        return (b.popularity || 0) - (a.popularity || 0);
      case 'vote_average':
        return (b.vote_average || 0) - (a.vote_average || 0);
      case 'release_date':
        if (!a.release_date || !b.release_date) return 0;
        return new Date(b.release_date).getTime() - new Date(a.release_date).getTime();
      case 'title':
        if (!a.title || !b.title) return 0;
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return result;
});

// Handlers
const handleSearch = (query) => {
  searchQuery.value = query;
  currentPage.value = 0;
  loadMovies();
};

const onPageChange = (event) => {
  currentPage.value = event.page;
  loadMovies();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Watch for filter changes to reset pagination
watch([selectedGenres, selectedYear, sortBy], () => {
  currentPage.value = 0;
});

// Load genres when component mounts
onMounted(async () => {
  await loadGenres();
  await loadMovies();
});
</script>

<template>
  <div class="min-h-screen p-8">
    <PartialBackground class="partial-bg" />
    
    <div class="container mx-auto">
      <div class="grid w-full justify-center py-16">
        <h1 class="text-5xl font-bold mb-8 justify-center">Now Playing Movies</h1>
      </div>
      
      <div class="search-filter grid grid-cols-2 gap-4 items-center">
        <MovieSearch @search="handleSearch" />
        <MovieFilters
          v-model:selectedGenres="selectedGenres"
          v-model:selectedYear="selectedYear"
          v-model:sortBy="sortBy"
        />
      </div>

      <div v-if="isLoading" class="flex justify-center items-center min-h-[400px]">
        <MoonLoader color="#f43f5e" />
      </div>
      
      <div v-else>
        <div v-if="filteredAndSortedMovies.length === 0" 
             class="text-center text-2xl text-stone-400 min-h-[200px] flex items-center justify-center">
          No movies found matching your criteria.
        </div>
        
        <TransitionGroup 
          name="movie-grid"
          tag="div"
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-8"
        >
          <RouterLink
            v-for="movie in filteredAndSortedMovies" 
            :key="movie.id"
            :to="'/movies/'+movie.id+'/'+movie.title"
            class="movie-item justify-self-center"
          >
            <MovieDetails 
              :movie="movie"
              :genreMap="genreMap"
              size="large"
              class="movie-details-large"
            />
          </RouterLink>
        </TransitionGroup>

        <Paginator 
          v-if="totalMovies > 0"
          :rows="itemsPerPage"
          :totalRecords="totalMovies"
          :first="first"
          :rowsPerPageOptions="[40]"
          template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
          class="mt-4 p-2 bg-stone-800 rounded-lg"
          @page="onPageChange"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.movie-details-large :deep(img) {
  width: 300px;  /* Make images larger */
}

.movie-details-large :deep(.details-overlay) {
  font-size: 1.1em;  /* Slightly larger text */
}

:deep(.p-paginator) {
  background: transparent;
  border: none;
}

:deep(.p-paginator .p-paginator-page) {
  color: white;
  min-width: 2.5rem;
  height: 2.5rem;
}

:deep(.p-paginator .p-paginator-page.p-highlight) {
  background: #f43f5e;
  color: white;
}

:deep(.p-paginator .p-paginator-first),
:deep(.p-paginator .p-paginator-prev),
:deep(.p-paginator .p-paginator-next),
:deep(.p-paginator .p-paginator-last) {
  color: white;
}

:deep(.p-paginator .p-paginator-first:not(.p-disabled):hover),
:deep(.p-paginator .p-paginator-prev:not(.p-disabled):hover),
:deep(.p-paginator .p-paginator-next:not(.p-disabled):hover),
:deep(.p-paginator .p-paginator-last:not(.p-disabled):hover),
:deep(.p-paginator .p-paginator-page:not(.p-highlight):hover) {
  background: rgba(244, 63, 94, 0.2);
  color: white;
}
</style>