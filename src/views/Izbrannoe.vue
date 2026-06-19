<script setup>
import { computed } from 'vue'

import MovieCollection from '../components/MovieCollection.vue'
import { useStoredIds } from '../composables/useStoredIds'
import moviesData from '../data/movies.json'

const favorites = useStoredIds('favorites')

const favoriteMovies = computed(() => {
  const selected = new Set(favorites.ids.value)
  return moviesData.filter((movie) => selected.has(movie.id))
})
</script>

<template>
  <MovieCollection
    title="Избранное"
    :movies="favoriteMovies"
    empty-text="Пока пусто. Добавь фильмы или сериалы в избранное на странице каталога."
  />
</template>
