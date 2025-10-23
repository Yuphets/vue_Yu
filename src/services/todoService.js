const STORAGE_KEY = 'vue_todo_list_v1'


export function loadTodos() {
const raw = localStorage.getItem(STORAGE_KEY)
if (!raw) return []
try { return JSON.parse(raw) } catch { return [] }
}


export function saveTodos(todos) {
localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}


export async function fetchSampleTodos(limit = 5) {
// example of fetching from an API to seed data
try {
const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_limit=${limit}`)
if (!res.ok) throw new Error('Network error')
const data = await res.json()
// map to our shape
return data.map(d => ({ id: 'api-' + d.id, title: d.title, done: d.completed }))
} catch (e) {
console.warn('Fetch sample todos failed', e)
return []
}
}
