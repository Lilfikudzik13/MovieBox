<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import MovieCollection from '../components/MovieCollection.vue'
import moviesData from '../data/movies.json'

const route = useRoute()

const genreName = computed(() => String(route.params.name || ''))

const movies = computed(() => moviesData.filter((movie) => (movie.genres || []).includes(genreName.value)))
</script>

<template>
  <MovieCollection
    :title="`Жанр: ${genreName}`"
    :movies="movies"
    empty-text="В этом жанре пока нет фильмов или сериалов."
  />
</template>
