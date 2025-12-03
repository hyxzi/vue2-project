/**
 * 安装Vuex插件
 * @param {Object} _Vue - Vue构造函数
 */
let Vue;

function install(_Vue) {
  Vue = _Vue;

  // 混入beforeCreate钩子，在组件创建前注入store
  Vue.mixin({
    beforeCreate() {
      // 只在根实例执行一次，将store挂载到Vue原型上
      if (this.$options.store) {
        Vue.prototype.$store = this.$options.store
      }
    }
  })
}

/**
 * Vuex状态管理类
 * @param {Object} options - 配置选项
 * @param {Object} options.state - 初始状态
 * @param {Object} options.mutations - 同步修改状态的方法
 * @param {Object} options.actions - 异步操作方法
 * @param {Object} options.getters - 计算属性
 */
class Store {
  constructor(options) {
    this.options = options
    // 使用Vue实例包装state，实现响应式数据
    this.state = new Vue({
      data: options.state
    })
    this.mutations = options.mutations || {}
    this.actions = options.actions || {}
    this.getters = this.getters()
  }
  
  /**
   * 提交同步变更
   * @param {string} type - mutation类型
   * @param {*} payload - 载荷数据
   */
  // 映射
  commit = (type, payload) => {
    this.mutations[type](this.state, payload)
  }
  
  /**
   * 分发异步操作
   * @param {string} type - action类型
   * @param {*} payload - 载荷数据
   */
  dispatch(type, payload) {
    this.options.actions[type](this, payload)
  }
  
  /**
   * 获取计算属性
   * @returns {Object} 包含所有getter的对象
   */
  // 获取getters
  getters() {
    const getters = this.options.getters || {}
    const result = {}
    // 遍历所有getter，使用Object.defineProperty定义getter属性
    Object.keys(getters).forEach(key => {
      Object.defineProperty(result, key, {
        get: () => getters[key](this.state)
      })
    })
    return result
  }
}

export default {
  install,
  Store
}