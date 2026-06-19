import { ref } from 'vue'

export function useStoredIds(storageKey) {
  const ids = ref([])

  try {
    const raw = localStorage.getItem(storageKey)
    ids.value = raw ? JSON.parse(raw) : []
  } catch {
    ids.value = []
  }

  function save() {
    localStorage.setItem(storageKey, JSON.stringify(ids.value))
  }

  function isStored(id) {
    return ids.value.includes(id)
  }

  function toggle(id) {
    if (isStored(id)) {
      ids.value = ids.value.filter((item) => item !== id)
    } else {
      ids.value.push(id)
    }
    save()
  }

  return {
    ids,
    isStored,
    toggle,
  }
}
