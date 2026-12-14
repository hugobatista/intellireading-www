import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import TermsView from './views/TermsView.vue'
import './assets/shared.css'
import './assets/home.css'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/terms', name: 'terms', component: TermsView },
]

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})
