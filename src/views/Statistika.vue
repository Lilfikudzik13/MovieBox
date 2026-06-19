<script setup>
import { computed } from 'vue'

import { useStoredIds } from '../composables/useStoredIds'
import moviesData from '../data/movies.json'
import { getGenres, getMovieType, sortByRating, formatStars } from '../utils/movieFilters'

const favorites = useStoredIds('favorites')
const watchlist = useStoredIds('watchlist')

const moviesCount = computed(() => moviesData.filter((movie) => getMovieType(movie) === 'movie').length)
const seriesCount = computed(() => moviesData.filter((movie) => getMovieType(movie) === 'series').length)
const genres = computed(() => getGenres(moviesData))

const averageRating = computed(() => {
  if (!moviesData.length) return '0.0'
  const total = moviesData.reduce((sum, movie) => sum + Number(movie.rating || 0), 0)
  return `${(total / moviesData.length).toFixed(1)} из 10`
})

const bestMovie = computed(() => sortByRating(moviesData)[0])

const popularGenre = computed(() => {
  const result = genres.value
    .map((genre) => ({
      name: genre,
      count: moviesData.filter((movie) => (movie.genres || []).includes(genre)).length,
    }))
    .sort((a, b) => b.count - a.count)[0]

  return result ? `${result.name} (${result.count})` : 'Нет данных'
})
</script>

<template>
  <main class="page">
    <h1 class="h1">Статистика каталога</h1>

    <section class="statsGrid">
      <article class="statCard">
        <span class="statValue">{{ moviesData.length }}</span>
        <span class="statLabel">всего в каталоге</span>
      </article>

      <article class="statCard">
        <span class="statValue">{{ moviesCount }}</span>
        <span class="statLabel">фильмов</span>
      </article>

      <article class="statCard">
        <span class="statValue">{{ seriesCount }}</span>
        <span class="statLabel">сериалов</span>
      </article>

      <article class="statCard">
        <span class="statValue">{{ genres.length }}</span>
        <span class="statLabel">жанров</span>
      </article>

      <article class="statCard">
        <span class="statValue">{{ favorites.ids.value.length }}</span>
        <span class="statLabel">в избранном</span>
      </article>

      <article class="statCard">
        <span class="statValue">{{ watchlist.ids.value.length }}</span>
        <span class="statLabel">в планах</span>
      </article>
    </section>

    <section class="aboutGrid statsDetails">
      <article class="aboutPanel">
        <h2 class="sectionTitle">Средняя оценка</h2>
        <p class="aboutText">{{ averageRating }}</p>
      </article>

      <article class="aboutPanel">
        <h2 class="sectionTitle">Самый частый жанр</h2>
        <p class="aboutText">{{ popularGenre }}</p>
      </article>

      <article v-if="bestMovie" class="aboutPanel">
        <h2 class="sectionTitle">Лидер рейтинга</h2>
        <p class="aboutText">{{ bestMovie.title }} — {{ formatStars(bestMovie.rating) }}</p>
      </article>
    </section>
  </main>
</template>
