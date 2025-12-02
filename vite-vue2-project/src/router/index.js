import VueRouter from "./kRouter";
import Vue from "vue";


Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/', component: () => import('./../views/Home.vue')
    },
    {
      path: '/about', component: () => import('./../views/About.vue')
    }
  ]
})

export default router