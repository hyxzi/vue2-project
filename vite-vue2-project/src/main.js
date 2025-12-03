import Vue from 'vue'
import App from './App.vue'
import Notice from './components/Notice/index.vue'
import create from './utils/create.js'
import router from './router'
import store from './store/index.js'

// 全局注册Notice组件的快捷方法
Vue.prototype.$notice = function (props) {
  return create(Notice, props)
}

import './assets/main.css'

new Vue({
  router,
  store,
  render: (h) => h(App)
}).$mount('#app')
