<script setup>
import { computed } from 'vue'

import moviesData from '../data/movies.json'
import { getGenres } from '../utils/movieFilters'

const genres = computed(() =>
  getGenres(moviesData).map((genre) => ({
    name: genre,
    count: moviesData.filter((movie) => (movie.genres || []).includes(genre)).length,
  })),
)
</script>

<template>
  <main class="page">
    <h1 class="h1">Жанры</h1>

    <section class="genreGrid">
      <RouterLink v-for="genre in genres" :key="genre.name" class="genreCard" :to="`/zhanr/${genre.name}`">
        <span class="genreName">{{ genre.name }}</span>
        <span class="genreCount">{{ genre.count }} в каталоге</span>
      </RouterLink>
    </section>
  </main>
</template>
