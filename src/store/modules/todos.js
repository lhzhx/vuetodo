import Vue from 'vue'
import api from '../../api/todos'

const state = {
  todos: [],
  currentTodo: null,
  loading: false
}

const mutations = {
  SET_TODOS(state, todos) {
    state.todos = todos
  },
  SET_CURRENT_TODO(state, todo) {
    state.currentTodo = todo
  },
  ADD_TODO(state, todo) {
    state.todos.push(todo)
  },
  UPDATE_TODO(state, updatedTodo) {
    const index = state.todos.findIndex(todo => todo.id === updatedTodo.id)
    if (index !== -1) {
      Vue.set(state.todos, index, updatedTodo)
    }
  },
  DELETE_TODO(state, todoId) {
    state.todos = state.todos.filter(todo => todo.id !== todoId)
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  }
}

const actions = {
  async fetchTodos({ commit }) {
    commit('SET_LOADING', true)
    try {
      const todos = await api.getTodos()
      commit('SET_TODOS', todos)
    } catch (error) {
      console.error('获取待办事项失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },

  async addTodo({ commit }, todoData) {
    commit('SET_LOADING', true)
    try {
      const newTodo = await api.addTodo(todoData)
      commit('ADD_TODO', newTodo)
      return newTodo
    } catch (error) {
      console.error('添加待办事项失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },

  async updateTodo({ commit }, todoData) {
    commit('SET_LOADING', true)
    try {
      const updatedTodo = await api.updateTodo(todoData)
      commit('UPDATE_TODO', updatedTodo)
      return updatedTodo
    } catch (error) {
      console.error('更新待办事项失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },

  async deleteTodo({ commit }, todoId) {
    commit('SET_LOADING', true)
    try {
      await api.deleteTodo(todoId)
      commit('DELETE_TODO', todoId)
    } catch (error) {
      console.error('删除待办事项失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },

  setCurrentTodo({ commit }, todo) {
    commit('SET_CURRENT_TODO', todo)
  },

  clearCurrentTodo({ commit }) {
    commit('SET_CURRENT_TODO', null)
  }
}

const getters = {
  todos: state => state.todos,
  currentTodo: state => state.currentTodo,
  loading: state => state.loading,
  completedTodos: state => state.todos.filter(todo => todo.completed),
  pendingTodos: state => state.todos.filter(todo => !todo.completed),
  getTodoById: state => id => state.todos.find(todo => todo.id === parseInt(id))
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
