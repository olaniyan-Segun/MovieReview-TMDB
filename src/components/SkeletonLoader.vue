<template>
    <div>
      <div v-for="n in count" :key="n" class="mb-4">
        <Skeleton :width="width" :height="height" />
        <Skeleton width="280px" height="2.5rem" />
      </div>
    </div>
  </template>
  
  <script setup>
  import Skeleton from "primevue/skeleton";
  
  defineProps({
    count: Number,
    width: String,
    height: String,
  });
  </script>
  