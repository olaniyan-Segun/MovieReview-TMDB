    <script setup>
    import { ref } from 'vue';
    import { Paginator } from 'primevue';
    
    const first = ref(0);
    </script>

<template>
    <div class="card">
        <Paginator v-model:first="first" :rows="1" :totalRecords="12" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink" />

        <div class="p-4 text-center">
            <img :src="`https://primefaces.org/cdn/primevue/images/nature/nature${first + 1}.jpg`" :alt="first" class="rounded w-full sm:w-[30rem]" />
            <img :src="`https://primefaces.org/cdn/primevue/images/nature/nature${first + 2}.jpg`" :alt="first" class="rounded w-full sm:w-[30rem]" />
        </div>
    </div>

    <div class="card">
        <Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]"></Paginator>
    </div>
</template>

