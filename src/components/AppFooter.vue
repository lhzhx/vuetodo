<template>
  <footer class="app-footer">
    <p>Vue Todo 应用 &copy; 2024 - 前端作业示例</p>
    <p class="tech-stack">
      技术栈: Vue 2 + Element UI + Vuex + Vue Router + SCSS
    </p>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
.app-footer {
  text-align: center;
  padding: 20px;
  color: #909399;
  font-size: 14px;
  border-top: 1px solid #e6e6e6;
  background: white;
}

.app-footer p {
  margin: 5px 0;
}

.tech-stack {
  font-size: 12px;
  color: #c0c4cc;
}
</style>
