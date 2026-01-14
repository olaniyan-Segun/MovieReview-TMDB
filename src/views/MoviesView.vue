<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { fetchAllMovies, searchMovies, fetchmovieGenreList, fetchMovieDetails } from '@/services/tmdbServices';
import { formatDate } from "@/utils/dateFormatter";
import MovieDetails from '@/components/movies/MovieDetails.vue';
import MovieSearch from '@/components/movies/Search/MovieSearch.vue';
import LatestMovieFilters from '@/components/movies/Filters/LatestMovieFilters.vue';
import PartialBackground from '@/components/movies/common/partialBackground.vue';
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import Paginator from 'primevue/paginator';
import { debounce } from 'lodash';


const oneDate = new Date();

const date = new Date(oneDate.getFullYear(), oneDate.getMonth(), oneDate.getDate()+1)

const formattedDate = date.toISOString().split('T')[0];

const movies = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const currentPage = ref(0);
const itemsPerPage = 40;
const selectedGenres = ref([]);
const sortBy = ref('popularity');
const yearRange = ref([1900, new Date().getFullYear()]);
const minRating = ref(0);
const withOriginalLanguage = ref('');
const showAdvanced = ref(false);
const loadedImages = ref(new Set());
const totalMovies = ref(0);
const first = computed(() => currentPage.value * itemsPerPage);
const isSearching = ref(false);
const genreMap = ref({});


// console.log(`${yearRange.value[1]}${formDate(date.toDateString())}`);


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

// Build filters object
const buildFilters = () => {
  const filters = {};
  
  // Add year filter for release dates
  if (yearRange.value) {
    filters.primary_release_date_gte = `${yearRange.value[0]}-01-01`;
    filters.primary_release_date_lte = `${yearRange.value[1]}${formattedDate.substring(4)}`;
  }
  
  // Rest of the filters...
  if (selectedGenres.value.length > 0) {
    filters.with_genres = selectedGenres.value.map(g => g.value).join(',');
  }
  
  filters.vote_average = minRating.value;
  // if (minRating.value > 0) {
  // }
  
  // Add language filter
  if (withOriginalLanguage.value) {
    filters.with_original_language = withOriginalLanguage.value.val;
  }
  
  if (sortBy.value) {
    filters.sort_by = sortBy.value;
  }
  
  return filters;
};

// Load movies
const loadMovies = async () => {
  try {
    isLoading.value = true;
    let response;
    
    if (searchQuery.value) {
      response = await searchMovies(searchQuery.value, currentPage.value + 1);
    } else {
      const filters = buildFilters();
      response = await fetchAllMovies(currentPage.value + 1, filters);
      // response.results.map((movie) => console.log(movie.vote_average))
    }
    
    // Fetch details for each movie
    const moviesWithDetails = await Promise.all(
      response.results.slice(0, 40).map(async (movie) => {
        try {
          const details = await fetchMovieDetails(movie.id);
          return { 
            ...movie, 
            details,
            status: details.status,
            runtime: details.runtime,
            budget: details.budget,
            revenue: details.revenue
          };
        } catch (error) {
          console.error(`Error fetching details for movie ${movie.id}:`, error);
          return movie;
        }
      })
    );
    
    console.log(moviesWithDetails);
    
    movies.value = moviesWithDetails;
    totalMovies.value = response.total_results;
    loadedImages.value = new Set();
  } catch (error) {
    console.error('Error fetching movies:', error);
  } finally {
    isLoading.value = false;
  }
};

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

// Watch for filter changes to reset pagination and reload movies
const debouncedLoadData = debounce(() => {
  currentPage.value = 0;
  if (!searchQuery.value) {
    loadMovies(); // or loadSeries() for TV
  }
}, 300);



watch([selectedGenres, yearRange, sortBy, minRating, withOriginalLanguage], () => {
  buildFilters();
  debouncedLoadData();
  // console.log(yearRange.value);
}, { deep: true });

// Watch for search query changes
watch(searchQuery, (newValue, oldValue) => {
  if (newValue === '' && oldValue !== '') {
    loadMovies();
  }
});



// Load genres and movies when component mounts
onMounted(async () => {
  await loadGenres();
  await loadMovies();
});

// Format movie status and runtime
const getMovieStatus = (movie) => {
  if (!movie.details) return '';
  const status = movie.details.status;
  const runtime = movie.details.runtime;
  return `${status}${runtime ? ` • ${runtime} min` : ''}`;
};

