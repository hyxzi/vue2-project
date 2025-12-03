import Vue from 'vue'
import kVuex from './kVuex'

Vue.use(kVuex)

export default new kVuex.Store({
  state: {
    count: 0
  },
  mutations: {
    increment(state) {
      state.count++
    }
  },
  actions: {
    increment: ({ commit }) => {
      return new Promise(resolve => {
        setTimeout(() => {
          commit('increment')
          resolve()
        }, 1000)
      })
    }
  },
  getters: {
    double: state => state.count * 2
  }
})