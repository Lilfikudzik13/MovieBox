<script setup>
import { computed, ref } from 'vue'

const STORAGE_KEY = 'theme'
const theme = ref(localStorage.getItem(STORAGE_KEY))
if (theme.value !== 'light' && theme.value !== 'dark') theme.value = 'light'
document.documentElement.dataset.theme = theme.value

const isDark = computed(() => theme.value === 'dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  localStorage.setItem(STORAGE_KEY, theme.value)
  document.documentElement.dataset.theme = theme.value
}
</script>

<template>
  <header class="top">
    <div class="topIn">
      <RouterLink to="/" class="pageTitle">Каталог фильмов</RouterLink>

      <RouterLink to="/" class="brand">
        <img class="logoPhoto" src="/damonsalvatore.jpeg" alt="MoveBox" />
        <span class="brandText">
          <span class="siteName">MoveBox</span>
          <span class="author">by oganeskaaa</span>
        </span>
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/zhanry" class="link" active-class="on">Жанры</RouterLink>
        <RouterLink to="/top" class="link" active-class="on">Топ</RouterLink>
        <RouterLink to="/novinki" class="link" active-class="on">Новинки</RouterLink>
        <RouterLink to="/dlinnye" class="link" active-class="on">Длинные</RouterLink>
        <RouterLink to="/serialy" class="link" active-class="on">Сериалы</RouterLink>
        <RouterLink to="/izbrannoe" class="link" active-class="on">Избранное</RouterLink>
        <RouterLink to="/pozzhe" class="link" active-class="on">Позже</RouterLink>
        <RouterLink to="/statistika" class="link" active-class="on">Статистика</RouterLink>
        <RouterLink to="/oproekte" class="link" active-class="on">О проекте</RouterLink>
        <button class="themeBtn" type="button" :title="isDark ? 'Светлая тема' : 'Темная тема'" @click="toggleTheme">
          <span v-if="isDark">☀</span>
          <span v-else>☾</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.topIn {
  width: 100%;
  margin: 0 auto;
  padding: 12px 30px;
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: center;
  gap: 14px;
}

.brand {
  display: flex;
  align-items: center;
  justify-self: start;
  gap: 9px;
  min-width: 168px;
  margin-left: 8px;
  text-decoration: none;
  color: inherit;
}

.logoPhoto {
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  display: block;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.brandText {
  display: grid;
  line-height: 1.05;
}

.siteName {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: 0;
}

.author {
  margin-top: 2px;
  font-size: 11px;
  font-style: italic;
  opacity: 0.72;
}

.pageTitle {
  padding: 9px 14px;
  border-radius: 4px;
  text-decoration: none;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #2d2d2d;
  font-family: 'Trebuchet MS', 'Segoe UI', Arial, sans-serif;
  font-weight: 700;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0.92;
}

.pageTitle:hover {
  background: #2d2d2d;
  opacity: 1;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 1180px) {
  .topIn {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .brand {
    justify-self: end;
  }

  .nav {
    grid-column: 1 / -1;
    justify-content: center;
  }
}

@media (max-width: 720px) {
  .topIn {
    grid-template-columns: 1fr;
    align-items: stretch;
    padding: 12px 16px;
  }

  .brand {
    justify-self: center;
    order: -1;
    margin-left: 0;
  }

  .pageTitle {
    width: fit-content;
  }

  .nav {
    justify-content: flex-start;
  }
}

.link {
  padding: 9px 12px;
  border-radius: 4px;
  text-decoration: none;
  color: #ffffff;
  opacity: 0.92;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #2d2d2d;
  font-family: 'Trebuchet MS', 'Segoe UI', Arial, sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}

.link:hover {
  background: #2d2d2d;
  opacity: 1;
}

.themeBtn {
  width: 36px;
  height: 36px;
  margin-left: 4px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 4px;
  background: #2d2d2d;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-size: 19px;
  line-height: 1;
}

.themeBtn:hover {
  background: #2b2b2b;
}

.on {
  background: #1f1f1f;
  opacity: 1;
}
</style>
