<template>
  <div class="todo-table-container">
    <el-table 
      :data="todos" 
      class="todo-table" 
      stripe
      v-loading="loading"
      element-loading-text="加载中..."
    >
      <el-table-column prop="title" label="任务名称" min-width="150">
        <template slot-scope="scope">
          <router-link 
            :to="`/todo/${scope.row.id}`" 
            class="todo-title-link"
          >
            {{ scope.row.title }}
          </router-link>
        </template>
      </el-table-column>
      
      <el-table-column prop="status" label="状态" width="100">
        <template slot-scope="scope">
          <span :class="['status-badge', scope.row.completed ? 'status-completed' : 'status-pending']">
            {{ scope.row.completed ? '已完成' : '未完成' }}
          </span>
        </template>
      </el-table-column>
      
      <el-table-column prop="priority" label="优先级" width="80">
        <template slot-scope="scope">
          <el-tag 
            :type="getPriorityType(scope.row.priority)" 
            size="mini"
          >
            {{ getPriorityText(scope.row.priority) }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column prop="dueDate" label="截止日期" width="120">
        <template slot-scope="scope">
          <span :class="getDueDateClass(scope.row)">
            {{ scope.row.dueDate || '无' }}
          </span>
        </template>
      </el-table-column>
      
      <el-table-column prop="createdAt" label="创建时间" width="160"></el-table-column>
      
      <el-table-column label="操作" width="220" class-name="todo-actions">
        <template slot-scope="scope">
          <el-button size="mini" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button 
            size="mini" 
            :type="scope.row.completed ? 'warning' : 'success'" 
            @click="handleToggle(scope.row)"
          >
            {{ scope.row.completed ? '标记未完成' : '标记完成' }}
          </el-button>
          <el-button 
            size="mini" 
            type="danger" 
            @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 统计信息 -->
    <div class="table-footer">
      <div class="stats">
        <span class="stat-item">
          <i class="el-icon-document"></i>
          总计: {{ todos.length }}
        </span>
        <span class="stat-item">
          <i class="el-icon-circle-check"></i>
          已完成: {{ completedCount }}
        </span>
        <span class="stat-item">
          <i class="el-icon-warning-outline"></i>
          未完成: {{ pendingCount }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TodoTable',
  props: {
    todos: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    completedCount() {
      return this.todos.filter(todo => todo.completed).length
    },
    pendingCount() {
      return this.todos.filter(todo => !todo.completed).length
    }
  },
  methods: {
    handleEdit(todo) {
      this.$emit('edit', todo)
    },
    handleToggle(todo) {
      this.$emit('toggle', todo)
    },
    handleDelete(todo) {
      this.$emit('delete', todo)
    },
    getDueDateClass(todo) {
      if (!todo.dueDate) return ''
      
      const today = new Date()
      const dueDate = new Date(todo.dueDate)
      const diffTime = dueDate - today
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      
      if (todo.completed) return 'due-completed'
      if (diffDays < 0) return 'due-overdue'
      if (diffDays <= 3) return 'due-warning'
      return 'due-normal'
    },
    getPriorityType(priority) {
      const priorityMap = {
        'high': 'danger',
        'medium': 'warning',
        'low': 'success'
      }
      return priorityMap[priority] || 'info'
    },
    getPriorityText(priority) {
      const priorityMap = {
        'high': '高',
        'medium': '中',
        'low': '低'
      }
      return priorityMap[priority] || '中'
    }
  }
}
</script>

<style scoped>
.todo-table-container .todo-table {
  margin-top: 20px;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.todo-title-link {
  color: #409EFF;
  text-decoration: none;
}

.todo-title-link:hover {
  color: #66b1ff;
  text-decoration: underline;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
}

.status-completed {
  background-color: #f0f9eb;
  color: #67c23a;
}

.status-pending {
  background-color: #fdf6ec;
  color: #e6a23c;
}

.due-completed {
  color: #67c23a;
}

.due-overdue {
  color: #f56c6c;
  font-weight: 500;
}

.due-warning {
  color: #e6a23c;
  font-weight: 500;
}

.due-normal {
  color: #606266;
}

.table-footer {
  margin-top: 15px;
  padding: 15px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.stats {
  display: flex;
  justify-content: center;
  gap: 30px;
}

.stat-item {
  display: flex;
  align-items: center;
  color: #606266;
  font-size: 14px;
}

.stat-item i {
  margin-right: 5px;
  font-size: 16px;
}

.stat-item:nth-child(2) i {
  color: #67c23a;
}

.stat-item:nth-child(3) i {
  color: #e6a23c;
}
</style>

<style>
.todo-actions button {
  margin-right: 8px;
}

.todo-actions button:last-child {
  margin-right: 0;
}
</style>
