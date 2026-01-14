<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { 
  fetchLatestTvSeries, 
  searchTvSeries, 
  fetchTvGenreList, 
  fetchTvSeriesDetails,
  discoverTvSeries
} from '@/services/tmdbServices';
import { formatDate } from "@/utils/dateFormatter";
import MovieDetails from '@/components/movies/MovieDetails.vue';
import MovieSearch from '@/components/movies/Search/MovieSearch.vue';
import LatestTvSeriesFilters from '@/components/movies/Filters/LatestTvseriesFilters.vue'
import PartialBackground from '@/components/movies/common/partialBackground.vue';
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import Paginator from 'primevue/paginator';

const series = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const currentPage = ref(0);
const itemsPerPage = 40;
const selectedGenres = ref([]);
const sortBy = ref('popularity.desc');
const loadedImages = ref(new Set());
const totalSeries = ref(0);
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
    const genres = await fetchTvGenreList();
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

// Convert UI sort parameter to API parameter
const getSortParameter = () => {
  switch (sortBy.value) {
    case 'popularity': return 'popularity.desc';
    case 'vote_average': return 'vote_average.desc';
    case 'first_air_date': return 'first_air_date.desc';
    case 'name': return 'name.asc';
    default: return 'popularity.desc';
  }
};

// Load TV series using discover API for advanced filtering
const loadSeries = async () => {
  try {
    isLoading.value = true;
    let response;
    
    if (searchQuery.value) {
      response = await searchTvSeries(searchQuery.value, currentPage.value + 1);
    } else {
      const params = {
        page: currentPage.value + 1,
        sort_by: getSortParameter(),
        with_genres: getGenreIdsString(),
        'vote_average.gte': minRating.value > 0 ? minRating.value : undefined,
        'first_air_date.gte': `${yearRange.value[0]}-01-01`,
        'first_air_date.lte': `${yearRange.value[1]}-12-31`,
      };
      
      // Only add language filter if specified
      if (withOriginalLanguage.value) {
        params.with_original_language = withOriginalLanguage.value;
      }
      
      console.log('API params:', params); // Add this for debugging
      response = await discoverTvSeries(params);
    }
    
    // Fetch details for each series
    const seriesWithDetails = await Promise.all(
      response.results.slice(0, 40).map(async (show) => {
        try {
          const details = await fetchTvSeriesDetails(show.id);
          return { 
            ...show, 
            details,
            title: show.name,
            release_date: show.first_air_date
          };
        } catch (error) {
          console.error(`Error fetching details for series ${show.id}:`, error);
          return show;
        }
      })
    );
    
    series.value = seriesWithDetails;
    totalSeries.value = response.total_results;
    loadedImages.value = new Set();
  } catch (error) {
    console.error('Error fetching series:', error);
  } finally {
    isLoading.value = false;
  }
};

// Filtered series (only apply client-side filters when searching)
const filteredAndSortedSeries = computed(() => {
  if (!searchQuery.value) return series.value;
  
  let result = [...series.value];

  // Apply year range filter
  result = result.filter(show => {
    if (!show.first_air_date) return false;
    const year = new Date(show.first_air_date).getFullYear();
    return year >= yearRange.value[0] && year <= yearRange.value[1];
  });

  // Apply rating filter
  if (minRating.value > 0) {
    result = result.filter(show => 
      (show.vote_average || 0) >= minRating.value
    );
  }

  // Apply genre filter
  if (selectedGenres.value.length > 0) {
    result = result.filter(show => 
      show.genre_ids?.some(id => 
        selectedGenres.value.some(genre => genre.value === id)
      )
    );
  }

  // Apply language filter
  if (withOriginalLanguage.value) {
    result = result.filter(show => 
      show.original_language === withOriginalLanguage.value
    );
  }

  return result;
});

// Handlers
const handleSearch = (query) => {
  searchQuery.value = query;
  currentPage.value = 0;
  loadSeries();
};

const onPageChange = (event) => {
  currentPage.value = event.page;
  loadSeries();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Watch for filter changes to reload results
watch([selectedGenres, sortBy, yearRange, minRating, withOriginalLanguage], () => {
  // Only reload if not in search mode, otherwise we apply filters client-side
  if (!searchQuery.value) {
    currentPage.value = 0;
    loadSeries();
  }
}, { deep: true });

const handleReset = () => {
  selectedGenres.value = [];
  sortBy.value = 'popularity.desc';
  yearRange.value = [1900, new Date().getFullYear()];
  minRating.value = 0;
  withOriginalLanguage.value = '';
  loadSeries();
};

// Load genres and series when component mounts
onMounted(async () => {
  await loadGenres();
  await loadSeries();
});

// Add a computed property for formatting the status
const getShowStatus = (show) => {
  if (!show.details) return '';
  
  if (show.details.in_production) {
    return show.details.next_episode_to_air 
      ? 'Next Episode: ' + formatDate(show.details.next_episode_to_air.air_date)
      : 'Currently Airing';
  }
  
  return show.details.status === 'Ended' 
    ? `Ended (${formatDate(show.details.last_air_date)})` 
    : show.details.status;
};
</script>

<template>
  <div class="min-h-screen p-8">
    <PartialBackground class="partial-bg" />
    
    <div class="container mx-auto">
      <div class="grid w-full justify-center py-16">
        <h1 class="text-5xl font-bold mb-8 justify-center">Latest TV Series</h1>
      </div>
      
      <div class="search-section mb-6">
        <MovieSearch @search="handleSearch" :placeholder="'Search TV series by title, actor, or keyword...'" />
      </div>
      
      <div class="filter-section mb-8">
        <LatestTvSeriesFilters
          v-model:selectedGenres="selectedGenres"
          v-model:sortBy="sortBy"
          v-model:yearRange="yearRange"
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
        <div v-if="filteredAndSortedSeries.length === 0" 
             class="text-center text-2xl text-stone-400 min-h-[200px] flex items-center justify-center">
          No TV series found matching your criteria.
        </div>
        
        <TransitionGroup 
          name="movie-grid"
          tag="div"
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-8"
        >
          <RouterLink
            v-for="show in filteredAndSortedSeries" 
            :key="show.id"
            :to="'/tv/'+show.id+'/'+show.name"
            class="movie-item justify-self-center"
          >
            <MovieDetails 
              :movie="show"
              :genreMap="genreMap"
              size="large"
              class="movie-details-large"
            >
              <template #additional-info>
                <div class="flex flex-col gap-1 w-fit">
                  <small class="info-pill !text-xs !w-fit">
                    <i class="pi pi-calendar"></i>
                    {{ formatDate(show.first_air_date) }} - {{ getShowStatus(show) }}
                  </small>
                  <small class="info-pill !text-xs">
                    <i class="pi pi-list"></i>
                    {{ show.details?.number_of_seasons }} Season{{ show.details?.number_of_seasons !== 1 ? 's' : '' }}
                    ({{ show.details?.number_of_episodes }} Ep)
                  </small>
                  <small class="info-pill !text-xs">
                    <i class="pi pi-language"></i>
                    {{ show.details?.original_language?.toUpperCase() || 'Unknown' }}
                  </small>
                </div>
              </template>
            </MovieDetails>
          </RouterLink>
        </TransitionGroup>

        <Paginator 
          v-if="totalSeries > 0"
          :rows="itemsPerPage"
          :totalRecords="totalSeries"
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