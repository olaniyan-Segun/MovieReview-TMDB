import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import MoviesView from "@/views/MoviesView.vue";
import MovieView from "@/views/MovieView.vue";
import ProfileView from "@/views/ProfileView.vue";
import ReviewView from "@/views/ReviewView.vue";
import MovieDetailsPage from '@/components/movies/MovieDetails/MovieDetailsPage.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/views/HomeView.vue"),
    },
    {
      path: "/newhome",
      name: "newhome",
      component: () => import("@/views/NewHomeView.vue"),
    },
    {
      path: "/onenewhome",
      name: "onenewhome",
      component: () => import("@/views/OneNewHome.vue"),
    },
    ,
    {
      path: "/yearrange",
      name: "yearrange",
      component: () => import("@/components/movies/Filters/YearRangeFilter.vue"),
    },
    {
      path: "/movies",
      name: "movies",
      component: () => import("@/views/MoviesView.vue"),
    },
    {
      path: "/movies/playing",
      name: "moviesPlaying",
      component: () => import("@/views/playingMovies.vue"),
    },
    {
      path: "/movies/:id/:title",
      name: "movie",
      component: () => import("@/components/movies/MovieDetails/MovieDetailsPage.vue"),
    },
    {
      path: "/profile",
      name: "profile",
      component: () => import("@/views/ProfileView.vue"),
    },
    {
      path: "/review",
      name: "review",
      component: () => import("@/views/ReviewView.vue"),
    },
    {
      path: "/person/:id/:name",
      name: "person",
      component: () => import("@/components/cast/CastProfile.vue"),
    },
    {
      path: "/tvseries",
      name: "tvseries",
      component: () => import("@/views/TvSeriesView.vue"),
    },
    ,
    {
      path: "/tvseries/:id/:name",
      name: "tv-series",
      component: () => import("@/components/tvSeries/TvSeriesDetails/TvSeriesDetailsPage.vue"),
      props: true
    },
    {
      path: "/movies/latest",
      name: "latestMovies",
      component: () => import("@/views/LatestMoviesView.vue"),
    },
    {
      path: "/tv/latest",
      name: "latestTvSeries",
      component: () => import("@/views/LatestTvSeriesView.vue"),
    },
    {
      path: "/:catchAll(.*)",
      name: "not-found",
      component: () => import("@/views/NotFound.vue"),
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
    
  ],
});

export default router;
