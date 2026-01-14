<script setup>
import { fetchAllMovies } from '@/services/tmdbServices';

const buildFilters = () => {
    const filters = {};

    // Add year filter for release dates
    // filters.primary_release_date = {};
    filters.primary_release_date_gte = `2023-01-01`;
    filters.primary_release_date_lte = `2024-12-31`;

//     filters.primary_release_date = {
//     gte: '2023-01-01',
//     lte: '2024-12-31'
//   }

    // Rest of the filters...
    // filters.with_genres = selectedGenres.value.map(g => g.value).join(',');

    filters.vote_average_gte = 8.0;

    // Add language filter
    // filters.with_original_language = withOriginalLanguage.value;

    filters.sort_by = 'primary_release_date.desc';

    
    return filters;
};

import qs from "qs";
const queryString = qs.stringify(buildFilters(), { encode: false, allowDots: true });

console.log(queryString);


const loadMovies = async () => {
    try {
        let response;
        const filters = buildFilters();
        response = await fetchAllMovies(1, filters);
        response.results.map((movie) => {
            console.log(`${movie.title}, ${movie.release_date}`);
        });
    } catch (error) {
        console.error(error)
    }
}

console.log(loadMovies());

</script>
<!-- <template>
    <div>
        {{ response }}
    </div>
</template> -->