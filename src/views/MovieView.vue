<script setup>
import { onMounted, reactive, ref } from "vue";
import MoonLoader from "vue-spinner/src/MoonLoader.vue";
import { fetchMovieDetails, fetchMovieCredits, fetchSimilarMovies, fetchWatchProviders, getWatchProvidersForUser } from "@/services/tmdbServices";
import { useRoute } from "vue-router";
import { getLanguageName } from "@/utils/languageUtils";


import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';


import partialBackground from "@/components/movies/common/partialBackground.vue";
import { generateMultipleStarRating } from "@/services/rating-star";

const route = useRoute();

const state = reactive({
    movie: [],
    credits: [],
    cast: [],
    crew: [],
    watchProviders: [],
    similarMovies: [],
    isLoading: true,
});

const movieId = route.params.id;
const rating = ref();

onMounted(async () => {
    try {
        state.isLoading = true;

        // Fetch movie details
        state.movie = await fetchMovieDetails(movieId);

        // Fetch cast and crew
        const credits = await fetchMovieCredits(movieId);
        state.cast = credits.cast.slice(0, 15); // Limit to top 15 cast members
        state.crew = credits.crew.filter((member) => member.job === "Director"); // Filter for directors

        // Fetch similar movies
        state.similarMovies = await fetchSimilarMovies(movieId);

        // Fetch watch providers based on user region
        state.watchProviders = await getWatchProvidersForUser(movieId);

        console.log("Watch Providers:", state.watchProviders);

        // Update the rating value
        if (state.movie && state.movie.vote_average) {
            rating.value = Math.round(state.movie.vote_average * 10) / 10; // Optional rounding
            stars.value = generateStarRating(rating.value); // Recalculate stars
        }
    } catch (error) {
        console.error("Error Fetching movie", error);
    } finally {
        state.isLoading = false;
    }
});


function formatDate(inputDate) {
    // Create a new Date object from the input string
    const date = new Date(inputDate);

    // Array of month abbreviations
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Extract the month and year
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    // Return the formatted string
    return `${month}, ${year}`;
}

// Generate the star rating
const generateStarRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating); // Full stars (e.g., 7)
    const partialStar = rating % 1; // The decimal part for partial star (e.g., 0.8)
    const emptyStars = 10 - Math.ceil(rating); // Empty stars to fill up to 10 (e.g., 3)

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        stars.push({ type: 'full' });
    }

    // Add the partial star (if any)
    if (partialStar > 0) {
        stars.push({ type: 'partial', fillPercentage: partialStar });
    }

    // Add empty stars
    for (let i = 0; i < emptyStars; i++) {
        stars.push({ type: 'empty' });
    }

    return stars;
};

// Store the star data
const stars = ref(generateStarRating(rating.value));
// console.log(state.movie.vote_average );

</script>

