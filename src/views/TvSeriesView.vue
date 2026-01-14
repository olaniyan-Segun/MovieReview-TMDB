<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { fetchAllTvSeries, searchTvSeries, fetchTvGenreList, fetchTvSeriesDetails } from '@/services/tmdbServices';
import { formatDate } from "@/utils/dateFormatter";
import MovieDetails from '@/components/movies/MovieDetails.vue';
import MovieSearch from '@/components/movies/Search/MovieSearch.vue';
import LatestTvSeriesFilters from '@/components/movies/Filters/LatestTvseriesFilters.vue';
import PartialBackground from '@/components/movies/common/partialBackground.vue';
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import Paginator from 'primevue/paginator';
import { debounce } from 'lodash';


const oneDate = new Date();

const date = new Date(oneDate.getFullYear(), oneDate.getMonth(), oneDate.getDate()+1)

const formattedDate = date.toISOString().split('T')[0];



const series = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const currentPage = ref(0);
const itemsPerPage = 40;
const selectedGenres = ref([]);
const sortBy = ref('popularity.desc');
const yearRange = ref([1900, new Date().getFullYear()]);
const minRating = ref(0);
const withOriginalLanguage = ref('');
const showAdvanced = ref(false);
const loadedImages = ref(new Set());
const totalSeries = ref(0);
const first = computed(() => currentPage.value * itemsPerPage);
const isSearching = ref(false);
const genreMap = ref({});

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

// Build filters object
const buildFilters = () => {
  const filters = {};
  
  // Add year filter for air dates
  if (yearRange.value) {
    filters.first_air_date_gte = `${yearRange.value[0]}-01-01`;
    filters.first_air_date_lte = `${yearRange.value[1]}${formattedDate.substring(4)}`;
  }
  
  // Rest of the filters...
  if (selectedGenres.value.length > 0) {
    filters.with_genres = selectedGenres.value.map(g => g.value).join(',');
  }
  
  if (minRating.value > 0) {
    filters.vote_average_gte = minRating.value;
  }
  
  // Add language filter
  if (withOriginalLanguage.value) {
    filters.with_original_language = withOriginalLanguage.value.val;
  }
  
  if (sortBy.value) {
    filters.sort_by = sortBy.value;
  }
  
  return filters;
};
// Load TV series
const loadSeries = async () => {
  try {
    isLoading.value = true;
    let response;
    
    if (searchQuery.value) {
      response = await searchTvSeries(searchQuery.value, currentPage.value + 1);
    } else {
      const filters = buildFilters();
      response = await fetchAllTvSeries(currentPage.value + 1, filters);
    }
    
    // Fetch details for each series
    const seriesWithDetails = await Promise.all(
      response.results.slice(0, 40).map(async (show) => {
        try {
          const details = await fetchTvSeriesDetails(show.id);
          return { 
            ...show, 
            media_type: 'tv',
            details,
            title: show.name,
            release_date: show.first_air_date,
            last_air_date: details.last_air_date,
            status: details.status,
            number_of_seasons: details.number_of_seasons,
            number_of_episodes: details.number_of_episodes,
            in_production: details.in_production,
            next_episode_to_air: details.next_episode_to_air
          };
        } catch (error) {
          console.error(`Error fetching details for TV series ${show.id}:`, error);
          return show;
        }
      })
    );
    
    series.value = seriesWithDetails;
    totalSeries.value = response.total_results;
    loadedImages.value = new Set();
    
  } catch (error) {
    console.error('Error fetching TV series:', error);
  } finally {
    isLoading.value = false;
  }
};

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

// Watch for filter changes to reset pagination and reload series
const debouncedLoadData = debounce(() => {
  currentPage.value = 0;
  if (!searchQuery.value) {
    loadSeries(); // or loadSeries() for TV
  }
}, 300);

watch([selectedGenres, yearRange, sortBy, minRating, withOriginalLanguage], () => {
  debouncedLoadData();
}, { deep: true });

// Watch for search query changes
watch(searchQuery, (newValue, oldValue) => {
  if (newValue === '' && oldValue !== '') {
    loadSeries();
  }
});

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

const handleReset = () => {
  selectedGenres.value = [];
  sortBy.value = 'popularity';
  yearRange.value = [1900, new Date().getFullYear()];
  minRating.value = 0;
  withOriginalLanguage.value = '';
  loadSeries();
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
        <h1 class="text-5xl font-bold mb-8 justify-center">TV Series</h1>
      </div>
      
      <div class="search-filter mb-4">
        <MovieSearch @search="handleSearch" />
      </div>
      
      <LatestTvSeriesFilters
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
          {{ totalSeries }} results found
        </div>
        
        <div v-if="series.length === 0" 
             class="text-center text-2xl text-stone-400 min-h-[200px] flex items-center justify-center">
          No TV series found matching your criteria.
        </div>
        
        <TransitionGroup 
          name="movie-grid"
          tag="div"
          class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-8"
        >
          <RouterLink
            v-for="show in series" 
            :key="show.id"
            :to="'/tvseries/'+show.id+'/'+show.name"
            class="movie-item justify-self-center"
          >
            <MovieDetails 
              v-if="windowWidth > 640"
              :movie="show"
              :genreMap="genreMap"
              :size="windowWidth < 1024 ? 'medium' : 'large'"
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
            <MovieDetails 
              v-else-if="windowWidth <= 640"
              :movie="show"
              :genreMap="genreMap"
              :size="windowWidth < 450 ? 'x-small' : 'small'"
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