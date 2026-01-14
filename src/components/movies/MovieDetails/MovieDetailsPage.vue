<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import MoonLoader from 'vue-spinner/src/MoonLoader.vue'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'

import PartialBackground from '@/components/movies/common/partialBackground.vue'
import MoviePoster from './MoviePoster.vue'
import MovieHeader from './MovieHeader.vue'
import MovieRating from './MovieRating.vue'
import OverviewTab from './MovieTabs/OverviewTab.vue'
import CastTab from './MovieTabs/CastTab.vue'
import RelatedMoviesTab from './MovieTabs/RelatedMoviesTab.vue'

import { 
  fetchMovieDetails, 
  fetchMovieCredits, 
  fetchSimilarMovies, 
  getWatchProvidersForUser 
} from '@/services/tmdbServices'

const route = useRoute()
const movieId = route.params.id

const movie = ref({})
const cast = ref([])
const crew = ref([])
const watchProviders = ref({
  flatrate: [],
  rent: [],
  buy: []
})
const similarMovies = ref({ results: [] })
const isLoading = ref(true)

const trailerUrl = computed(() => {
  const videos = movie.value?.videos?.results || []
  const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube')
  return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null
})

const handleFavorite = () => {
  // Implement favorite logic
  console.log('Added to favorites:', movie.value.title)
}

onMounted(async () => {
  try {
    isLoading.value = true

    // Fetch movie details
    movie.value = await fetchMovieDetails(movieId)

    // Fetch cast and crew
    const credits = await fetchMovieCredits(movieId)
    cast.value = credits.cast.slice(0, 15)
    crew.value = credits.crew.filter(member => 
      ['Director', 'Producer'].includes(member.job)
    )

    // Fetch similar movies
    const similarMoviesResponse = await fetchSimilarMovies(movieId)
    similarMovies.value = similarMoviesResponse

    // Fetch watch providers
    watchProviders.value = await getWatchProvidersForUser(movieId)

  } catch (error) {
    console.error('Error fetching movie details:', error)
  } finally {
    isLoading.value = false
  }
})
</script>



<template>
  <div class="min-h-screen mx-[5%] md:mx-[2%] lg:mx-[5%]">
    <!-- Background Component -->
    <partialBackground 
      class="partial-bg bg-center bg-cover" 
      :style="{
        backgroundImage: `url('https://image.tmdb.org/t/p/original${movie.backdrop_path}')`
      }"
      :height="'h-[74.5%]'"
    />

    <div class="grid min-h-screen content-start pt-24 md:pt-32">
      <!-- Loading Spinner -->
      <div v-if="isLoading" class="justify-self-center my-24">
        <MoonLoader color="#f43f5e" />
      </div>

      <div 
        v-else 
        class="flex flex-col lg:flex-row gap-8 justify-center lg:justify-between relative z-10"
      >
        <!-- Movie Poster Component -->
        <div class="flex justify-center lg:block">
          <MoviePoster 
            :poster-url="`https://image.tmdb.org/t/p/w500/${movie.poster_path}`"
            :title="movie.title"
            :homepage-url="movie.homepage"
            :trailer-url="trailerUrl"
            class="mb-8"
          />
        </div>

        <div class="details w-full lg:w-[60%] px-4 lg:px-0 pb-8">
          <!-- Movie Header Component -->
          <MovieHeader 
            :title="movie.title"
            :tagline="movie.tagline"
            :release-date="movie.release_date"
            @add-to-favorites="handleFavorite"
          />

          <!-- Movie Rating Component -->
          <MovieRating 
            :rating="movie.vote_average"
            :vote-count="movie.vote_count"
          />

          <!-- Tabs Component -->
          <div class="inner-pages mt-8">
            <TabView>
              <TabPanel header="Overview">
                <OverviewTab 
                  :movie="movie"
                  :crew="crew"
                  :cast="cast"
                  :watch-providers="watchProviders"
                />
              </TabPanel>
              
              <TabPanel header="Cast & Crew">
                <CastTab :cast="cast" />
              </TabPanel>
              
              <TabPanel header="Related Movies">
                <RelatedMoviesTab :similar-movies="similarMovies.results" />
              </TabPanel>
            </TabView>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.partial-bg {
  position: fixed;
  background-attachment: fixed;
  opacity: 0.4;
}

.poster-actions {
  align-items: center;
}

/* TabView styles */
:deep(.p-tabview-panels) {
  background-color: rgba(0, 0, 0, 0.6) !important;
  padding: 1.5rem !important;
  border-radius: 0 0 6px 6px !important;
}

:deep(.p-tabview-nav) {
  background-color: rgba(0, 0, 0, 0.6) !important;
  border-radius: 6px 6px 0 0 !important;
}

:deep(.p-tabview-nav li .p-tabview-nav-link) {
  background-color: transparent !important;
  color: #fff !important;
  padding: 1rem !important;
}

:deep(.p-tabview-nav li.p-highlight .p-tabview-nav-link) {
  border-color: #f43f5e !important;
  color: #f43f5e !important;
}

/* Mobile Responsive Styles */
@media (max-width: 1024px) {
  .poster {
    position: relative;
    top: 0;
    align-self: center;
  }

  :deep(.p-tabview-nav li .p-tabview-nav-link) {
    padding: 0.75rem 0.5rem !important;
    font-size: 0.9rem !important;
  }

  :deep(.p-tabview-panels) {
    padding: 1rem !important;
  }
}

@media (max-width: 768px) {
  .details {
    width: 100%;
  }

  :deep(.p-tabview-nav) {
    flex-wrap: wrap;
  }

  :deep(.p-tabview-nav li) {
    margin: 0 !important;
    flex: 1 1 auto;
  }

  :deep(.p-tabview-nav li .p-tabview-nav-link) {
    padding: 0.5rem !important;
    font-size: 0.875rem !important;
    text-align: center;
  }
}

@media (max-width: 640px) {
  .partial-bg {
    height: 100%;
    opacity: 0.3;
  }
  
  :deep(.p-tabview-panels) {
    padding: 0.75rem !important;
  }
}
</style> 