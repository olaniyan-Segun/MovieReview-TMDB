<script setup>
import { onMounted, reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MoonLoader from 'vue-spinner/src/MoonLoader.vue'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'
import PartialBackground from '@/components/movies/common/partialBackground.vue'
import { 
  fetchPersonDetails, 
  fetchPersonMovieCredits, 
  fetchPersonSocialMedia 
} from '@/services/tmdbServices'

const route = useRoute()
const router = useRouter()

const state = reactive({
  person: {},
  movieCredits: {},
  social: {},
  featuredMovieBackdrop: '',
  isLoading: true
})

const personId = route.params.id

// Computed properties
const topMovies = computed(() => {
  if (!state.movieCredits.cast) return []
  return state.movieCredits.cast
    .sort((a, b) => b.vote_average - a.vote_average)
    .slice(0, 10)
})

const sortedCredits = computed(() => {
  if (!state.movieCredits.cast) return []
  return [...state.movieCredits.cast]
    .sort((a, b) => {
      const dateA = new Date(a.release_date || '0')
      const dateB = new Date(b.release_date || '0')
      return dateB - dateA
    })
})

// Helper functions
const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  return `${monthNames[date.getMonth()]}, ${date.getFullYear()}`
}

const formatYear = (dateString) => {
  if (!dateString) return 'TBA'
  return new Date(dateString).getFullYear()
}

const formatGender = (gender) => {
  const genderMap = {
    1: 'Female',
    2: 'Male',
    3: 'Non-binary'
  }
  return genderMap[gender] || 'Not specified'
}

const navigateToMovie = (movieId) => {
  router.push({ 
    name: 'movie', 
    params: { 
      id: movieId,
      title: 'movie'  // You might want to pass the actual movie title here
    } 
  })
}

