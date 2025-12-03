<template>
  <div class="home">
    <div>{{ $store.state.count }}</div>
    <div>{{ $store.getters.double }}</div>
    <button @click="$store.commit('increment')">Increment</button>
    <button @click="$store.dispatch('increment')">Decrement</button>
  </div>
</template>
<script>
export default {
  name: 'Home'
}
</script>