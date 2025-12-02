import Vue from 'vue';

// 创建指定组件实例并挂载到body上
export default function create(component, props) {
  // 创建组件实例
  const vm = new Vue({
    render(h) {
      // 渲染组件并传递props
      return h(component, { props });
    }
  }).$mount();

  // 挂载组件实例
  const comp = vm.$children[0];

  // 追加到body
  document.body.appendChild(vm.$el);

  // 清理函数
  comp.remove = () => {
    document.body.removeChild(vm.$el);
    vm.$destroy();
  };
  // 返回组件实例
  return comp;
}