<template>
    <div class="min-h-screen mx-[5%]">
        <!-- Dynamically set the background image using inline styles -->
        <partialBackground class="partial-bg bg-center" :style="{
            backgroundImage: `url('https://image.tmdb.org/t/p/original${state.movie.backdrop_path}')`,
        }">
        </partialBackground>
        <div class="grid min-h-screen content-center">
            <!-- Loading spinner -->
            <div v-if="state.isLoading" class="justify-self-center my-24">
                <MoonLoader color="#f43f5e" />
            </div>

            <div v-else
                class="flex flex-wrap h-full sm:justify-center md:justify-center lg:justify-between mt-[8.85rem]">
                <div class="poster">
                    <img :src="'https://image.tmdb.org/t/p/w500/' + state.movie.poster_path" :alt="state.movie.title"
                        class="w-80 border-primary border-2 relative" />
                    <div class="poster-actions grid border-2 border-stone-500 p-3 h-[9rem] gap-1">
                        <Button as="a" label="Visit Homepage" href="" target="_blank" rel="noopener"
                            class="visit-button">
                            <template #icon>
                                <svg width="17" height="17" viewBox="0 0 9.86 11.742">
                                    <path id="Path_29375" data-name="Path 29375"
                                        d="M3241.5,2611.174c0-.573,0-.86.12-1.015a.587.587,0,0,1,.429-.239c.2-.012.442.132.919.442l5.635,3.63c.418.263.633.394.7.573a.6.6,0,0,1,0,.453c-.072.179-.287.311-.7.573l-5.635,3.63c-.478.31-.717.454-.919.442a.587.587,0,0,1-.429-.239c-.12-.155-.12-.442-.12-1.015Z"
                                        transform="translate(-3240.5 -2608.921)" fill="#000" stroke="#000"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                                </svg>
                            </template>
                        </Button>
                        <Button as="a" label="Watch Trailer" href="" target="_blank" rel="noopener"
                            class="watch-button">
                            <template #icon>
                                <svg width="17" height="17" viewBox="0 0 20 20.729">
                                    <g id="Group_3919" data-name="Group 3919" transform="translate(-541 -780.33)">
                                        <path id="Path_29034" data-name="Path 29034"
                                            d="M419,1956.57a4.335,4.335,0,0,1,.074-1.13,1.9,1.9,0,0,1,.318-.65,4.274,4.274,0,0,1,.843-.75l6.783-5.28a2.315,2.315,0,0,1,.721-.46,1.149,1.149,0,0,1,.522,0,2.315,2.315,0,0,1,.721.46l6.783,5.28a4.274,4.274,0,0,1,.843.75,1.9,1.9,0,0,1,.318.65,4.335,4.335,0,0,1,.074,1.13v7.23a4.986,4.986,0,0,1-.218,2.11,2.018,2.018,0,0,1-.874.87,4.928,4.928,0,0,1-2.108.22H422.2a4.928,4.928,0,0,1-2.108-.22,2.018,2.018,0,0,1-.874-.87,4.986,4.986,0,0,1-.218-2.11Z"
                                            transform="translate(123 -1166.94)" stroke="#000" stroke-linecap="round"
                                            stroke-linejoin="round" stroke-width="2" />
                                        <path id="Path_30278" data-name="Path 30278" d="M544.695,797.456h9.839"
                                            transform="translate(1.386 -1)" fill="none" stroke="#fff"
                                            stroke-linecap="round" stroke-width="2" />
                                    </g>
                                </svg>
                            </template>
                        </Button>
                    </div>
                </div>
                <div class="details lg:w-[60%]">
                    <div class="">
                        <div class="flex items-end gap-4 min-h-[88px]">
                            <div v-if="state.movie.title.length > 27" class="text-4xl font-bold">
                                {{ state.movie.title }}
                                <div class=" text-xl text-stone-400">{{ state.movie.tagline }}</div>
                            </div>
                            <div v-else class="text-6xl font-bold">
                                {{ state.movie.title }}
                                <div class=" text-xl text-stone-400">{{ state.movie.tagline }}</div>
                            </div>
                            <span class="text-2xl font-semibold text-stone-300 text-wrap w-2"
                                style="line-height: 27px;">
                                {{ formatDate(state.movie.release_date) }}</span>
                        </div>
                        <div class="user-actions my-5 mx-3 flex gap-8">
                            <div class="favourite flex gap-2 items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                                    width="40" height="40" viewBox="0 0 24 24">
                                    <g id="Group_1571" data-name="Group 1571" transform="translate(0 -856)"
                                        clip-path="url(#clip-path)">
                                        <path id="Path_8950" data-name="Path 8950"
                                            d="M19.071,869.142,13.414,874.8a2,2,0,0,1-2.828,0l-5.657-5.657A5,5,0,0,1,12,862.071a5,5,0,0,1,7.071,7.071Z"
                                            fill="#dd003f" stroke="#ff4b4b" stroke-linecap="round"
                                            stroke-linejoin="round" stroke-width="2" />
                                    </g>
                                </svg>
                                <div class=" font-semibold bg-red-600 px-2 py-1 rounded">
                                    Add To Favourite
                                </div>
                            </div>
                            <div class="share flex gap-2 items-center">
                                <div class="to-share gap-2 flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                                        width="40" height="40" viewBox="0 0 24 24">
                                        <g id="Group_1491" data-name="Group 1491" transform="translate(0 -568)"
                                            clip-path="url(#clip-path)">
                                            <path id="Path_8739" data-name="Path 8739"
                                                d="M16.272,574.008l-8.544,4.984m0,2.016,8.544,4.984" fill="none"
                                                stroke="#2b70c9" stroke-linecap="round" stroke-linejoin="round"
                                                stroke-width="2" />
                                            <path id="Path_8740" data-name="Path 8740"
                                                d="M16,573a2,2,0,1,1,.272,1.008A2,2,0,0,1,16,573Z" fill="#1cb0f6" />
                                            <path id="Path_8741" data-name="Path 8741"
                                                d="M16,587a2,2,0,1,1,2,2A1.992,1.992,0,0,1,16,587Z" fill="#1cb0f6" />
                                            <path id="Path_8742" data-name="Path 8742"
                                                d="M4,580a2,2,0,1,1,2,2A2,2,0,0,1,4,580Z" fill="#1cb0f6" />
                                            <path id="Path_8743" data-name="Path 8743"
                                                d="M16,573a2,2,0,1,1,.272,1.008A2,2,0,0,1,16,573Z" fill="none"
                                                stroke="#1cb0f6" stroke-linecap="round" stroke-linejoin="round"
                                                stroke-width="2" />
                                            <path id="Path_8744" data-name="Path 8744"
                                                d="M16,587a2,2,0,1,1,2,2A1.992,1.992,0,0,1,16,587Z" fill="none"
                                                stroke="#1cb0f6" stroke-linecap="round" stroke-linejoin="round"
                                                stroke-width="2" />
                                            <path id="Path_8745" data-name="Path 8745"
                                                d="M4,580a2,2,0,1,1,2,2A2,2,0,0,1,4,580Z" fill="none" stroke="#1cb0f6"
                                                stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                                        </g>
                                    </svg>
                                    <div class=" font-semibold h-fit bg-red-600 px-2 py-1 rounded">
                                        Share
                                    </div>
                                </div>
                                <div class="socials bg-red-700 flex gap-1 px-2 py-1 rounded ml-2">
                                    <RouterLink to="/"
                                        class="pi pi-instagram hover:text-purple-600 p-1 rounded transition-all"
                                        style="font-size: 1.5rem"></RouterLink>
                                    <RouterLink to="/"
                                        class="pi pi-facebook hover:text-blue-600 p-1 rounded transition-all" rounded
                                        style="font-size: 1.5rem"></RouterLink>
                                    <RouterLink to="/"
                                        class="pi pi-whatsapp hover:text-green-700 p-1 rounded transition-all"
                                        style="font-size: 1.5rem"></RouterLink>
                                    <RouterLink to="/" class="pi pi-twitter hover:text-black p-1 rounded transition-all"
                                        style="font-size: 1.5rem"></RouterLink>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="ratings flex border-stone-400 border-t-2 border-b-2 mt-5 bg-stone-800 bg-opacity-30">
                        <div class=" py-3 px-4 border-stone-400 border-r-2 bg-stone-800 bg-opacity-50">
                            <div class="flex gap-2 items-center ">
                                <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35"
                                    viewBox="0 0 22.924 21.899">
                                    <path id="Path_8958" data-name="Path 8958"
                                        d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z"
                                        transform="translate(-224.538 -857)" fill="#ffc800" stroke="#fcda60"
                                        stroke-linejoin="round" stroke-width="2" />
                                </svg>
                                <div class="grid">
                                    <div class="text-2xl font-semibold">
                                        {{ Math.round(state.movie.vote_average * 10) / 10 }}
                                    </div>
                                    <span class="text-gray-400">/10</span>
                                </div>
                            </div>
                            <div class="text-blue-400">
                                {{ state.movie.vote_count }} Reviews
                            </div>
                        </div>
                        <div class="flex py-3 gap-2 px-5 items-center rate-star">
                            <!-- Rating stars -->
                            <template v-for="(star, index) in stars" :key="index">
                                <!-- Full star -->
                                <svg v-if="star.type === 'full'" xmlns="http://www.w3.org/2000/svg" width="32"
                                    height="32" viewBox="0 0 22.924 21.899">
                                    <path id="Path_8958" data-name="Path 8958"
                                        d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z"
                                        transform="translate(-224.538 -857)" fill="#ffc800" stroke="#ffc800"
                                        stroke-linejoin="round" stroke-width="2" />
                                </svg>

                                <!-- Partial star -->
                                <svg v-else-if="star.type === 'partial'" xmlns="http://www.w3.org/2000/svg" width="32"
                                    height="32" viewBox="0 0 22.924 21.899">
                                    <defs>
                                        <linearGradient id="partial-fill" x1="0" x2="1" y1="0" y2="0">
                                            <stop offset="0%" stop-color="#ffc800" />
                                            <stop :offset="star.fillPercentage * 100 + '%'" stop-color="#ffc800" />
                                            <stop :offset="star.fillPercentage * 100 + '%'" stop-color="#fff0" />
                                        </linearGradient>
                                    </defs>
                                    <path id="Path_8958" data-name="Path 8958"
                                        d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z"
                                        transform="translate(-224.538 -857)" fill="url(#partial-fill)" stroke="#ffc800"
                                        stroke-linejoin="round" stroke-width="2" />
                                </svg>

                                <!-- Empty star -->
                                <svg v-else xmlns="http://www.w3.org/2000/svg" width="32" height="32"
                                    viewBox="0 0 22.924 21.899">
                                    <path id="Path_8958" data-name="Path 8958"
                                        d="M236,858l3.1,6.728,7.358.873-5.44,5.031,1.444,7.267L236,874.28l-6.466,3.619,1.444-7.267-5.44-5.031,7.359-.873Z"
                                        transform="translate(-224.538 -857)" fill="none" stroke="#ffc800"
                                        stroke-linejoin="round" stroke-width="2" />
                                </svg>
                            </template>
                        </div>
                    </div>

                    <div class="inner-pages mt-[1.69rem]">

                        <Tabs value="0">
                            <TabList>
                                <Tab value="0">Overview</Tab>
                                <Tab value="1">Cast & Crew</Tab>
                                <Tab value="2">Related Movies</Tab>
                            </TabList>
                            <TabPanels>
                                <TabPanel value="0">
                                    <p class="m-0">
                                        {{ state.movie.overview || 'No overview available.' }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Language : </span>{{
                                        getLanguageName(state.movie.original_language)
                                        }}
                                    </p>
                                    <p class="detail-item"
                                        v-if="state.movie.production_countries && state.movie.production_countries.length">
                                        <span class="font-semibold">Countries : </span>{{
                                            state.movie.production_countries.map(country =>
                                                country.name).join(', ') }}
                                    </p>
                                    <p class="detail-item" >
                                        <span class="font-semibold">Directors : </span>{{ state.crew.filter(person =>
                                            person.job ===
                                            'Director').map(director => director.name).join(', ') || 'N/A' }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Producers : </span>{{ state.crew.filter(person =>
                                            person.job ===
                                            'Producer').map(producer => producer.name).join(', ') || 'N/A' }}
                                    </p>
                                    <p class="detail-item" v-if="state.cast && state.cast.length">
                                        <span class="font-semibold">Stars : </span>{{ state.cast.slice(0, 5).map(actor =>
                                        actor.name).join(', ') || 'N/A' }}
                                    </p>
                                    <p class="detail-item" v-if="state.movie.genres && state.movie.genres.length">
                                        <span class="font-semibold">Genres : </span>{{ state.movie.genres.map(genre =>
                                            genre.name).join(', ') }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Release Date : </span>{{ state.movie.release_date ||
                                            'N/A' }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Run Time : </span>{{ state.movie.runtime ?
                                            `${Math.floor(state.movie.runtime / 60)}h ${state.movie.runtime % 60}m` : 'N/A'
                                        }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Budget : </span>{{ state.movie.budget ?
                                            `$${state.movie.budget.toLocaleString()}` : 'N/A' }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Revenue : </span>{{ state.movie.revenue ?
                                            `$${state.movie.revenue.toLocaleString()}` : 'N/A' }}
                                    </p>
                                    <p class="detail-item"
                                        v-if="state.movie.production_companies && state.movie.production_companies.length">
                                        <span class="font-semibold">Production Companies : </span>{{
                                            state.movie.production_companies.map(company => company.name).join(', ') }}
                                    </p>
                                    <p class="detail-item">
                                        <span class="font-semibold">Watch On : </span>
                                        <div class="" v-if="state.watchProviders.buy">

                                            {{
                                                state.watchProviders.buy.map(provider =>
                                                provider.provider_name).join(', ') }}
                                                </div>
                                                <div class="" v-else-if="state.watchProviders.flatrate">

                                                    {{ state.watchProviders.flatrate.map(provider =>
                                        provider.provider_name).join(', ') }}
                                        </div>
                                        <div class="text-stone-600" v-else-if="state.watchProviders === 'null'">
                                            No Watch providers for your region
</div>
                                    </p>
                                    <p class="text-sm text-gray-500 mt-4">
            Data provided by 
            <a href="https://www.justwatch.com" target="_blank" rel="noopener noreferrer" class="text-blue-500 underline">
                JustWatch
            </a>.
        </p>
                                </TabPanel>

                                <TabPanel value="1">
                                    <div class="my-3 font-semibold text-xl">- Casts</div>
                                    <div v-if="state.cast[0]" class="grid grid-cols-5 gap-2">
                                        <div class="" v-for="member in state.cast" :key="member.id">
                                            
                                            <img v-if="member.profile_path" :src="'https://image.tmdb.org/t/p/w500/' + member.profile_path" alt=""
                                                class="">
                                                <img v-else :src="'/images/no_profile_img.png'" alt=""
                                                class="no-profile-img">
                                            <p class="mb-2 flex flex-wrap">
                                                <strong>{{ member.name }}</strong> - {{ member.character }}
                                            </p>
                                        </div>
                                    </div>
                                    <div v-else>
                                        No Cast Available For the moment...
                                    </div>
                                    <!-- <div class="my-3 font-semibold text-xl">- Crew</div>
                                    <div  v-if="state.crew[1]" class="grid grid-cols-5 gap-2">
                                        <div class="" v-for="member in state.cast" :key="member.id">
                                            <img :src="'https://image.tmdb.org/t/p/w500/' + member.profile_path" alt=""
                                                class="">
                                            <p class="mb-2 flex flex-wrap">
                                                <strong>{{ member.name }}</strong> - {{ member.character }}
                                            </p>
                                        </div>
                                        {{ state.crew }}
                                    </div>
                                    <div v-else>
                                        No Crew Available For the moment...
                                    </div> -->
                                </TabPanel>
                                <TabPanel value="2">
                                    <p class="m-0">
                                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                                        praesentium voluptatum
                                        deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati
                                        cupiditate non
                                        provident, similique sunt in culpa
                                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum
                                        quidem rerum facilis
                                        est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi
                                        optio cumque nihil
                                        impedit quo minus.
                                    </p>
                                </TabPanel>
                            </TabPanels>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.partial-bg {
    background-size: cover;
    background-attachment: fixed;
    opacity: .3;
    /* background-color: rgba(0, 255, 255, 0.327); */
    /* Ensures the background remains fixed */
}


@media (max-width: 572px) {
    .partial-bg {
        background-size: cover;
        background-attachment: fixed;
        opacity: .3;
        height: 80%;
        /* background-color: rgba(0, 255, 255, 0.327); */
        /* Ensures the background remains fixed */
    }
}

/* Sticky poster styling */
.poster {
    position: -webkit-sticky;
    /* For Safari */
    position: sticky;
    top: 0;
    align-self: start;
    /* Ensure it aligns to the top */
}

.poster img {
    max-width: 100%;
    height: auto;
}

.poster-actions{
    align-items: anchor-center;
}

/* .poster img::after {
    content: "";
    border: 5px solid #f00;
} */



.socials {
    opacity: 0;
    /* display: none; */
    transition: .4s;
}

.socials::before {
    content: '';
    width: 20px;
    height: 20px;
    background-color: #b91c1c;
    position: absolute;
    z-index: -1;
    right: 34.5rem;
    bottom: 27.5rem;
    rotate: 45deg;
    border-radius: 5px;
}

.share:hover>.socials {
    opacity: 1;
}

.sfs {
    background-color: #fcda60;
}

.detail-item {
    @apply py-5 border-b-2 border-stone-600 flex flex-wrap gap-2
}

.p-button {
    background: none;
    border: none;
    padding: 15px 0;
}

.p-button:hover {
    background: none;
}

.visit-button {
    background-color: rgb(28, 191, 255);
    border: rgb(0, 89, 255);
    height: fit-content;
}

.visit-button:hover {
    background-color: rgb(28, 191, 255);
    border: rgb(0, 89, 255);
}

.watch-button {
    background-color: rgb(255, 240, 28);
    border: rgb(0, 89, 255);
    height: fit-content;

}

.watch-button:hover {
    background-color: rgb(255, 240, 28);
    border: rgb(0, 89, 255);
}

@media (max-width: 1024px) {
    .poster {
        position: -relative;
        /* For Safari */
        position: relative;
        top: 0;
        align-self: start;
        /* Ensure it aligns to the top */

    }

    .details {
        width: 90%;
    }
}

.no-profile-img{
    height: 228px;
}
</style>
