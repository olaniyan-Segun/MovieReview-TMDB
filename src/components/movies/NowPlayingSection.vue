<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { RouterLink } from "vue-router";
import MoonLoader from 'vue-spinner/src/MoonLoader.vue';
import MovieDetails from "./MovieDetails.vue";
import { formatDate } from "@/utils/dateFormatter";

const props = defineProps({
  movies: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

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
  <div class="content px-3 sm:px-4 md:px-4 mt-5 grid gap-4 md:gap-7 w-full">
    <div class="title flex justify-between uppercase p-2 font-semibold w-full border-b-2 border-primary border-opacity-60">
      <div class="text-sm sm:text-base">Now Playing Movies</div>
      <RouterLink :to="'/movies/playing'">
        <i class="pi pi-arrow-right p-1.5 sm:p-2 bg-primary bg-opacity-40 hover:bg-opacity-80 transition-all"></i>
      </RouterLink>
    </div>

    <!-- Loading spinner -->
    <div v-if="isLoading" class="justify-self-center my-12 sm:my-24">
      <MoonLoader color="#f43f5e"/>
    </div>
    
    <div 
      v-else 
      class="movies-grid gap-2 py-2 sm:py-3 justify-evenly"
    >
      <RouterLink
        v-for="movie in [...movies].reverse().slice(0, 10)"
        :key="movie.id"
        :to="'/movies/'+movie.id+'/'+movie.title"
        class="movie-item transition-transform duration-300 hover:scale-105 w-fit justify-self-center"
      >
        <MovieDetails 
          :movie="movie"
          :size="windowWidth < 850 ? 'small' : 'medium'"
        />
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.title {
  letter-spacing: 1px;
  @apply text-stone-100;
}

@media (min-width: 640px) {
  .title {
    letter-spacing: 2px;
  }
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  justify-content: space-between;
}

/* Small screens (640px and up) */
/* @media (min-width: 640px) {
  .movies-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
} */

/* Medium screens (768px and up) */
@media (min-width: 768px) {
  .movies-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .movie-item.inner{
    width: 200px !important;
  }
}
/* Large screens (1024px and up) */
/* @media (min-width: 1024px) {
  .movies-grid {
    grid-template-columns: repeat(4, 1fr);
  }
} */



@media (min-width: 1100px){
  .movies-grid{
    grid-template-columns: repeat(4, 1fr)
  }
} 

@media (min-width: 1340px) {
  .movies-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}
/* @media (min-width: 1533px){
  .movies-grid{
    grid-template-columns: repeat(5, 1fr)
  }
} */


.movie-item {
  @apply flex flex-col items-center;
}

/* Ensure consistent spacing between movie items */
.movie-item:not(:last-child) {
  @apply mb-4 sm:mb-6;
}

/* Adjust grid gap for different screen sizes */
@media (max-width: 640px) {
  .content {
    @apply gap-3;
  }
}

@media (min-width: 1024px) {
  .content {
    @apply gap-6;
  }
}
</style>