const handleReset = () => {
  selectedGenres.value = [];
  sortBy.value = 'popularity';
  yearRange.value = [1900, new Date().getFullYear()];
  minRating.value = 0;
  withOriginalLanguage.value = '';
  loadMovies();
};

const windowWidth = ref(0);
const updateWindowWidth = () => {
  windowWidth.value = window.innerWidth;
};

// Calculate items to show based on screen size
const itemsToShow = computed(() => {
  const width = windowWidth.value;
  if (width < 640) return 1;      // mobile
  if (width < 768) return 2;      // tablet
  if (width < 1024) return 3;     // small desktop
  return 4;                       // large desktop
});

onMounted(() => {
  updateWindowWidth();
  window.addEventListener('resize', updateWindowWidth);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateWindowWidth);
});
</script>

<template>
  <div class="min-h-screen p-8">
    <PartialBackground class="partial-bg" />
    
    <div class="container mx-auto">
      <div class="grid w-full justify-center py-16">
        <h1 class="text-5xl font-bold mb-8 justify-center">All Movies</h1>
      </div>
      
      <div class="search-filter mb-4">
        <MovieSearch @search="handleSearch" />
      </div>
      
      <LatestMovieFilters
        :selectedGenres="selectedGenres"
        :sortBy="sortBy"
        :yearRange="yearRange"
        :minRating="minRating"
        :withOriginalLanguage="withOriginalLanguage"
        :showAdvanced="showAdvanced"
        @update:selectedGenres="selectedGenres = $event"
        @update:sortBy="sortBy = $event"
        @update:yearRange="yearRange = $event"
        @update:minRating="minRating = $event"
        @update:withOriginalLanguage="withOriginalLanguage = $event"
        @update:showAdvanced="showAdvanced = $event"
        @reset="handleReset"
      />

      <div v-if="isLoading" class="flex justify-center items-center min-h-[400px]">
        <MoonLoader color="#f43f5e" />
      </div>
      
      <div v-else>
        <div class="text-sm text-stone-400 my-4">
          {{ totalMovies }} results found
        </div>
        
        <div v-if="movies.length === 0" 
             class="text-center text-2xl text-stone-400 min-h-[200px] flex items-center justify-center">
          No movies found matching your criteria.
        </div>
        
        <TransitionGroup 
          name="movie-grid"
          tag="div"
          class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-8"
        >
          <RouterLink
            v-for="movie in movies" 
            :key="movie.id"
            :to="'/movies/'+movie.id+'/'+movie.title"
            class="movie-item justify-self-center"
          >
            <MovieDetails 
              v-if="windowWidth > 640"
              :movie="movie"
              :genreMap="genreMap"
              :size="windowWidth < 1024 ? 'medium' : 'large'"
              class="movie-details-large"
            >
              <template #additional-info>
                <div class="flex flex-col gap-1 w-fit">
                  <small class="info-pill !text-xs !w-fit">
                    <i class="pi pi-calendar"></i>
                    {{ formatDate(movie.release_date) }} • {{ getMovieStatus(movie) }}
                  </small>
                  <small v-if="movie.details?.budget" class="info-pill !text-xs">
                    <i class="pi pi-dollar"></i>
                    Budget: ${{ (movie.details.budget / 1000000).toFixed(1) }}M
                  </small>
                  <small class="info-pill !text-xs">
                    <i class="pi pi-language"></i>
                    {{ movie.original_language?.toUpperCase() || 'Unknown' }}
                  </small>
                </div>
              </template>
            </MovieDetails>
            <MovieDetails 
              v-else-if="windowWidth <= 640"
              :movie="movie"
              :genreMap="genreMap"
              :size="windowWidth < 450 ? 'x-small' : 'small'"
              class="movie-details-large"
            >
              <template #additional-info>
                <div class="flex flex-col gap-1 w-fit">
                  <small class="info-pill !text-xs !w-fit">
                    <i class="pi pi-calendar"></i>
                    {{ formatDate(movie.release_date) }} • {{ getMovieStatus(movie) }}
                  </small>
                  <small v-if="movie.details?.budget" class="info-pill !text-xs">
                    <i class="pi pi-dollar"></i>
                    Budget: ${{ (movie.details.budget / 1000000).toFixed(1) }}M
                  </small>
                  <small class="info-pill !text-xs">
                    <i class="pi pi-language"></i>
                    {{ movie.original_language?.toUpperCase() || 'Unknown' }}
                  </small>
                </div>
              </template>
            </MovieDetails>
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

.info-pill {
  @apply bg-stone-800 bg-opacity-90 px-2 py-1 rounded flex items-center gap-2 w-fit;
}
</style>