onMounted(async () => {
  try {
    state.isLoading = true

    // Fetch person details
    const [personDetails, movieCredits, socialMedia] = await Promise.all([
      fetchPersonDetails(personId),
      fetchPersonMovieCredits(personId),
      fetchPersonSocialMedia(personId)
    ])

    state.person = personDetails
    state.movieCredits = movieCredits
    state.social = socialMedia

    // Set featured movie backdrop from their most popular movie
    if (movieCredits.cast && movieCredits.cast.length > 0) {
      const featuredMovie = movieCredits.cast.sort((a, b) => b.popularity - a.popularity)[0]
      state.featuredMovieBackdrop = `https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`
    }

  } catch (error) {
    console.error('Error fetching cast details:', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="min-h-screen mx-[5%]">
    <!-- Background Component -->
    <PartialBackground 
      class="partial-bg bg-center" 
      :style="{
        backgroundImage: `url('${state.featuredMovieBackdrop}')`
      }"
      :height="'h-[74.5%]'"
    />

    <div class="grid min-h-screen content-start pt-24 md:pt-32">
      <!-- Loading Spinner -->
      <div v-if="state.isLoading" class="justify-self-center my-24">
        <MoonLoader color="#f43f5e" />
      </div>

      <div 
        v-else 
        class="flex flex-col lg:flex-row gap-8 justify-center lg:justify-between relative z-10"
      >
        <!-- Cast Profile Section -->
        <div class="profile sticky top-0 self-start">
          <img 
            :src="state.person.profile_path ? `https://image.tmdb.org/t/p/w500/${state.person.profile_path}` : '/images/no_profile_img.png'"
            :alt="state.person.name"
            class="w-80 border-primary border-2 relative"
          />
          <div class="profile-stats grid border-2 border-stone-500 p-3 gap-1">
            <div class="stat-item">
              <span class="font-semibold">Known For:</span>
              <span>{{ state.person.known_for_department }}</span>
            </div>
            <div class="stat-item">
              <span class="font-semibold">Known Credits:</span>
              <span>{{ state.movieCredits.cast?.length || 0 }}</span>
            </div>
            <div class="stat-item">
              <span class="font-semibold">Gender:</span>
              <span>{{ formatGender(state.person.gender) }}</span>
            </div>
          </div>
        </div>

        <div class="details lg:w-[60%] px-4 lg:px-0 pb-8">
          <!-- Cast Header -->
          <div class="flex items-end gap-4 min-h-[88px]">
            <div :class="['text-6xl font-bold', state.person.name.length > 27 ? 'text-4xl' : '']">
              {{ state.person.name }}
              <div class="text-xl text-stone-400">
                {{ state.person.place_of_birth }}
              </div>
            </div>
            <span class="text-2xl font-semibold text-stone-300" v-if="state.person.birthday">
              {{ formatDate(state.person.birthday) }}
            </span>
          </div>

          <!-- Social Media Links -->
          <div class="user-actions my-5 mx-3 flex gap-8" v-if="state.social">
            <div class="share flex gap-2 items-center">
              <div class="socials bg-red-700 flex gap-1 px-2 py-1 rounded">
                <a v-if="state.social.instagram_id" :href="`https://instagram.com/${state.social.instagram_id}`" target="_blank" class="pi pi-instagram hover:text-purple-600 p-1 rounded transition-all" style="font-size: 1.5rem"></a>
                <a v-if="state.social.facebook_id" :href="`https://facebook.com/${state.social.facebook_id}`" target="_blank" class="pi pi-facebook hover:text-blue-600 p-1 rounded transition-all" style="font-size: 1.5rem"></a>
                <a v-if="state.social.twitter_id" :href="`https://twitter.com/${state.social.twitter_id}`" target="_blank" class="pi pi-twitter hover:text-black p-1 rounded transition-all" style="font-size: 1.5rem"></a>
              </div>
            </div>
          </div>

          <!-- Tabs Section -->
          <div class="inner-pages mt-8">
            <TabView>
              <TabPanel header="Biography">
                <div class="biography-tab">
                  <p class="m-0">{{ state.person.biography || 'No biography available.' }}</p>
                  <div class="personal-info mt-4">
                    <h3 class="text-xl font-semibold mb-2">Personal Info</h3>
                    <div class="grid grid-cols-2 gap-4">
                      <div v-if="state.person.birthday">
                        <span class="font-semibold">Birthday:</span>
                        <span>{{ formatDate(state.person.birthday) }}</span>
                      </div>
                      <div v-if="state.person.deathday">
                        <span class="font-semibold">Died:</span>
                        <span>{{ formatDate(state.person.deathday) }}</span>
                      </div>
                      <div v-if="state.person.place_of_birth">
                        <span class="font-semibold">Place of Birth:</span>
                        <span>{{ state.person.place_of_birth }}</span>
                      </div>
                      <div>
                        <span class="font-semibold">Also Known As:</span>
                        <span>{{ state.person.also_known_as?.join(', ') || 'N/A' }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabPanel>
              
              <TabPanel header="Known For">
                <div class="known-for-tab">
                  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    <div 
                      v-for="movie in topMovies" 
                      :key="movie.id"
                      class="movie-card cursor-pointer transition-transform duration-300 hover:scale-105"
                      @click="navigateToMovie(movie.id)"
                    >
                      <img 
                        v-if="movie.poster_path"
                        :src="`https://image.tmdb.org/t/p/w500/${movie.poster_path}`"
                        :alt="movie.title"
                        class="w-full h-[350px] object-cover rounded-lg shadow-md"
                      />
                      <div 
                        v-else
                        class="w-full h-[350px] bg-stone-800 flex items-center justify-center rounded-lg"
                      >
                        <i class="pi pi-image text-4xl text-stone-600"></i>
                      </div>
                      <div class="mt-2 text-center">
                        <h3 class="font-semibold text-lg truncate">{{ movie.title }}</h3>
                        <div class="flex justify-center items-center text-yellow-500">
                          <i class="pi pi-star-fill mr-1"></i>
                          <span>{{ (movie.vote_average * 10).toFixed(1) }}%</span>
                        </div>
                        <div class="text-sm text-gray-400">as {{ movie.character }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabPanel>
              
              <TabPanel header="Credits">
                <div class="credits-tab">
                  <div class="mb-4">
                    <h3 class="text-xl font-semibold mb-2">Acting</h3>
                    <table class="w-full">
                      <thead>
                        <tr class="text-left border-b border-stone-600">
                          <th class="py-2">Year</th>
                          <th>Title</th>
                          <th>Character</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr 
                          v-for="credit in sortedCredits" 
                          :key="credit.id"
                          class="border-b border-stone-700 hover:bg-stone-800 transition-colors"
                        >
                          <td class="py-2">{{ formatYear(credit.release_date) }}</td>
                          <td class="cursor-pointer hover:text-primary" @click="navigateToMovie(credit.id)">
                            {{ credit.title }}
                          </td>
                          <td>{{ credit.character }}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabPanel>
            </TabView>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-stats {
  align-items: center;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgb(87, 83, 78);
}

.stat-item:last-child {
  border-bottom: none;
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

@media (max-width: 1024px) {
  .profile {
    position: relative;
    top: 0;
    align-self: center;
  }
}
</style> 