<template>
  <el-dialog 
    title="添加新任务" 
    :visible.sync="dialogVisible" 
    width="500px"
    @close="handleClose"
    :close-on-click-modal="false"
  >
    <el-form 
      :model="formData" 
      :rules="rules"
      ref="addForm"
      label-width="80px"
    >
      <el-form-item label="任务名称" prop="title">
        <el-input 
          v-model="formData.title" 
          placeholder="请输入任务名称"
          maxlength="100"
          show-word-limit
        />
      </el-form-item>
      
      <el-form-item label="任务描述">
        <el-input 
          type="textarea" 
          v-model="formData.description" 
          :rows="3" 
          placeholder="请输入任务描述"
          maxlength="500"
          show-word-limit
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
    </el-form>
    
    <span slot="footer">
      <el-button @click="handleClose">取消</el-button>
      <el-button 
        type="primary" 
        @click="handleSubmit"
        :loading="submitting"
      >
        确定
      </el-button>
    </span>
  </el-dialog>
</template>

<script>
export default {
  name: 'AddTodoDialog',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      submitting: false,
      formData: {
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium'
      },
      rules: {
        title: [
          { required: true, message: '请输入任务名称', trigger: 'blur' },
          { min: 1, max: 100, message: '长度在 1 到 100 个字符', trigger: 'blur' }
        ]
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      }
    }
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible
      },
      set(value) {
        this.$emit('update:visible', value)
      }
    }
  },
  methods: {
    async handleSubmit() {
      this.$refs.addForm.validate(async (valid) => {
        if (valid) {
          this.submitting = true
          try {
            await new Promise(resolve => setTimeout(resolve, 500)) // 模拟提交延迟
            this.$emit('add', { ...this.formData })
            this.handleClose()
          } catch (error) {
            this.$message.error('添加任务失败')
          } finally {
            this.submitting = false
          }
        }
      })
    },
    
    handleClose() {
      this.dialogVisible = false
      this.resetForm()
    },
    
    resetForm() {
      this.formData = {
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium'
      }
      this.$nextTick(() => {
        if (this.$refs.addForm) {
          this.$refs.addForm.clearValidate()
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__header {
  background: linear-gradient(90deg, #409EFF, #64b5ff);
  color: white;
  padding: 20px;
  
  .el-dialog__title {
    color: white;
    font-weight: 500;
  }
  
  .el-dialog__headerbtn {
    .el-dialog__close {
      color: white;
      
      &:hover {
        color: rgba(255, 255, 255, 0.8);
      }
    }
  }
}

::v-deep .el-form-item__label {
  font-weight: 500;
  color: #606266;
}
</style>
