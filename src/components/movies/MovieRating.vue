<script setup>
defineProps({
  rating: {
    type: Number,
    required: true
  }
});
</script>

<template>
  <div class="w-fit">
    {{ Math.round(rating * 10) / 10 }} / <span class="text-sm font-medium text-gray-300">10</span>
  </div>
</template>