export function getMovieType(movie) {
  if (movie.type) return movie.type
  return movie.durationMin <= 60 ? 'series' : 'movie'
}

export function getGenres(movies) {
  return [...new Set(movies.flatMap((movie) => movie.genres || []))].sort((a, b) => a.localeCompare(b))
}

export function sortByRating(movies) {
  return [...movies].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
}

export function filterByMinRating(movies, minRating) {
  const min = Number(minRating)
  return movies.filter((movie) => Number(movie.rating || 0) >= min)
}

export function filterByMinStars(movies, minStars) {
  return filterByMinRating(movies, minStars)
}

export function formatStars(rating) {
  const value = Number(rating || 0)
  if (!Number.isFinite(value) || value <= 0) return '—'
  return `${value.toFixed(1)} ★`
}

export function filterByType(movies, type) {
  return movies.filter((movie) => getMovieType(movie) === type)
}

export function sortByYear(movies) {
  return [...movies].sort((a, b) => Number(b.year || 0) - Number(a.year || 0))
}
