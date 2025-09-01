<template>
  <div class="todo-app">
    <!-- 头部 -->
    <app-header />
    
    <!-- 主要内容区 -->
    <el-container class="main-content">
      <!-- 左侧Todo列表 -->
      <el-main class="todo-list-container">
        <div class="list-header">
          <h3>待办事项列表</h3>
          <el-button 
            type="primary" 
            icon="el-icon-plus" 
            @click="showAddDialog = true"
          >
            添加新任务
          </el-button>
        </div>

        <todo-table 
          :todos="todos" 
          :loading="loading"
          @edit="editTodo"
          @toggle="toggleTodoStatus"
          @delete="deleteTodoWithConfirm"
        />
      </el-main>

      <!-- 右侧详情编辑区 -->
      <el-aside class="todo-detail-container">
        <todo-detail-form 
          :current-todo="currentTodo"
          @save="saveTodo"
          @cancel="cancelEdit"
        />
      </el-aside>
    </el-container>

    <!-- 添加任务对话框 -->
    <add-todo-dialog 
      :visible.sync="showAddDialog"
      @add="addTodo"
    />
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import AppHeader from '../components/AppHeader.vue'
import TodoTable from '../components/TodoTable.vue'
import TodoDetailForm from '../components/TodoDetailForm.vue'
import AddTodoDialog from '../components/AddTodoDialog.vue'

export default {
  name: 'TodoList',
  components: {
    AppHeader,
    TodoTable,
    TodoDetailForm,
    AddTodoDialog
  },
  data() {
    return {
      showAddDialog: false
    }
  },
  computed: {
    ...mapState('todos', ['loading']),
    ...mapGetters('todos', ['todos', 'currentTodo'])
  },
  async created() {
    await this.fetchTodos()
  },
  methods: {
    ...mapActions('todos', [
      'fetchTodos',
      'addTodo',
      'updateTodo',
      'deleteTodo',
      'setCurrentTodo',
      'clearCurrentTodo'
    ]),

    editTodo(todo) {
      this.setCurrentTodo({ ...todo })
    },

    async saveTodo(todoData) {
      try {
        await this.updateTodo(todoData)
        this.$message.success('任务更新成功')
        this.clearCurrentTodo()
      } catch (error) {
        this.$message.error('更新任务失败')
      }
    },

    cancelEdit() {
      this.clearCurrentTodo()
    },

    async toggleTodoStatus(todo) {
      try {
        const updatedTodo = { ...todo, completed: !todo.completed }
        await this.updateTodo(updatedTodo)
        this.$message.success(`任务已标记为${updatedTodo.completed ? '已完成' : '未完成'}`)
      } catch (error) {
        this.$message.error('更新任务状态失败')
      }
    },

    async handleDeleteTodo(todo) {
      try {
        await this.$store.dispatch('todos/deleteTodo', todo.id)
        if (this.currentTodo && this.currentTodo.id === todo.id) {
          this.clearCurrentTodo()
        }
        this.$message.success('任务删除成功')
      } catch (error) {
        this.$message.error('删除任务失败')
      }
    },

    deleteTodoWithConfirm(todo) {
      this.$confirm(`确定要删除任务 "${todo.title}" 吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.handleDeleteTodo(todo)
      }).catch(() => {})
    },

    async addTodo(todoData) {
      try {
        await this.$store.dispatch('todos/addTodo', todoData)
        this.showAddDialog = false
        this.$message.success('任务添加成功')
      } catch (error) {
        this.$message.error('添加任务失败')
      }
    }
  }
}
</script>

<style scoped>
.todo-app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  overflow: hidden;
  display: flex;
}

.todo-list-container {
  flex: 6;
  padding: 20px;
  overflow-y: auto;
  border-right: 1px solid #e6e6e6;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.todo-detail-container {
  flex: 4;
  padding: 20px;
  background: white;
  overflow-y: auto;
  box-shadow: -2px 0 5px rgba(0, 0, 0, 0.05);
  min-width: 320px;
}
</style>
