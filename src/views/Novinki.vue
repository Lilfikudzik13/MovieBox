<script setup>
import { computed } from 'vue'

import MovieCollection from '../components/MovieCollection.vue'
import moviesData from '../data/movies.json'
import { sortByYear } from '../utils/movieFilters'

const movies = computed(() => sortByYear(moviesData.filter((movie) => Number(movie.year || 0) >= 2018)))
</script>

<template>
  <MovieCollection title="Новинки" :movies="movies" empty-text="В каталоге пока нет новинок с 2018 года." />
</template>
