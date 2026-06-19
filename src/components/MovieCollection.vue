<script setup>
import MovieCard from './MovieCard.vue'
import { useStoredIds } from '../composables/useStoredIds'

defineProps({
  title: { type: String, default: '' },
  movies: { type: Array, default: () => [] },
  emptyText: { type: String, default: 'Ничего не найдено.' },
})

const favorites = useStoredIds('favorites')
const watchlist = useStoredIds('watchlist')
</script>

<template>
  <main class="page">
    <h1 v-if="title" class="h1">{{ title }}</h1>

    <p v-if="movies.length === 0" class="hint">{{ emptyText }}</p>

    <section v-else class="grid">
      <MovieCard
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
        :favorite-active="favorites.isStored(movie.id)"
        :watchlist-active="watchlist.isStored(movie.id)"
        @toggle-favorite="favorites.toggle"
        @toggle-watchlist="watchlist.toggle"
      />
    </section>
  </main>
</template>
