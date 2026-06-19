<script setup>
import { computed } from 'vue'

import MovieCollection from '../components/MovieCollection.vue'
import moviesData from '../data/movies.json'
import { getMovieType } from '../utils/movieFilters'

const series = computed(() => moviesData.filter((movie) => getMovieType(movie) === 'series'))
</script>

<template>
  <MovieCollection title="Сериалы" :movies="series" empty-text="Сериалов пока нет в каталоге." />
</template>
