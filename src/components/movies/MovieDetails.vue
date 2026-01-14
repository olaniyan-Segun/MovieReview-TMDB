<script setup>
import { ref, computed } from 'vue';
import { formatDate } from "@/utils/dateFormatter";
import MovieRating from "./MovieRating.vue";
import Skeleton from 'primevue/skeleton';
import MoviePosterPlaceholder from './MoviePosterPlaceholder.vue';
import { useRouter } from 'vue-router';
import LatestMovieFilters from './Filters/LatestMovieFilters.vue';

const router = useRouter();

const props = defineProps({
  movie: {
    type: Object,
    required: true
  },
  genreMap: {
    type: Object,
    default: () => ({})
  },
  size: {
    type: String,
    default: 'large' // 'large' or 'small'
  }
});

const isDetailsOpen = ref(false);
const isImageLoading = ref(true);
const hasImageError = ref(false);

const toggleDetails = () => {
  isDetailsOpen.value = !isDetailsOpen.value;
};

const handleImageLoad = () => {
  isImageLoading.value = false;
};

const handleImageError = () => {
  isImageLoading.value = false;
  hasImageError.value = true;
};

const genres = computed(() => {
  if (props.movie.genres) {
    return props.movie.genres;
  }
  return (props.movie.genre_ids || []).map(id => props.genreMap[id] || id) || [];
});

const dimensions = computed(() => {
  switch (props.size) {
    case 'large':
      return {
        width: '300px',
        height: '450px'
      };
    case 'medium':
      return {
        width: '240px',
        height: '360px'
      };
    case 'small':
      return {
        width: '200px',
        height: '300px'
      };
      case 'x-small':
      return {
        width: '150px',
        height: '250px'
      };
    default:
      return {
        width: '240px',
        height: '360px'
      };
  }
});

const handlePosterClick = (event) => {
  // If details are open, just close them
  if (isDetailsOpen.value) {
    isDetailsOpen.value = false;
    return;
  }
  // Otherwise navigate to movie page
  navigateToMovie();
};

