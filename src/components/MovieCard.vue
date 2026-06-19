<script setup>
import FavoriteButton from './FavoriteButton.vue'
import { formatStars } from '../utils/movieFilters'

defineProps({
  movie: { type: Object, required: true },
  favoriteActive: { type: Boolean, default: false },
  watchlistActive: { type: Boolean, default: false },
  showWatchlist: { type: Boolean, default: true },
})

defineEmits(['toggleFavorite', 'toggleWatchlist'])
</script>

<template>
  <article class="card">
    <RouterLink class="imgWrap" :to="`/film/${movie.id}`">
      <img class="cardImg" :src="movie.poster" :alt="movie.title" loading="lazy" />
    </RouterLink>

    <div class="body">
      <div>
        <h3 class="t">
          <RouterLink class="cardLink" :to="`/film/${movie.id}`">{{ movie.title }}</RouterLink>
        </h3>
        <div class="m">
          <span>{{ movie.year }}</span>
          <span>•</span>
          <span>{{ formatStars(movie.rating) }}</span>
        </div>
      </div>

      <p class="g">{{ (movie.genres || []).join(' • ') }}</p>

      <div class="a cardActions">
        <button
          v-if="showWatchlist"
          class="watchBtn"
          :class="{ active: watchlistActive }"
          type="button"
          @click="$emit('toggleWatchlist', movie.id)"
        >
          <span v-if="watchlistActive">В планах</span>
          <span v-else>Позже</span>
        </button>
        <FavoriteButton :active="favoriteActive" @toggle="$emit('toggleFavorite', movie.id)" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.cardActions {
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}

.watchBtn {
  border: 1px solid #2f2f2f;
  background: transparent;
  color: inherit;
  padding: 8px 12px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.watchBtn:hover,
.watchBtn.active {
  background: #2b2b2b;
  color: #ffffff;
}

:root[data-theme='dark'] .watchBtn {
  border-color: #555555;
}
</style>
