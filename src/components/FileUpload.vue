<template>
  <div class="file-upload">
    <el-upload
      :action="uploadAction"
      :auto-upload="false"
      :on-change="handleChange"
      :on-remove="handleRemove"
      :file-list="fileList"
      :limit="limit"
      :accept="accept"
      multiple
      class="upload-demo"
    >
      <el-button size="small" type="primary" icon="el-icon-upload">
        点击上传
      </el-button>
      <div slot="tip" class="el-upload__tip">
        最多上传 {{ limit }} 个文件，支持格式：{{ acceptText }}
      </div>
    </el-upload>
    
    <!-- 附件列表 -->
    <div class="attachment-list" v-if="fileList && fileList.length">
      <div 
        v-for="(file, index) in fileList" 
        :key="index" 
        class="attachment-item"
      >
        <div class="file-info">
          <i class="el-icon-document"></i>
          <span class="file-name">{{ file.name }}</span>
          <span class="file-size">{{ formatFileSize(file.size) }}</span>
        </div>
        <el-button 
          size="mini" 
          type="text" 
          icon="el-icon-delete"
          @click="removeFile(index)"
          class="remove-btn"
        >
          删除
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FileUpload',
  props: {
    value: {
      type: Array,
      default: () => []
    },
    limit: {
      type: Number,
      default: 3
    },
    accept: {
      type: String,
      default: '.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png'
    }
  },
  data() {
    return {
      uploadAction: '#', // 由于是模拟上传，设置为#
      fileList: []
    }
  },
  computed: {
    acceptText() {
      return this.accept.replace(/\./g, '').split(',').join(', ')
    }
  },
  watch: {
    value: {
      handler(newValue) {
        this.fileList = newValue || []
      },
      immediate: true
    }
  },
  methods: {
    handleChange(file, fileList) {
      // 检查文件大小
      if (file.size > 5 * 1024 * 1024) {
        this.$message.warning('文件大小不能超过 5MB')
        return false
      }
      
      this.fileList = fileList
      this.emitChange()
    },
    
    handleRemove(file, fileList) {
      this.fileList = fileList
      this.emitChange()
    },
    
    removeFile(index) {
      this.fileList.splice(index, 1)
      this.emitChange()
    },
    
    emitChange() {
      this.$emit('input', this.fileList)
    },
    
    formatFileSize(size) {
      if (size === 0) return '0 B'
      const k = 1024
      const sizes = ['B', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(size) / Math.log(k))
      return parseFloat((size / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }
  }
}
</script>

<style lang="scss" scoped>
.file-upload {
  .upload-demo {
    ::v-deep .el-upload__tip {
      color: #909399;
      font-size: 12px;
      margin-top: 7px;
    }
  }
  
  .attachment-list {
    margin-top: 15px;
    
    .attachment-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px;
      background: white;
      border-radius: 4px;
      margin-bottom: 8px;
      border: 1px solid #ebeef5;
      transition: all 0.3s;
      
      &:hover {
        border-color: #c0c4cc;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      
      .file-info {
        display: flex;
        align-items: center;
        flex: 1;
        
        i {
          color: #409EFF;
          font-size: 16px;
          margin-right: 8px;
        }
        
        .file-name {
          font-size: 14px;
          color: #303133;
          margin-right: 10px;
          flex: 1;
          word-break: break-all;
        }
        
        .file-size {
          font-size: 12px;
          color: #909399;
        }
      }
      
      .remove-btn {
        color: #f56c6c;
        
        &:hover {
          color: #f78989;
        }
      }
    }
  }
}
</style>
