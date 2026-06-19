<script setup>
import { computed } from 'vue'

import MovieCollection from '../components/MovieCollection.vue'
import moviesData from '../data/movies.json'

const movies = computed(() => moviesData.filter((movie) => Number(movie.durationMin || 0) >= 120))
</script>

<template>
  <MovieCollection
    title="Длинные фильмы"
    :movies="movies"
    empty-text="Пока нет фильмов длительностью от 120 минут."
  />
</template>
