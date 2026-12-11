interface AcademyProgress { completed: string[]; favorites: string[] }
const storageKey = 'cube-academy-v2-progress'

export function useAcademyProgress() {
  const progress = useState<AcademyProgress>('academy-progress', () => ({ completed: [], favorites: [] }))
  const ready = useState('academy-progress-ready', () => false)
  onMounted(() => {
    if (ready.value) return
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AcademyProgress>
        progress.value = {
          completed: Array.isArray(parsed.completed) ? parsed.completed.filter(item => typeof item === 'string') : [],
          favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter(item => typeof item === 'string') : []
        }
      }
    } catch { /* Ignore invalid browser data. */ }
    ready.value = true
  })
  watch(progress, value => { if (import.meta.client && ready.value) localStorage.setItem(storageKey, JSON.stringify(value)) }, { deep: true })
  function toggleCompleted(id: string) { progress.value.completed = progress.value.completed.includes(id) ? progress.value.completed.filter(item => item !== id) : [...progress.value.completed, id] }
  function toggleFavorite(id: string) { progress.value.favorites = progress.value.favorites.includes(id) ? progress.value.favorites.filter(item => item !== id) : [...progress.value.favorites, id] }
  return { progress, ready, toggleCompleted, toggleFavorite }
}
