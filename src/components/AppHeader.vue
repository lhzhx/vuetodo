<template>
  <header class="app-header">
    <h2>Vue Todo 应用</h2>
    <div class="header-actions">
      <el-button 
        type="text" 
        icon="el-icon-info" 
        class="info-button"
        @click="showInfo"
      >
        作业信息
      </el-button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  methods: {
    showInfo() {
      this.$alert(
        '这是基于 Vue 2 + Element UI + Vuex + Vue Router 的 Todo 应用作业项目', 
        '项目信息', 
        {
          confirmButtonText: '确定',
          type: 'info'
        }
      )
    }
  }
}
</script>

<style scoped>
.app-header {
  background: linear-gradient(90deg, #409EFF, #64b5ff);
  color: white;
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.app-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 500;
}

.info-button {
  color: white;
}

.info-button:hover {
  color: rgba(255, 255, 255, 0.8);
}
</style>
