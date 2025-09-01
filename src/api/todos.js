// 模拟API接口，使用本地存储
class TodoAPI {
  constructor() {
    this.storageKey = 'vue-todo-app-todos'
    this.initializeMockData()
  }

  // 初始化模拟数据
  initializeMockData() {
    const existingTodos = this.getStoredTodos()
    if (existingTodos.length === 0) {
      const mockTodos = [
        {
          id: 1,
          title: '学习Vue.js框架',
          description: '深入学习Vue.js的核心概念和高级特性',
          completed: false,
          createdAt: new Date(Date.now() - 86400000).toLocaleString(),
          dueDate: '2025-09-15',
          priority: 'high',
          attachments: []
        },
        {
          id: 2,
          title: '完成项目作业',
          description: '按照要求完成Vue Todo应用的开发',
          completed: true,
          createdAt: new Date(Date.now() - 172800000).toLocaleString(),
          dueDate: '2025-09-10',
          priority: 'medium',
          attachments: []
        },
        {
          id: 3,
          title: '代码审查',
          description: '对项目代码进行全面审查和优化',
          completed: false,
          createdAt: new Date(Date.now() - 259200000).toLocaleString(),
          dueDate: '2025-09-20',
          priority: 'low',
          attachments: []
        }
      ]
      localStorage.setItem(this.storageKey, JSON.stringify(mockTodos))
    }
  }

  // 获取本地存储的todos
  getStoredTodos() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]')
    } catch (error) {
      console.error('解析本地存储数据失败:', error)
      return []
    }
  }

  // 保存todos到本地存储
  saveToStorage(todos) {
    localStorage.setItem(this.storageKey, JSON.stringify(todos))
  }

  // 模拟网络延迟
  async delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  // 获取所有todos
  async getTodos() {
    await this.delay(300)
    return this.getStoredTodos()
  }

  // 根据ID获取单个todo
  async getTodoById(id) {
    await this.delay(200)
    const todos = this.getStoredTodos()
    return todos.find(todo => todo.id === parseInt(id))
  }

  // 添加新todo
  async addTodo(todoData) {
    await this.delay(400)
    const todos = this.getStoredTodos()
    const newTodo = {
      id: Date.now(),
      title: todoData.title,
      description: todoData.description || '',
      completed: false,
      createdAt: new Date().toLocaleString(),
      dueDate: todoData.dueDate || '',
      priority: todoData.priority || 'medium',
      attachments: todoData.attachments || []
    }
    todos.push(newTodo)
    this.saveToStorage(todos)
    return newTodo
  }

  // 更新todo
  async updateTodo(updatedTodo) {
    await this.delay(400)
    let todos = this.getStoredTodos()
    const index = todos.findIndex(todo => todo.id === updatedTodo.id)
    if (index !== -1) {
      todos[index] = { ...todos[index], ...updatedTodo }
      this.saveToStorage(todos)
      return todos[index]
    }
    throw new Error('Todo not found')
  }

  // 删除todo
  async deleteTodo(id) {
    await this.delay(300)
    let todos = this.getStoredTodos()
    todos = todos.filter(todo => todo.id !== parseInt(id))
    this.saveToStorage(todos)
    return { success: true }
  }

  // 切换todo完成状态
  async toggleTodo(id) {
    await this.delay(300)
    let todos = this.getStoredTodos()
    const todo = todos.find(todo => todo.id === parseInt(id))
    if (todo) {
      todo.completed = !todo.completed
      this.saveToStorage(todos)
      return todo
    }
    throw new Error('Todo not found')
  }
}

export default new TodoAPI()
