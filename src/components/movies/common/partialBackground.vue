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
            default: "h-600px",
        },
        bgPos:{
            type: String,
            default: "bg-center",
        },
        bgSiz:{
            type: String,
            default: "bg-cover",
        },
        bgRep:{
            type: String,
            default: "bg-no-repeat",
        },
    })
</script>
<template>
    <div :class="`partial-bg ${bg} ${height} ${bgPos} ${bgSiz} ${bgRep} absolute w-full -z-10 top-0 left-0`">
        
    </div>
</template>

<style scoped>
.partial-bg{
    /* background-size: cover;
    background-position: center;
    background-repeat: no-repeat; */
        background-attachment: scroll;

    opacity: .7;
}

@media (max-width: 768px) {
    .partial-bg {
        background-attachment: scroll;
    }
}
</style>