<template>
  <div v-if="isShow" class="Notice">
    <h3>{{ title }}</h3>
    <p>{{ message }}</p>
  </div>
  
</template>

<script>
export default {
  name: 'Notice',
  data() {
    return {
      isShow: false
    };
  },
  props: {
    message: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    duration: {
      type: Number,
      default: 3000
    }
  },
  methods: {
    show() {
      this.isShow = true;
      setTimeout(() => {
        this.hide();
      }, this.duration);
    },
    hide() {
      this.isShow = false;
      this.remove()
    }
  }
};
</script>
<style scoped>
.Notice {
  position: absolute;
  top: 20px;
}
</style>