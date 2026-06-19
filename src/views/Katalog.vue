<script setup>
import { computed, ref } from 'vue'

import MovieCard from '../components/MovieCard.vue'
import { useStoredIds } from '../composables/useStoredIds'
import moviesData from '../data/movies.json'
import { getGenres } from '../utils/movieFilters'

const movies = ref(moviesData)
const favorites = useStoredIds('favorites')
const watchlist = useStoredIds('watchlist')

const genres = computed(() => getGenres(movies.value))

const query = ref('')
const genre = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  const g = genre.value

  return movies.value.filter((movie) => {
    const okQuery = !q || String(movie.title || '').toLowerCase().includes(q)
    const okGenre = !g || (movie.genres || []).includes(g)
    return okQuery && okGenre
  })
})
</script>

<template>
  <main class="page">
    <section class="bar">
      <input v-model="query" class="field" type="search" placeholder="Поиск по названию..." />

      <select v-model="genre" class="field">
        <option value="">Все жанры</option>
        <option v-for="g in genres" :key="g" :value="g">{{ g }}</option>
      </select>
    </section>

    <p v-if="filtered.length === 0" class="hint">Ничего не найдено.</p>

    <section v-else class="grid">
      <MovieCard
        v-for="movie in filtered"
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
