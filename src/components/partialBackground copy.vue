<script setup>
    import { defineProps } from 'vue';

    defineProps({
        bg:{
            type: String,
            default: "bg-[url('images/movieposter.png')]",
            // default: "url('images/movieposter.png')",
        },
        height:{
            type: String,
            default: "h-[70%]",
            // default: "url('images/movieposter.png')",
        },
    })
</script>
<template>
    <div :class="`partial-bg ${bg} ${height} absolute w-full -z-10 top-0 left-0`">
        
    </div>
</template>

<style scoped>
.partial-bg{
    background-size: contain;
    opacity: .7;
}

</style>