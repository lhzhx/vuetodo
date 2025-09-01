<template>
  <div class="todo-detail-page">
    <app-header />
    
    <el-container class="main-content">
      <el-main class="detail-main">
        <div class="detail-header">
          <el-button 
            type="text" 
            icon="el-icon-arrow-left" 
            @click="goBack"
            class="back-button"
          >
            返回列表
          </el-button>
          <h2>任务详情</h2>
        </div>

        <div v-if="todo" class="todo-detail-content">
          <todo-detail-form 
            :current-todo="todo"
            :is-detail-page="true"
            @save="saveTodo"
            @cancel="goBack"
          />
        </div>

        <div v-else class="loading-container">
          <el-alert
            title="任务不存在"
            type="warning"
            description="请检查任务ID是否正确"
            show-icon
          />
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import AppHeader from '../components/AppHeader.vue'
import TodoDetailForm from '../components/TodoDetailForm.vue'

export default {
  name: 'TodoDetail',
  components: {
    AppHeader,
    TodoDetailForm
  },
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    return {
      todo: null
    }
  },
  computed: {
    ...mapGetters('todos', ['getTodoById'])
  },
  async created() {
    await this.loadTodo()
  },
  watch: {
    id: {
      handler: 'loadTodo',
      immediate: true
    }
  },
  methods: {
    ...mapActions('todos', ['fetchTodos', 'updateTodo']),

    async loadTodo() {
      try {
        await this.fetchTodos()
        this.todo = this.getTodoById(this.id)
        if (this.todo) {
          this.todo = { ...this.todo }
        }
      } catch (error) {
        this.$message.error('加载任务详情失败')
      }
    },

    async saveTodo(todoData) {
      try {
        await this.updateTodo(todoData)
        this.$message.success('任务更新成功')
        this.todo = { ...todoData }
      } catch (error) {
        this.$message.error('更新任务失败')
      }
    },

    goBack() {
      this.$router.push('/')
    }
  }
}
</script>

<style lang="scss" scoped>
.todo-detail-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  background: #f5f7fa;
}

.detail-main {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.detail-header {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #ebeef5;

  .back-button {
    margin-bottom: 10px;
    color: #409EFF;
    
    &:hover {
      color: #66b1ff;
    }
  }

  h2 {
    color: #303133;
    font-size: 24px;
  }
}

.todo-detail-content {
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}
</style>
