<script setup>
import { computed } from 'vue'

import MovieCollection from '../components/MovieCollection.vue'
import { useStoredIds } from '../composables/useStoredIds'
import moviesData from '../data/movies.json'

const watchlist = useStoredIds('watchlist')

const plannedMovies = computed(() => {
  const selected = new Set(watchlist.ids.value)
  return moviesData.filter((movie) => selected.has(movie.id))
})
</script>

<template>
  <MovieCollection
    title="Посмотреть позже"
    :movies="plannedMovies"
    empty-text="Пока пусто. Добавь фильмы или сериалы в планы из каталога."
  />
</template>
