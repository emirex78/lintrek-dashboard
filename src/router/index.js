// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '@/views/Dashboard.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
//import LinksTable from '@/components/LinksTable.vue'
import AnalyticsChart from '@/views/AnalyticsChart.vue'
import Linksview from '@/views/Linksview.vue'
import ProfileView from '@/views/ProfileView.vue'// ✅ Import your Profile component
import ForgotPasswordView from '@/views/ForgotPasswordView.vue' // ✅ Import Forgot Password view
import ResetPasswordView from '@/views/ResetPasswordView.vue' // ✅ Import Reset Password view
import SettingsView from '@/views/SettingsView.vue' // ✅ Import Settings view
import SubscriptionView from '@/views/SubscriptionView.vue' // ✅ Import Subscription view

const routes = [
  
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/user/links', name: 'Linksview', component: Linksview, meta: { requiresAuth: true } },
  {
    path: '/links/:short_url/analytics',
    name: 'Analytics',
    component: AnalyticsChart,
    props: true,
    meta: { requiresAuth: true },
  },

  // ✅ ✅ ✅ Add your Profile page route here
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    meta: { requiresAuth: true },
  },

  {
  path: '/forgot-password',
  name: 'ForgotPassword',
  component: ForgotPasswordView,

},
{
  path: '/reset-password',
  name: 'ResetPassword',
  component: ResetPasswordView, // ✅ Import Reset Password view),
},

{
  path: '/settings',
  name: 'Settings',
  component: SettingsView,
  meta: { requiresAuth: true },
},

{
  path: '/subscription',
  name: 'Subscription',
  component: SubscriptionView,
  meta: { requiresAuth: true }
},


  // ✅ Fallback: anything else goes to login
  { path: '/:pathMatch(.*)*', redirect: '/login' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ✅ Route guard to protect auth routes
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if ((to.path === '/login' || to.path === '/register') && token) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
