<script setup>
import { RouterLink, RouterView, } from 'vue-router'
import navbar from './components/navbar/navbar.vue';
// import partialBackground from './components/partialBackground.vue';
import { Button } from 'primevue';
import foooter from './components/footer.vue';

</script>

<template>
    <div class="container min-h-screen">
        <navbar />
        <RouterView :key="$route.fullPath" />
        <foooter class="absolute !left-0 "/>
    </div>
</template>
