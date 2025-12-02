<script>
import router from './router';

  export default {
    name: 'App',
    mounted() {
      // 示例：使用全局通知组件
      // this.$notice({
      //   title: '欢迎',
      //   message: '这是一个全局通知示例',
      //   duration: 5000
      // }).show();
    }
  }
</script>

<template>
  <div id="app">
    <router-link to="/">home</router-link>
    <router-link to="/about">about</router-link>
    <router-view></router-view>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
