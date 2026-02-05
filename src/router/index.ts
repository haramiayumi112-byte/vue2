import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { getCurrentUser } from '../lib/auth'

import LoginView from '../views/LoginView.vue'
import RootLayout from '../layouts/RootLayout.vue'
import HomeView from '../views/HomeView.vue'
import PaidRegisterView from '../views/PaidRegisterView.vue'
import PaidManualView from '../views/PaidManualView.vue'
import AttendanceView from '../views/AttendanceView.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView },
  {
    path: '/',
    component: RootLayout,
    meta: { requiresAuth: true },
    children: [
      { path: 'home', component: HomeView },
      { path: 'paid-register', component: PaidRegisterView },
      { path: 'paid-manual', component: PaidManualView },
      { path: 'attendance', component: AttendanceView },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/login' },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

// // 画面遷移ガード（ログイン必須ページに未ログインで入らせない）
router.beforeEach((to) => {
  const user = getCurrentUser()

  if (to.path === '/login' && user) {
    return '/home'
  }

  if (to.meta.requiresAuth && !user) {
    return '/login'
  }

  return true
})
