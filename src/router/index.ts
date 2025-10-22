import { createRouter, createWebHistory } from '@ionic/vue-router';
import HomePage from '@/views/HomePage.vue';
import MetasPage from '@/views/MetasPage.vue';
import TransPage from '@/views/TransPage.vue';
import RecomenPage from '@/views/RecomenPage.vue';
import AjustesPage from '@/views/AjustesPage.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/transacciones',
    name: 'Transacciones',
    component: TransPage
  },
  {
    path: '/metas',
    name: 'Metas',
    component: MetasPage
  },
  {
    path: '/recomendaciones',
    name: 'Recomendaciones',
    component: RecomenPage
  },
  {
    path: '/ajustes',
    name: 'Ajustes',
    component: AjustesPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
