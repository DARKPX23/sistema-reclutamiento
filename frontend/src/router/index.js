import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/vacantes',
      name: 'vacantes',
      component: () => import('../views/VacantesView.vue')
    },
    {
      path: '/rrhh',
      name: 'rrhh',
      component: () => import('../views/DashboardView.vue')
    }
  ]
})

export default router