const navigateToMovie = () => {
  const isTV = props.movie.media_type === 'tv';
  
  // Debug logging
  console.log('Movie props:', {
    id: props.movie.id,
    title: props.movie.title,
    name: props.movie.name,
    mediaType: props.movie.media_type,
    hasSeasons: props.movie.number_of_seasons,
    fullObject: props.movie
  });
  
  const routeName = isTV ? 'tv-series' : 'movie';
  const params = {
    id: props.movie.id,
    ...(isTV 
      ? { name: props.movie.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
      : { title: props.movie.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
    )
  };
  
  console.log('Route info:', { routeName, params });
  
  router.push({
    name: routeName,
    params: params
  });
};

const handleDetailsClick = (event) => {
  if (window.innerWidth >= 960) {
    // On larger screens, navigate
    navigateToMovie();
  } else {
    // On mobile, prevent navigation and just toggle details
    event.preventDefault();
    event.stopPropagation();
  }
};

// Add a computed property to determine if it's a TV show
const isTvShow = computed(() => {
  return props.movie.hasOwnProperty('number_of_seasons');
});

// Add a computed property for formatted runtime
const formattedRuntime = computed(() => {
  if (!props.movie.details?.runtime) return '';
  return `${Math.floor(props.movie.details.runtime / 60)}h ${props.movie.details.runtime % 60}m`;
});

// Add computed property for title
const title = computed(() => {
  return props.movie.title || props.movie.name || 'Untitled';
});

// Add computed property for release date
const releaseDate = computed(() => {
  return props.movie.release_date || props.movie.first_air_date;
});

</script>

<template>
  <div class="w-fit movie-item-inner relative !text-xs" :style="{ width: dimensions.width }">
    <!-- Skeleton Loader -->
    <div v-if="isImageLoading" class="relative">
      <Skeleton :width="dimensions.width" :height="dimensions.height" />
    </div>

    <!-- Movie Poster with Click Handler -->
    <div class="poster-container" @click="handlePosterClick">
      <template v-if="!hasImageError">
        <img
          :src="'https://image.tmdb.org/t/p/w500/' + movie.poster_path"
          :alt="movie.title"
          :class="[
            'border-primary border-2 relative',
            { 'hidden': isImageLoading },
            size === 'large' ? 'w-[300px]' : 'w-60'
          ]"
          @load="handleImageLoad"
          @error="handleImageError"
        />
      </template>

      <!-- Poster Placeholder for Error -->
      <MoviePosterPlaceholder 
        v-else 
        :class="size === 'large' ? 'w-[300px]' : 'w-60'"
      />
    </div>
    
    <!-- Mobile Menu Toggle -->
    <button 
      class="mobile-menu-toggle md:hidden absolute bottom-3 right-2 p-1 bg-black/50 rounded-full"
      @click.prevent.stop="toggleDetails"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="1" />
        <circle cx="12" cy="5" r="1" />
        <circle cx="12" cy="19" r="1" />
      </svg>
    </button>

    <!-- Details Overlay -->
    <div 
      v-if="!isImageLoading"
      class="details-overlay"
      :class="{ 'is-open': isDetailsOpen }"
      @click.prevent.stop="handleDetailsClick"
    >
      <div class="details-content" @click.prevent.stop="handleDetailsClick">
        <!-- Rating Section -->
        <div class="flex justify-between items-start w-full">
          <div class="grid gap-2">
            <div class="star-rating flex items-center gap-2 h-fit bg-stone-800 bg-opacity-90 p-2 rounded">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="23"
                height="23"
                viewBox="0 0 22.924 21.899"
              >
                <path
                  d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z"
                  transform="translate(-224.538 -857)"
                  fill="#ffc800"
                  stroke="#fcda60"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
              </svg>
              <div class="flex items-baseline">
                <span class="text-lg font-bold">
                  {{ Math.round(movie.vote_average * 10) / 10 }}
                </span>
                <span class="text-gray-300 text-sm">/10</span>
              </div>
            </div>
            <div class="info-pill test-sm h-fit w-fit">
              {{ movie.vote_count }}
            </div>
          </div>

          <!-- Info Pills -->
          <div class="flex flex-col justify-items-end gap-2">
            <!-- Use TV show slot if available -->
            <slot name="additional-info">
              <!-- Default movie info -->
              <small class="info-pill !text-xs">
                <i class="pi pi-calendar"></i>
                {{ formatDate(releaseDate) }}
              </small>
              <small v-if="formattedRuntime" class="info-pill !text-xs">
                <i class="pi pi-clock"></i>
                {{ formattedRuntime }}
              </small>
              <small class="info-pill !text-xs w-fit justify-self-end">
                <i class="pi pi-language"></i>
                {{ movie.details?.original_language || 'Unknown' }}
              </small>
            </slot>
          </div>
        </div>

        
        <!-- Genres -->
        <div class="flex flex-wrap gap-2 mt-auto items-end">
          <!-- Overview -->
          <em class="overview text-sm text-gray-200 line-clamp-3 self-baseline bg-stone-800 bg-opacity-90 p-1 rounded h-fit">
            {{ movie.overview || 'No overview available.' }}
          </em>
          <span
            v-for="genre in genres"
            :key="genre"
            class="bg-blue-800 text-xs rounded px-[.25rem] py-[.125rem] h-fit"
          >
            {{ typeof genre === 'string' ? (genre === 'Science Fiction' ? 'Sci-Fi' : genre) : genre.name }}
          </span>
        </div>
      </div>
    </div>

    <!-- Title Bar -->
    <div 
      v-if="!isImageLoading" 
      class="h-12 flex gap-4 items-center px-3 bg-primary bg-opacity-80 cursor-pointer"
      @click="navigateToMovie"
    >
      <h3 class="text-sm font-medium line-clamp-1">
        {{ title.length < 25 ? title : title.substring(0, 21) + "..." }}
      </h3>
      <small class="sm-rate bg-stone-800 bg-opacity-90 px-1 rounded">
        {{ Math.round(movie.vote_average * 10) / 10 }}
      </small>
    </div>
  </div>
</template>

<style scoped>
/* Medium screens (768px and up) */
@media (min-width: 768px) {
  .movies-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .movie-item.inner{
    width: 200px !important;
  }
}

.movie-item-inner {
  position: relative;
  overflow: hidden;
}

.mobile-menu-toggle {
  z-index: 20;
  transition: opacity 0.3s ease;
  
}

.details-overlay {
  position: absolute;
  inset: 0;
  bottom: 48px;
  background: rgba(0, 0, 0, 0.7);
  opacity: 0;
  transition: opacity 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  padding: 1rem;
  transform: translateY(100%);
  z-index: 10;
}

.details-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-pill {
  @apply bg-stone-800 bg-opacity-90 px-2 py-2 rounded text-sm flex items-center gap-2 w-fit h-fit;
}

/* Desktop Hover */
@media (min-width: 768px) {
  .movie-item-inner:hover .details-overlay {
    opacity: 1;
    transform: translateY(0);
    cursor: pointer;
  }
  
  .details-content {
    cursor: pointer;
  }

  .mobile-menu-toggle {
    display: none;
  }

  .sm-rate {
    display: none;
  }
}

/* Mobile Touch */
@media (max-width: 767px) {
  .details-overlay.is-open {
    opacity: 1;
    transform: translateY(0);
  }

  .mobile-menu-toggle {
    opacity: 0.8;
  }

  .mobile-menu-toggle:hover {
    opacity: 1;
  }
}

.poster-container {
  cursor: pointer;
}

/* Make sure the details overlay is above everything else when open */
.details-overlay.is-open {
  z-index: 30;
}

.overview {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>