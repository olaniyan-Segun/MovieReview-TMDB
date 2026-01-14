<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { fetchLatestMovies, searchMovies, fetchmovieGenreList, fetchMovieDetails, discoverMovies } from '@/services/tmdbServices';
import MovieDetails from '@/components/movies/MovieDetails.vue';
import MovieSearch from '@/components/movies/Search/MovieSearch.vue';
import LatestMovieFilters from '@/components/movies/Filters/LatestMovieFilters.vue';
import PartialBackground from '@/components/movies/common/partialBackground.vue';
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import Paginator from 'primevue/paginator';

const movies = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const currentPage = ref(0);
const itemsPerPage = 40;
const selectedGenres = ref([]);
const sortBy = ref('popularity.desc');
const loadedImages = ref(new Set());
const totalMovies = ref(0);
const first = computed(() => currentPage.value * itemsPerPage);
const isSearching = ref(false);
const genreMap = ref({});
const numberOfPagesToFetch = 2;
const currentYear = new Date().getFullYear();
const yearRange = ref([1900, currentYear]);
const minRating = ref(0);
const withOriginalLanguage = ref('');
const showAdvanced = ref(false);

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

// Format genres from IDs to array format needed by API
const getGenreIdsString = () => {
  if (selectedGenres.value.length === 0) return '';
  return selectedGenres.value.map(genre => genre.value).join(',');
};

// Load movies using discover API for advanced filtering
const loadMovies = async () => {
  try {
    isLoading.value = true;
    let response;
    
    if (searchQuery.value) {
      response = await searchMovies(searchQuery.value, currentPage.value + 1);
    } else {
      const params = {
        page: currentPage.value + 1,
        sort_by: getSortParameter(),
        with_genres: getGenreIdsString(),
        'vote_average.gte': minRating.value > 0 ? minRating.value : undefined,
        'primary_release_date.gte': `${yearRange.value[0]}-01-01`,
        'primary_release_date.lte': `${yearRange.value[1]}-12-31`,
      };
      
      // Only add language filter if specified
      if (withOriginalLanguage.value) {
        params.with_original_language = withOriginalLanguage.value;
      }
      
      console.log('API params:', params); // Add this for debugging
      response = await discoverMovies(params);
    }
    
    // Fetch details for each movie
    const moviesWithDetails = await Promise.all(
      response.results.slice(0, 40).map(async (movie) => {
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

// Convert UI sort parameter to API parameter
const getSortParameter = () => {
  switch (sortBy.value) {
    case 'popularity': return 'popularity.desc';
    case 'vote_average': return 'vote_average.desc';
    case 'release_date': return 'primary_release_date.desc';
    case 'title': return 'original_title.asc';
    default: return 'popularity.desc';
  }
};

// Filtered movies (only apply client-side filters when searching)
const filteredAndSortedMovies = computed(() => {
  if (!searchQuery.value) return movies.value;
  
  let result = [...movies.value];

  // Apply year range filter
  result = result.filter(movie => {
    if (!movie.release_date) return false;
    const year = new Date(movie.release_date).getFullYear();
    return year >= yearRange.value[0] && year <= yearRange.value[1];
  });

  // Apply rating filter
  if (minRating.value > 0) {
    result = result.filter(movie => 
      (movie.vote_average || 0) >= minRating.value
    );
  }

  // Apply genre filter
  if (selectedGenres.value.length > 0) {
    result = result.filter(movie => 
      movie.genre_ids?.some(id => 
        selectedGenres.value.some(genre => genre.value === id)
      )
    );
  }

  // Apply language filter
  if (withOriginalLanguage.value) {
    result = result.filter(movie => 
      movie.original_language === withOriginalLanguage.value
    );
  }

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

// Watch for filter changes to reload results
watch([selectedGenres, sortBy, yearRange, minRating, withOriginalLanguage], () => {
  // Only reload if not in search mode, otherwise we apply filters client-side
  if (!searchQuery.value) {
    currentPage.value = 0;
    loadMovies();
  }
}, { deep: true });

const handleReset = () => {
  selectedGenres.value = [];
  sortBy.value = 'popularity.desc';
  yearRange.value = [1900, currentYear];
  minRating.value = 0;
  withOriginalLanguage.value = '';
  loadMovies();
};

// Load genres and movies when component mounts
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
        <h1 class="text-5xl font-bold mb-8 justify-center">Latest Movies</h1>
      </div>
      
      <div class="search-section mb-6">
        <MovieSearch @search="handleSearch" :placeholder="'Search movies by title, actor, or keyword...'" />
      </div>
      
      <div class="filter-section mb-8">
        <LatestMovieFilters
          v-model:selectedGenres="selectedGenres"
          v-model:sortBy="sortBy"
          v-model:minRating="minRating"
          v-model:withOriginalLanguage="withOriginalLanguage"
          v-model:showAdvanced="showAdvanced"
          @reset="handleReset"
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
  width: 300px;
}

.movie-details-large :deep(.details-overlay) {
  font-size: 1.1em;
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