import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RecipeDetail from '../views/RecipeDetail.vue'

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/recipe/:id',
    name: 'detail',
    component: RecipeDetail
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
