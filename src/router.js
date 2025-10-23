import { createRouter, createWebHistory } from 'vue-router'
import TodoList from './components/TodoList.vue'


const routes = [
{ path: '/', name: 'Home', component: TodoList },
{ path: '/about', name: 'About', component: { template: '<div class="p-4">\n <h3>About</h3>\n <p>This is a demo To-Do tracker showing Composition API and Options API examples.</p>\n</div>' } }
]


const router = createRouter({
history: createWebHistory(),
routes,
})


export default router
