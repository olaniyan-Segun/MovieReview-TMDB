<script setup>
import { Button, AutoComplete, Card } from "primevue";
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import partialBackground from "../components/movies/common/partialBackground.vue";
import Skeleton from "primevue/skeleton";
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import {
  fetchPopularMovies,
  fetchTopratedMovies,
  fetchNowPlayingMovie,
  fetchmovieGenreList,
  fetchWatchProviders,
  fetchMovieDetails,
} from "@/services/tmdbServices";

import zoomDirective from '../utils/v-zoom.js';

defineExpose({
  directives: {
    zoom: zoomDirective,
  },
});


const isLoadingPopularmovies = ref(true);
const isLoadingNowPlayingMovies = ref(true);
const popularMovies = ref([]);
const nowPlaying = ref([]); // Main array for now playing movies
const genres = ref([]); // Array for genre list
const responsiveOptions = [
  { breakpoint: "1280px", numVisible: 4, numScroll: 1 },
  { breakpoint: "1024px", numVisible: 3, numScroll: 1 },
  { breakpoint: "768px", numVisible: 2, numScroll: 1 },
  { breakpoint: "560px", numVisible: 1, numScroll: 1 },
];

// Fetch Now Playing movies data on mount
onMounted(async () => {
  try {
    // Fetch genres and movies concurrently
    const [genreList, nowPlayingMovies] = await Promise.all([
      fetchmovieGenreList(),
      fetchNowPlayingMovie(),
    ]);

    genres.value = genreList;

    // Append genres and watch providers to each movie
    nowPlaying.value = await Promise.all(
      nowPlayingMovies.map(async (movie) => {
        const movieGenres = movie.genre_ids.map(
          (id) => genres.value.find((genre) => genre.id === id)?.name || "Unknown"
        );

        const providers = await fetchWatchProviders(movie.id);
        console.log(providers);
        
        const details = await fetchMovieDetails(movie.id)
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
    return {
        ...movie,
        genres: [],
        providers: [],
        details: null,
      };
  } finally {
    isLoadingNowPlayingMovies.value = false;
  }
});

// fetchPopularMovies
onMounted(async () => {
  try {
    popularMovies.value = await fetchPopularMovies();
  } catch (error) {
    console.error("Error fetching Popular Movies", error);
  } finally {
    isLoadingPopularmovies.value = false;
  }
});

function formatDate(inputDate) {
  // Create a new Date object from the input string
  const date = new Date(inputDate);

  // Array of month abbreviations
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Extract the month and year
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();

  // Return the formatted string
  return `${month}, ${year}`;
}


// Handle image states
const imageIsLoaded = ref(false);

function handleImageLoad() {
  imageIsLoaded.value = true;
}

function handleImageError() {
  console.error("Failed to load image");
  imageIsLoaded.value = true;
}
</script>

<template>
  <main>
    <partialBackground :bg="`bg-[url('/images/movieposter.png')]`" :height="'h-[50%]'" />

    <!-- Loading Skeleton -->
    <div v-if="isLoadingPopularmovies" class="flex gap-8">
      <div v-for="n in 5" :key="n" class="mb-4">
        <Skeleton width="280px" height="380px" class="mb-2" />
        <Skeleton width="280px" height="2.5rem" />
      </div>
    </div>

    <div v-else>
      <Carousel
        :value="popularMovies"
        :numVisible="5"
        :numScroll="2"
        :responsiveOptions="responsiveOptions"
        circular
        :autoplayInterval="10000"
        :indicatorsContentClass="null"
        :showNavigators="false"
        :showIndicators="false"
      >
        <template #item="slotProps">
          <div class="m-2 p-4">
            <RouterLink :to="'/movies/'+slotProps.data.id" class="mb-4">
              <div class="relative mx-auto">
                <!-- Skeleton Placeholder -->
                <Skeleton
                  v-if="!imageIsLoaded"
                  width="280px"
                  height="380px"
                  class="mb-2"
                />
                <!-- Movie Poster -->
                 <div class=" zoom-container">
                   <img
                     v-show="imageIsLoaded"
                     :src="
                       'https://image.tmdb.org/t/p/w500/' +
                       slotProps.data.poster_path
                     "
                     :alt="'Zoomable'"
                     @load="handleImageLoad"
                     @error="handleImageError"
                     class="interactive-zoom-img w-full border-primary border-4"
                   />
                 </div>
              </div>
              <div class="mb-4 font-semibold bg-primary h-10 flex items-center px-4 bg-opacity-[.8] uppercase justify-between">
                <div class="">
                  {{
                    slotProps.data.title.length < 15
                      ? slotProps.data.title
                      : slotProps.data.title.substring(0, 15) + "..."
                  }}
                </div>
                <div class="w-fit">
                  {{ Math.round(slotProps.data.vote_average * 10) / 10 }} / 10
                </div>
              </div>
            </RouterLink>
          </div>
        </template>
      </Carousel>
    </div>
    <!-- Movie Display -->
    <div>
      <div class="content px-6 mt-5 grid gap-7 w-full">
        <div class="title flex justify-between uppercase p-2 font-semibold w-full border-b-2 border-primary border-opacity-60">
          <div class="">
            Now Playing Movies
          </div>
          <RouterLink :to="'/movies/playing'">
            <i class="pi pi-arrow-right p-2 bg-primary bg-opacity-40 hover:bg-opacity-80 transition-all"></i>
          </RouterLink>
        </div>

        <!-- Loading spinner -->
        <div v-if="isLoadingNowPlayingMovies" class=" justify-self-center my-24" >
          <MoonLoader color="#f43f5e"/>
        </div>
        
        <div
          v-else
          class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 py-3 justify-items-center gap-5"
        >
          <RouterLink
            v-for="movie in [...nowPlaying].reverse().slice(0, 10)"
            :key="movie.id"
            :to="'/movies/'+movie.id"
            class="movie-item mb-10"
          >
            <div class="w-fit movie-item-inner relative">
              <!-- Movie Poster -->
              <img
                :src="'https://image.tmdb.org/t/p/w500/' + movie.poster_path"
                :alt="movie.title"
                class="w-60 border-primary border-2 relative"
                @load="handleImageLoad"
                @error="handleImageError"
              />
              <div
                class="short-details grid h-[99.5%] w-full bg-slate-700 absolute bg-opacity-50 px-2 py-1"
              >
              <div class="short-item top-item h-fit flex justify-between items-center">
                <!-- Star Rating -->
                <div class="star-rating w-fit flex items-end h-fit gap-2 p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35"
                                    viewBox="0 0 22.924 21.899">
                                    <path id="Path_8958" data-name="Path 8958"
                                        d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z"
                                        transform="translate(-224.538 -857)" fill="#ffc800" stroke="#fcda60"
                                        stroke-linejoin="round" stroke-width="2" />
                                </svg>
                  <div class="flex items-end">
                    <div class="text-xl font-semibold">
                      {{ Math.round(movie.vote_average * 10) / 10 }}
                    </div>
                    <span class="text-gray-300">/10</span>
                  </div>
                </div>
                <div class="h-fit grid gap-2">
                  <span class="p-1 bg-stone-700 bg-opacity-80 rounded">
                    {{ formatDate(movie.release_date) }}
                  </span>
                  <div class="p-1 bg-stone-700 bg-opacity-80 rounded">
                    {{ movie.details.runtime ?
                                                `${Math.floor(movie.details.runtime / 60)}h ${movie.details.runtime % 60}m` : 'N/A'
                                            }}
                  </div>
                </div>
              </div>
                <div class="short-item bottom-item genre w-fit h-fit flex flex-wrap gap-2 py-1 self-end">
                  <span
                    v-for="genre in movie.genres"
                    :key="genre"
                    class="bg-blue-800 text-sm rounded px-1"
                  >
                    {{ genre === 'Science Fiction' ? 'Sci-Fi' : genre }}
                  </span>
                </div>
              </div>
            </div>
            <div class="h-10 flex items-center px-3 bg-primary bg-opacity-[.6]">
              {{
                movie.title.length < 20
                  ? movie.title
                  : movie.title.substring(0, 15) + "..."
              }}
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </main>
</template>


<style scoped>

/* .zoom-container{
  overflow: hidden;
} */

.p-carousel-prev-button {
  font-weight: "semi-bold";
}

.title {
  letter-spacing: 2px;
}

.short-details {
  height: 0px;
  bottom: 0;
  opacity: 0;
  transition: 0.2s ease-in-out;
  /* transition: 0.4s cubic-bezier(0.65, 0.05, 0.36, 1); */
}

.movie-item-inner:hover > .short-details {
  height: 40%;
  opacity: 1;
}


.short-item{
  opacity: 0;
  transition: .5s;
  scale: 0;
}

.top-item{
  transition: .6s;
}

/* .movie-item-inner:hover > .short-details > .top-item {
  opacity: 1;
} */

.bottom-item{
  transition: .4s;
}

.movie-item-inner:hover > .short-details > .short-item {
  opacity: 1;
  scale: 1;
}

.star {
  width: 40px; /* Adjust size as needed */
  height: 40px;
}

/* Spinner */
/* .v-moon{
  border: 8.57143px solid rgb(93, 197, 150);
} */

 .asdfa{
  background-color: #ffffff59;
 }
</style>
