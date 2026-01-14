<template>
  <div class="cast-grid">
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      <RouterLink 
        v-for="member in cast" 
        :key="member.id"
        :to="{
          name: 'person',
          params: {
            id: member.id,
            name: member.name.toLowerCase().replace(/ /g, '-')
          }
        }"
        class="cast-member bg-stone-800 rounded-lg overflow-hidden"
      >
        <div class="relative aspect-[2/3]">
          <img 
            v-if="member.profile_path" 
            :src="`https://image.tmdb.org/t/p/w300${member.profile_path}`" 
            :alt="member.name"
            class="w-full h-full object-cover"
            loading="lazy"
          >
          <div 
            v-else 
            class="w-full h-full bg-stone-700 flex items-center justify-center"
          >
            <i class="pi pi-user text-4xl text-stone-500"></i>
          </div>
        </div>
        
        <div class="p-3">
          <h3 class="font-semibold text-stone-200 line-clamp-1">
            {{ member.name }}
          </h3>
          <p class="text-sm text-stone-400 line-clamp-2">
            {{ member.character }}
          </p>
        </div>
      </RouterLink>
    </div>

    <div 
      v-if="!cast.length" 
      class="text-center text-stone-400 py-8"
    >
      No cast information available.
    </div>
  </div>
</template>

<script setup>
defineProps({
  cast: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.cast-member {
  transition: transform 0.2s;
}

.cast-member:hover {
  transform: translateY(-4px);
}
</style> 