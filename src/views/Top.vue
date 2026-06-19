<script setup>
import { computed, ref } from 'vue'

import MovieCard from '../components/MovieCard.vue'
import { useStoredIds } from '../composables/useStoredIds'
import moviesData from '../data/movies.json'
import { filterByMinStars, filterByType, sortByRating } from '../utils/movieFilters'

const starOptions = [
  { value: 0, label: 'Все фильмы' },
  { value: 7, label: 'Популярные (7+)' },
  { value: 8, label: 'Высокий рейтинг (8+)' },
  { value: 8.5, label: 'Лучшие (8.5+)' },
]

const minStars = ref(0)

const favorites = useStoredIds('favorites')
const watchlist = useStoredIds('watchlist')

const selectedOption = computed(() =>
    starOptions.find(option => option.value === minStars.value)
)

const rated = computed(() =>
    sortByRating(
        filterByMinStars(
            moviesData,
            minStars.value
        )
    )
)

const topMovies = computed(() =>
    filterByType(rated.value, 'movie')
)

const topSeries = computed(() =>
    filterByType(rated.value, 'series')
)

const emptyMoviesText = computed(
    () => `Пока нет фильмов в подборке «${selectedOption.value?.label || 'топ'}».`
)

const emptySeriesText = computed(
    () => `Пока нет сериалов в подборке «${selectedOption.value?.label || 'топ'}».`
)
</script>

<template>
  <main class="page">
    <h1 class="h1">Топ MovieBox</h1>

    <section class="bar topBar">
      <p class="hint topHint">
        Подборка фильмов и сериалов по рейтингу MovieBox
      </p>

      <select
          v-model.number="minStars"
          class="field"
      >
        <option
            v-for="option in starOptions"
            :key="option.value"
            :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
    </section>

    <section class="topBlock">
      <h2 class="sectionTitle">Топ фильмов</h2>

      <p
          v-if="topMovies.length === 0"
          class="hint"
      >
        {{ emptyMoviesText }}
      </p>

      <div
          v-else
          class="grid"
      >
        <MovieCard
            v-for="movie in topMovies"
            :key="movie.id"
            :movie="movie"
            :favorite-active="favorites.isStored(movie.id)"
            :watchlist-active="watchlist.isStored(movie.id)"
            @toggle-favorite="favorites.toggle"
            @toggle-watchlist="watchlist.toggle"
        />
      </div>
    </section>

    <section class="topBlock">
      <h2 class="sectionTitle">Топ сериалов</h2>

      <p
          v-if="topSeries.length === 0"
          class="hint"
      >
        {{ emptySeriesText }}
      </p>

      <div
          v-else
          class="grid"
      >
        <MovieCard
            v-for="movie in topSeries"
            :key="movie.id"
            :movie="movie"
            :favorite-active="favorites.isStored(movie.id)"
            :watchlist-active="watchlist.isStored(movie.id)"
            @toggle-favorite="favorites.toggle"
            @toggle-watchlist="watchlist.toggle"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.topBar {
  margin-bottom: 20px;
}

.topHint {
  margin: 0;
}

.topBlock + .topBlock {
  margin-top: 28px;
}
</style>