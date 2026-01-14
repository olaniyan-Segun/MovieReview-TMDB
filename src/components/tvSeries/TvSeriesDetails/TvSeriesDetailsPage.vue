<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import MoonLoader from 'vue-spinner/src/MoonLoader.vue'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'

import PartialBackground from '@/components/movies/common/partialBackground.vue'
import TvSeriesPoster from './TvSeriesPoster.vue'
import TvSeriesHeader from './TvSeriesHeader.vue'
import TvSeriesRating from './TvSeriesRating.vue'
import OverviewTab from './TvSeriesTabs/OverviewTab.vue'
import CastTab from './TvSeriesTabs/CastTab.vue'
import RelatedSeriesTab from './TvSeriesTabs/RelatedSeriesTab.vue'

import { 
  fetchTvSeriesDetails, 
  fetchTvCredits, 
  fetchSimilarTvSeries,
  getWatchProvidersForUser 
} from '@/services/tmdbServices'

const route = useRoute()
const seriesId = route.params.id

const series = ref({})
const cast = ref([])
const crew = ref([])
const watchProviders = ref({
  flatrate: [],
  rent: [],
  buy: []
})
const similarSeries = ref({ results: [] })
const isLoading = ref(true)

const trailerUrl = computed(() => {
  const videos = series.value?.videos?.results || []
  const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube')
  return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null
})

const handleFavorite = () => {
  console.log('Added to favorites:', series.value.name)
}

onMounted(async () => {
  try {
    isLoading.value = true

    // Fetch series details
    series.value = await fetchTvSeriesDetails(seriesId)

    // console.log(series.value);
    
    // Fetch cast and crew
    const credits = await fetchTvCredits(seriesId)
    cast.value = credits.cast.slice(0, 15)
    crew.value = credits.crew.filter(member => 
      ['Creator', 'Executive Producer'].includes(member.job)
    )

    // Fetch similar series
    const similarSeriesResponse = await fetchSimilarTvSeries(seriesId)
    similarSeries.value = similarSeriesResponse

    // Fetch watch providers
    watchProviders.value = await getWatchProvidersForUser(seriesId)

  } catch (error) {
    console.error('Error fetching series details:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen mx-[5%] md:mx-[2%] lg:mx-[5%]">
    <partialBackground 
      class="partial-bg bg-center bg-cover" 
      :style="{
        backgroundImage: `url('https://image.tmdb.org/t/p/original${series.backdrop_path}')`
      }"
      :height="'h-[74.5%]'"
    />

    <div class="grid min-h-screen content-start pt-24 md:pt-32">
      <div v-if="isLoading" class="justify-self-center my-24">
        <MoonLoader color="#f43f5e" />
      </div>

      <div 
        v-else 
        class="flex flex-col lg:flex-row gap-8 justify-center lg:justify-between relative z-10"
      >
        <div class="flex justify-center lg:block">
          <TvSeriesPoster 
            :poster-url="`https://image.tmdb.org/t/p/w500/${series.poster_path}`"
            :title="series.name"
            :homepage-url="series.homepage"
            :trailer-url="trailerUrl"
            class="mb-8"
          />
        </div>

        <div class="details w-full lg:w-[60%] px-4 lg:px-0 pb-8">
          <TvSeriesHeader 
            :title="series.name"
            :tagline="series.tagline"
            :first-air-date="series.first_air_date"
            @add-to-favorites="handleFavorite"
          />

          <TvSeriesRating 
            :rating="series.vote_average"
            :vote-count="series.vote_count"
          />

          <div class="inner-pages mt-8">
            <TabView>
              <TabPanel header="Overview">
                <OverviewTab 
                  :series="series"
                  :crew="crew"
                  :cast="cast"
                  :watch-providers="watchProviders"
                />
              </TabPanel>
              
              <TabPanel header="Cast & Crew">
                <CastTab :cast="cast" />
              </TabPanel>
              
              <TabPanel header="Related Series">
                <RelatedSeriesTab :similar-series="similarSeries.results" />
              </TabPanel>
            </TabView>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Same styles as MovieDetailsPage.vue */
.partial-bg {
  position: fixed;
  background-attachment: fixed;
  opacity: 0.4;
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