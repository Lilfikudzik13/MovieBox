<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import FavoriteButton from '../components/FavoriteButton.vue'
import MovieCard from '../components/MovieCard.vue'
import { useStoredIds } from '../composables/useStoredIds'
import moviesData from '../data/movies.json'
import { formatStars } from '../utils/movieFilters'

const route = useRoute()
const movies = moviesData
const favorites = useStoredIds('favorites')
const watchlist = useStoredIds('watchlist')

const movieId = computed(() => {
  const n = Number(route.params.id)
  return Number.isFinite(n) ? n : route.params.id
})

const movie = computed(() => movies.find((item) => item.id === movieId.value))

const otherMovies = computed(() => movies.filter((item) => item.id !== movieId.value))
</script>

<template>
  <main class="page">
    <section v-if="movie" class="det">
      <img class="detailImg" :src="movie.poster" :alt="movie.title" />

      <div class="txt">
        <div class="row">
          <h1 class="h1">{{ movie.title }}</h1>
          <div class="detailActions">
            <button
              class="watchDetailBtn"
              :class="{ active: watchlist.isStored(movie.id) }"
              type="button"
              @click="watchlist.toggle(movie.id)"
            >
              <span v-if="watchlist.isStored(movie.id)">В планах</span>
              <span v-else>Посмотреть позже</span>
            </button>
            <FavoriteButton :active="favorites.isStored(movie.id)" @toggle="favorites.toggle(movie.id)" />
          </div>
        </div>

        <p class="hint">
          {{ movie.year }} • {{ (movie.genres || []).join(', ') }} • {{ formatStars(movie.rating) }} •
          {{ movie.durationMin }} мин
        </p>

        <p class="desc">{{ movie.description }}</p>

        <RouterLink class="back" to="/">Назад в каталог</RouterLink>
      </div>
    </section>

    <section v-if="movie && otherMovies.length" class="moreBlock">
      <h2 class="sectionTitle">Другие фильмы и сериалы</h2>

      <div class="moreGrid">
        <MovieCard
          v-for="item in otherMovies"
          :key="item.id"
          class="smallCard"
          :movie="item"
          :favorite-active="favorites.isStored(item.id)"
          :watchlist-active="watchlist.isStored(item.id)"
          @toggle-favorite="favorites.toggle"
          @toggle-watchlist="watchlist.toggle"
        />
      </div>
    </section>

    <p v-if="!movie" class="hint">Не нашли фильм. Вернись в каталог.</p>
  </main>
</template>
