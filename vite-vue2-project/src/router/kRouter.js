/**
 * VueRouter类
 * 实现一个简单的Vue路由器
 * @param {Object} options - 路由器配置选项
 * @param {Array} options.routes - 路由配置数组，每个元素包含path和component属性
 */
let Vue;

class VueRouter {
  /**
   * 构造函数
   * @param {Object} options - 路由器配置选项
   */
  constructor(options) {
    this.$options = options

    // 创建一个路由path和route映射表
    this.routeMap = {}

    // 当前路由的current需要响应式
    this.app = new Vue({
      data: {
        current: '/'
      }
    })
  }

  /**
   * 初始化路由器
   * 绑定事件监听、创建路由映射表、初始化组件
   */
  init() {
    this.bindEvents()
    this.createRouteMap(this.$options)
    this.initComponent()
  }

  /**
   * 绑定浏览器事件监听
   * 监听页面加载完成和hash变化事件
   */
  bindEvents() {
    window.addEventListener('load', this.onHashChange.bind(this))
    window.addEventListener('hashchange', this.onHashChange.bind(this))
  }

  /**
   * 处理hash变化事件
   * 更新当前路由路径
   */
  onHashChange() {
    this.app.current = window.location.hash.slice(1) || '/'
  }

  /**
   * 创建路由映射表
   * 将路由配置转换为path到component的映射
   * @param {Object} options - 路由器配置选项
   */
  createRouteMap(options) {
    options.routes.forEach((route) => {
      this.routeMap[route.path] = route.component
    })
  }

  /**
   * 初始化路由相关组件
   * 注册router-link和router-view两个全局组件
   */
  initComponent() {
    Vue.component('router-link', {
      props: {
        to: { type: String, required: true }
      },
      render(h) {
        return h('a', {
          attrs: {
            href: `#${this.to}`
          }
        }, this.$slots.default)
      }
    })
    Vue.component('router-view', {
      render: (h) => {
        const component = this.routeMap[this.app.current]
        return h(component)
      }
    })
  }
}

/**
 * 安装VueRouter插件
 * 将VueRouter注册为Vue的插件
 * @param {Function} _Vue - Vue构造函数
 */
VueRouter.install = function (_Vue) {
  Vue = _Vue

  // 混入
  Vue.mixin({
    beforeCreate() {
      // 只在根实例执行一次
      if (this.$options.router) {
        Vue.prototype.$router = this.$options.router
        this.$options.router.init()
      }
    }
  })
}

export default VueRouter;