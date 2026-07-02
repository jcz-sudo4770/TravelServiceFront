import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Chat from '../views/Chat.vue'
import My from '../views/My.vue'
import ItineraryDetail from '../views/ItineraryDetail.vue'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/chat',
    component: Chat,
    meta: { title: '对话' }
  },
  {
    path: '/my',
    component: My,
    meta: { title: '我的' }
  },
  {
    path: '/itinerary',
    component: ItineraryDetail,
    meta: { title: '行程详情' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
