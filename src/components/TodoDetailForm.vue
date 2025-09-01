<template>
  <div class="todo-detail-form">
    <div class="detail-header">
      <h3>{{ isDetailPage ? '任务详情' : '编辑任务' }}</h3>
    </div>
    
    <div v-if="currentTodo" class="detail-content">
      <el-form 
        :model="formData" 
        :rules="rules"
        ref="todoForm"
        label-width="100px"
        class="todo-form"
      >
        <el-form-item label="任务名称" prop="title">
          <el-input 
            v-model="formData.title" 
            placeholder="请输入任务名称"
            maxlength="100"
            show-word-limit
          />
        </el-form-item>
        
        <el-form-item label="任务描述" prop="description">
          <el-input 
            type="textarea" 
            v-model="formData.description" 
            :rows="4"
            placeholder="请输入任务描述"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        
        <el-form-item label="任务状态">
          <el-switch
            v-model="formData.completed"
            active-text="已完成"
            inactive-text="未完成"
            active-color="#67c23a"
            inactive-color="#dcdfe6"
          />
        </el-form-item>
        
        <el-form-item label="截止日期">
          <el-date-picker
            v-model="formData.dueDate"
            type="date"
            placeholder="选择截止日期"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            :picker-options="pickerOptions"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="优先级">
          <el-select 
            v-model="formData.priority" 
            placeholder="选择优先级"
            style="width: 100%"
          >
            <el-option label="低" value="low" />
            <el-option label="中" value="medium" />
            <el-option label="高" value="high" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="附件">
          <file-upload 
            v-model="formData.attachments"
            :limit="3"
            accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
          />
        </el-form-item>
        
        <el-form-item class="form-actions">
          <el-button 
            type="primary" 
            @click="handleSave"
            :loading="saving"
          >
            保存
          </el-button>
          <el-button @click="handleCancel">
            取消
          </el-button>
          <el-button 
            v-if="!isDetailPage && formData.id"
            type="info"
            @click="goToDetail"
          >
            查看详情
          </el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <div v-else class="empty-state">
      <i class="el-icon-document" style="font-size: 48px; color: #c0c4cc;"></i>
      <p style="color: #909399; margin-top: 15px;">
        请从左侧选择一个任务进行编辑
      </p>
    </div>
  </div>
</template>

<script>
import FileUpload from './FileUpload.vue'

export default {
  name: 'TodoDetailForm',
  components: {
    FileUpload
  },
  props: {
    currentTodo: {
      type: Object,
      default: null
    },
    isDetailPage: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      saving: false,
      formData: {
        id: null,
        title: '',
        description: '',
        completed: false,
        dueDate: '',
        priority: 'medium',
        attachments: []
      },
      rules: {
        title: [
          { required: true, message: '请输入任务名称', trigger: 'blur' },
          { min: 1, max: 100, message: '长度在 1 到 100 个字符', trigger: 'blur' }
        ]
      },
      pickerOptions: {
        disabledDate(time) {
          // 不允许选择过去的日期
          return time.getTime() < Date.now() - 8.64e7
        }
      }
    }
  },
  watch: {
    currentTodo: {
      handler(newTodo) {
        if (newTodo) {
          this.formData = {
            id: newTodo.id,
            title: newTodo.title || '',
            description: newTodo.description || '',
            completed: newTodo.completed || false,
            dueDate: newTodo.dueDate || '',
            priority: newTodo.priority || 'medium',
            attachments: newTodo.attachments || []
          }
        } else {
          this.resetForm()
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    async handleSave() {
      this.$refs.todoForm.validate(async (valid) => {
        if (valid) {
          this.saving = true
          try {
            await new Promise(resolve => setTimeout(resolve, 500)) // 模拟保存延迟
            this.$emit('save', { ...this.formData })
          } catch (error) {
            this.$message.error('保存失败')
          } finally {
            this.saving = false
          }
        }
      })
    },
    
    handleCancel() {
      this.$emit('cancel')
      this.resetForm()
    },
    
    resetForm() {
      this.formData = {
        id: null,
        title: '',
        description: '',
        completed: false,
        dueDate: '',
        priority: 'medium',
        attachments: []
      }
      this.$nextTick(() => {
        if (this.$refs.todoForm) {
          this.$refs.todoForm.clearValidate()
        }
      })
    },
    
    goToDetail() {
      if (this.formData.id) {
        this.$router.push(`/todo/${this.formData.id}`)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.todo-detail-form {
  height: 100%;
  
  .detail-header {
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid #ebeef5;
    
    h3 {
      margin: 0;
      color: #303133;
      font-size: 18px;
    }
  }
  
  .detail-content {
    .todo-form {
      padding: 20px;
      background: #f9f9f9;
      border-radius: 4px;
      
      .form-actions {
        margin-top: 30px;
        text-align: center;
        
        .el-button {
          margin: 0 8px;
        }
      }
    }
  }
  
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 300px;
    text-align: center;
  }
}

::v-deep .el-form-item__label {
  font-weight: 500;
  color: #606266;
}

::v-deep .el-textarea__inner {
  resize: vertical;
}
</style>
