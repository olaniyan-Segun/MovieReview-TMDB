<template>
    <div class="flex items-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
        <path fill="#ffc800" d="M12 .587l3.668 7.568 8.332 1.151-6.001 5.897 1.432 8.273-7.431-3.897-7.431 3.897 1.432-8.273-6.001-5.897 8.332-1.151z" />
      </svg>
      <span>{{ rating }}</span>
    </div>
  </template>
  
  <script setup>
  defineProps({
    rating: {
      type: Number,
      required: true,
    },
  });
  </script>
  