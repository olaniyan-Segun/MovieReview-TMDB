<template>
  <div class="ratings flex border-stone-400 border-t-2 border-b-2 mt-5 bg-stone-800 bg-opacity-30">
    <!-- Overall Rating Section -->
    <div class="py-3 px-4 border-stone-400 border-r-2 bg-stone-800 bg-opacity-50">
      <div class="flex gap-2 items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 22.924 21.899">
          <path 
            d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" 
            transform="translate(-224.538 -857)" 
            fill="#ffc800" 
            stroke="#fcda60" 
            stroke-linejoin="round" 
            stroke-width="2" 
          />
        </svg>
        <div class="grid">
          <div class="text-2xl font-semibold">
            {{ formattedRating }}
          </div>
          <span class="text-gray-400">/10</span>
        </div>
      </div>
      <div class="text-blue-400">
        {{ formattedVoteCount }} Reviews
      </div>
    </div>

    <!-- Star Rating Display -->
    <div class="flex py-3 gap-2 px-5 items-center rate-star">
      <template v-for="(star, index) in stars" :key="index">
        <!-- Full star -->
        <svg 
          v-if="star.type === 'full'" 
          xmlns="http://www.w3.org/2000/svg" 
          width="32" 
          height="32" 
          viewBox="0 0 22.924 21.899"
        >
          <path 
            d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" 
            transform="translate(-224.538 -857)" 
            fill="#ffc800" 
            stroke="#ffc800" 
            stroke-linejoin="round" 
            stroke-width="2" 
          />
        </svg>

        <!-- Partial star -->
        <svg 
          v-else-if="star.type === 'partial'" 
          xmlns="http://www.w3.org/2000/svg" 
          width="32" 
          height="32" 
          viewBox="0 0 22.924 21.899"
        >
          <defs>
            <linearGradient :id="'partial-fill-' + index" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stop-color="#ffc800" />
              <stop :offset="star.fillPercentage * 100 + '%'" stop-color="#ffc800" />
              <stop :offset="star.fillPercentage * 100 + '%'" stop-color="#fff0" />
            </linearGradient>
          </defs>
          <path 
            d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" 
            transform="translate(-224.538 -857)" 
            :fill="`url(#partial-fill-${index})`" 
            stroke="#ffc800" 
            stroke-linejoin="round" 
            stroke-width="2" 
          />
        </svg>

        <!-- Empty star -->
        <svg 
          v-else 
          xmlns="http://www.w3.org/2000/svg" 
          width="32" 
          height="32" 
          viewBox="0 0 22.924 21.899"
        >
          <path 
            d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z" 
            transform="translate(-224.538 -857)" 
            fill="none" 
            stroke="#ffc800" 
            stroke-linejoin="round" 
            stroke-width="2" 
          />
        </svg>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: {
    type: Number,
    required: true
  },
  voteCount: {
    type: Number,
    default: 0
  }
})

const formattedRating = computed(() => (Math.round(props.rating * 10) / 10).toFixed(1))

const formattedVoteCount = computed(() => {
  if (props.voteCount >= 1000) {
    return `${(props.voteCount / 1000).toFixed(1)}K`
  }
  return props.voteCount
})

const generateStarRating = (rating) => {
  const stars = []
  const fullStars = Math.floor(rating)
  const partialStar = rating % 1
  const emptyStars = 10 - Math.ceil(rating)

  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push({ type: 'full' })
  }

  // Add the partial star (if any)
  if (partialStar > 0) {
    stars.push({ type: 'partial', fillPercentage: partialStar })
  }

  // Add empty stars
  for (let i = 0; i < emptyStars; i++) {
    stars.push({ type: 'empty' })
  }

  return stars
}

const stars = computed(() => generateStarRating(props.rating))
</script>

<style scoped>
.rate-star {
  overflow-x: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.rate-star::-webkit-scrollbar {
  display: none;
}
</style> 