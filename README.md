# 📝 Vue Todo 应用

> 基于 Vue 2 + Element UI + Vuex + Vue Router 的现代化待办事项管理应用

![Vue](https://img.shields.io/badge/Vue-2.6.14-4FC08D?style=flat-square&logo=vue.js)
![Element UI](https://img.shields.io/badge/Element%20UI-2.15.14-409EFF?style=flat-square)
![Vuex](https://img.shields.io/badge/Vuex-3.6.2-4FC08D?style=flat-square)
![Vue Router](https://img.shields.io/badge/Vue%20Router-3.2.0-4FC08D?style=flat-square)
![Node](https://img.shields.io/badge/Node-12+-339933?style=flat-square&logo=node.js)

## 🎯 项目概述

这是一个功能完整的待办事项管理应用，采用现代前端技术栈开发。应用提供了直观的用户界面，无需登录即可使用，支持任务的增删改查、优先级管理、截止日期设置、文件附件上传等丰富功能。

### ✨ 核心特性

- 🚀 **Vue 2 生态系统**: 完整使用 Vue 2 + Vuex + Vue Router
- 🎨 **Element UI 组件库**: 美观现代的 UI 设计
- 💾 **数据持久化**: 基于 localStorage 的本地存储
- 📱 **响应式设计**: 适配不同屏幕尺寸
- 🔧 **模块化开发**: 组件化架构，代码结构清晰
- ⚡ **性能优化**: 针对 Node 12 环境优化
- 🎯 **无障碍使用**: 无需注册登录，开箱即用

## 🏗️ 技术架构

### 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue.js | 2.6.14 | 核心框架 |
| Element UI | 2.15.14 | UI 组件库 |
| Vuex | 3.6.2 | 状态管理 |
| Vue Router | 3.2.0 | 路由管理 |
| Axios | 0.27.2 | HTTP 请求 |
| Sass/CSS | 1.32.13 | 样式预处理 |

### 项目结构

```
vue-todo-app/
├── 📁 public/                  # 静态资源目录
│   └── index.html             # HTML 模板
├── 📁 src/                     # 源代码目录
│   ├── 📁 api/                 # API 接口层
│   │   ├── request.js         # Axios 请求配置
│   │   └── todos.js           # Todo API 模拟接口
│   ├── 📁 components/          # 可复用组件
│   │   ├── AddTodoDialog.vue  # 添加任务对话框
│   │   ├── AppHeader.vue      # 应用头部导航
│   │   ├── FileUpload.vue     # 文件上传组件
│   │   ├── TodoDetailForm.vue # 任务详情表单
│   │   └── TodoTable.vue      # 任务列表表格
│   ├── 📁 router/              # 路由配置
│   │   └── index.js           # 路由定义
│   ├── 📁 store/               # Vuex 状态管理
│   │   ├── index.js           # Store 主入口
│   │   └── 📁 modules/
│   │       └── todos.js       # Todo 模块
│   ├── 📁 styles/              # 样式文件
│   │   ├── common.css         # 通用样式
│   │   ├── common.scss        # SCSS 通用样式
│   │   └── variables.scss     # 样式变量
│   ├── 📁 views/               # 页面组件
│   │   ├── TodoList.vue       # 主页面（任务列表）
│   │   └── TodoDetail.vue     # 任务详情页
│   ├── App.vue                # 根组件
│   └── main.js                # 应用入口
├── 📄 package.json             # 项目依赖配置
├── 📄 vue.config.js            # Vue CLI 配置
├── 📄 babel.config.js          # Babel 配置
└── 📄 README.md                # 项目说明文档
```

## 🚀 快速开始

### 环境要求

- **Node.js**: 12.0+ （已优化支持 Node 12）
- **npm**: 6.14+
- **浏览器**: Chrome 51+, Firefox 54+, Safari 10+, Edge 14+

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd vue-todo-app
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run serve
   ```
   
4. **访问应用**
   ```
   打开浏览器访问: http://localhost:8080
   ```

### 其他命令

```bash
# 构建生产版本
npm run build

# 代码检查
npm run lint
```

## 💡 功能详解

### 🎯 核心功能

#### 1. 任务管理
- **➕ 添加任务**: 通过对话框快速创建新任务
- **✏️ 编辑任务**: 在右侧详情区域编辑任务信息
- **🗑️ 删除任务**: 带确认提示的安全删除
- **✅ 状态切换**: 一键标记任务完成/未完成

#### 2. 任务详情
- **📝 基本信息**: 任务名称、描述
- **📅 时间管理**: 创建时间、截止日期
- **🎯 优先级**: 高、中、低三级优先级
- **📎 附件上传**: 支持多种文件格式
- **🔄 状态管理**: 实时状态同步

#### 3. 界面布局
- **📊 6:4 分栏**: 左侧任务列表，右侧详情编辑
- **📈 统计信息**: 总计、已完成、未完成数量
- **🏷️ 状态标签**: 直观的状态和优先级显示
- **⏰ 截止提醒**: 过期、即将到期状态提示

### 🔧 技术特性

#### 状态管理 (Vuex)
```javascript
// Store 结构
state: {
  todos: [],          // 任务列表
  currentTodo: null,  // 当前编辑任务
  loading: false      // 加载状态
}

// 主要 Actions
- fetchTodos()      // 获取任务列表
- addTodo()         // 添加新任务
- updateTodo()      // 更新任务
- deleteTodo()      // 删除任务
```

#### 路由配置 (Vue Router)
```javascript
routes: [
  { path: '/', component: TodoList },           // 主页面
  { path: '/todo/:id', component: TodoDetail }  // 任务详情页
]
```

#### 数据模型
```javascript
// Todo 数据结构
{
  id: Number,           // 唯一标识
  title: String,        // 任务标题
  description: String,  // 任务描述
  completed: Boolean,   // 完成状态
  priority: String,     // 优先级 (high/medium/low)
  dueDate: String,      // 截止日期 (YYYY-MM-DD)
  createdAt: String,    // 创建时间
  attachments: Array    // 附件列表
}
```

## 🎨 界面展示

### 主界面布局
```
┌─────────────────────── 应用头部 ───────────────────────┐
├─────────────────┬───────────────────────────────────────┤
│                 │                                       │
│   任务列表区     │          任务详情编辑区                │
│   (60% 宽度)    │          (40% 宽度)                   │
│                 │                                       │
│ ┌─────────────┐ │ ┌─────────────────────────────────────┐ │
│ │ 添加新任务   │ │ │           任务详情                   │ │
│ └─────────────┘ │ │                                     │ │
│                 │ │  📝 任务名称: [输入框]               │ │
│ ┌─────────────┐ │ │  📄 任务描述: [文本域]               │ │
│ │ 任务1 |状态  │ │ │  🎯 优先级: [选择器]                │ │
│ │ 任务2 |状态  │ │ │  📅 截止日期: [日期选择器]          │ │
│ │ 任务3 |状态  │ │ │  ✅ 完成状态: [开关]                │ │
│ └─────────────┘ │ │  📎 附件: [上传组件]                │ │
│                 │ │                                     │ │
│ ┌─────────────┐ │ │  [保存] [取消] [查看详情]            │ │
│ │   统计信息   │ │ └─────────────────────────────────────┘ │
│ └─────────────┘ │                                       │
└─────────────────┴───────────────────────────────────────┘
```

### 功能亮点

#### 🎯 优先级管理
- **高优先级**: 🔴 红色标签，紧急任务
- **中优先级**: 🟡 黄色标签，普通任务
- **低优先级**: 🟢 绿色标签，不急任务

#### ⏰ 截止日期提醒
- **已过期**: 🔴 红色显示，醒目提醒
- **即将到期**: 🟡 黄色显示，3天内到期
- **正常**: 🟢 绿色显示，时间充裕
- **已完成**: ✅ 绿色显示，任务完成

#### 📊 统计面板
- 📋 **总计任务数**: 显示所有任务数量
- ✅ **已完成任务**: 绿色图标，完成任务统计
- ⏳ **未完成任务**: 黄色图标，待办任务统计

## 🔧 开发说明

### 组件设计

#### 📋 TodoTable.vue - 任务表格组件
```vue
功能: 展示任务列表，支持排序、筛选、操作
特性:
- 📊 表格形式展示任务
- 🏷️ 状态标签和优先级标签
- 🔗 点击标题跳转详情页
- ⚡ 快速操作按钮
```

#### 📝 TodoDetailForm.vue - 详情表单组件
```vue
功能: 任务详情编辑和查看
特性:
- 📋 完整的表单验证
- 📎 文件上传功能
- 💾 自动保存草稿
- 🔄 实时状态同步
```

#### ➕ AddTodoDialog.vue - 添加对话框组件
```vue
功能: 新建任务弹窗
特性:
- 🎨 优雅的模态框设计
- ✅ 表单验证
- 🚀 快速创建
```

#### 📎 FileUpload.vue - 文件上传组件
```vue
功能: 处理任务附件上传
特性:
- 📁 多文件支持
- 🔒 文件大小限制 (5MB)
- 📋 文件格式验证
- 🗑️ 删除已上传文件
```

### API 设计

#### 模拟接口服务
```javascript
class TodoAPI {
  // 获取所有任务
  async getTodos() { ... }
  
  // 根据ID获取任务
  async getTodoById(id) { ... }
  
  // 添加新任务
  async addTodo(todoData) { ... }
  
  // 更新任务信息
  async updateTodo(updatedTodo) { ... }
  
  // 删除任务
  async deleteTodo(id) { ... }
  
  // 切换完成状态
  async toggleTodo(id) { ... }
}
```

## 📋 作业完成情况

### ✅ 项目基础要求

| 要求项目 | 完成状态 | 说明 |
|---------|---------|------|
| Vue CLI 项目创建 | ✅ 完成 | 使用 Vue CLI 5.0 创建 |
| Git 仓库配置 | ✅ 完成 | 包含 .gitignore 配置 |
| Element UI 安装 | ✅ 完成 | 2.15.14 版本，自定义主题 |

### ✅ 页面布局要求

| 布局要求 | 完成状态 | 实现方案 |
|---------|---------|----------|
| Element UI 布局组件 | ✅ 完成 | el-container, el-header, el-main, el-aside |
| 左右分栏设计 | ✅ 完成 | 6:4 比例，响应式布局 |
| 任务列表区域 | ✅ 完成 | 左侧 60% 宽度 |
| 详情编辑区域 | ✅ 完成 | 右侧 40% 宽度 |

### ✅ Todo 列表功能

| 列表功能 | 完成状态 | 技术实现 |
|---------|---------|----------|
| el-table 展示 | ✅ 完成 | 包含名称、状态、日期、操作列 |
| el-dialog 添加 | ✅ 完成 | 模态框表单添加 |
| 编辑任务功能 | ✅ 完成 | 右侧详情区域编辑 |
| 删除确认功能 | ✅ 完成 | el-confirm 确认删除 |
| 状态切换功能 | ✅ 完成 | 一键标记完成/未完成 |

### ✅ 详情编辑区

| 编辑功能 | 完成状态 | 组件使用 |
|---------|---------|----------|
| el-form 表单 | ✅ 完成 | 完整表单验证 |
| 任务名称编辑 | ✅ 完成 | el-input 输入框 |
| 任务描述编辑 | ✅ 完成 | el-input textarea |
| 状态切换 | ✅ 完成 | el-switch 开关 |
| 优先级选择 | ✅ 完成 | el-select 选择器 |

### ✅ API 接口功能

| 接口功能 | 完成状态 | 实现方式 |
|---------|---------|----------|
| 获取 Todo 列表 | ✅ 完成 | 模拟 API + localStorage |
| 添加新任务 | ✅ 完成 | 异步添加 + 状态更新 |
| 更新任务信息 | ✅ 完成 | 实时同步更新 |
| 删除任务 | ✅ 完成 | 安全删除 + 确认机制 |

### ✅ Vuex 状态管理

| 状态管理 | 完成状态 | 实现细节 |
|---------|---------|----------|
| todos 模块 | ✅ 完成 | 完整的 state/mutations/actions/getters |
| currentTodo 状态 | ✅ 完成 | 当前编辑任务状态管理 |
| 异步操作处理 | ✅ 完成 | async/await + loading 状态 |

### ✅ 路由配置

| 路由功能 | 完成状态 | 路由配置 |
|---------|---------|----------|
| 主页路由 | ✅ 完成 | `/` - TodoList 组件 |
| 详情页路由 | ✅ 完成 | `/todo/:id` - TodoDetail 组件 |
| 无需登录访问 | ✅ 完成 | 直接访问所有页面 |

### ✅ 高级功能

| 高级功能 | 完成状态 | 技术实现 |
|---------|---------|----------|
| el-upload 上传 | ✅ 完成 | 文件上传组件 |
| el-date-picker | ✅ 完成 | 截止日期选择 |
| 自定义样式 | ✅ 完成 | CSS/SCSS 样式系统 |
| 异步数据流 | ✅ 完成 | async/await 处理 |
| ES6 语法 | ✅ 完成 | 箭头函数、解构赋值等 |
| 组件封装 | ✅ 完成 | 高度组件化设计 |

## 🐛 已知问题与解决方案

### Node 12 兼容性
**问题**: 某些依赖包要求更高版本的 Node.js
**解决方案**: 
- 降级 Sass 版本至 1.32.13
- 配置内存限制参数
- 使用 CSS 替代部分 SCSS 功能

### 内存限制问题
**问题**: Node 12 默认内存限制可能导致构建失败
**解决方案**: 
```json
{
  "scripts": {
    "serve": "node --max-old-space-size=4096 ...",
    "build": "node --max-old-space-size=4096 ..."
  }
}
```

## 🌟 性能优化

### 代码优化
- ✅ **组件懒加载**: 路由级别的代码分割
- ✅ **状态优化**: 合理的 Vuex 模块划分
- ✅ **事件优化**: 防抖和节流处理
- ✅ **内存管理**: 适当的组件销毁处理

### 用户体验
- ✅ **加载状态**: 全局 loading 状态管理
- ✅ **错误处理**: 友好的错误提示信息
- ✅ **操作反馈**: 及时的成功/失败消息
- ✅ **响应式布局**: 适配不同设备屏幕

## 🤝 贡献指南

### 开发规范
- 使用 ESLint 进行代码检查
- 遵循 Vue.js 官方风格指南
- 组件命名使用 PascalCase
- CSS 类名使用 kebab-case

### 提交规范
- feat: 新功能
- fix: 修复问题
- docs: 文档更新
- style: 代码格式化
- refactor: 重构代码
- test: 测试相关

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

---

## 📞 联系方式

如有问题或建议，请通过以下方式联系：

- 📧 邮箱: your-email@example.com
- 🐛 问题反馈: [Issues](https://github.com/your-repo/issues)
- 📖 文档: [Wiki](https://github.com/your-repo/wiki)

---

> 💡 **提示**: 这个项目是一个学习型项目，展示了现代 Vue.js 应用开发的最佳实践。欢迎 Star ⭐ 和 Fork 🍴！
## 安装和运行

### 环境要求
- Node.js 12+ （当前兼容 Node 12）
- npm 6.14+

### 安装依赖
```bash
npm install
```

### 开发运行
```bash
npm run serve
```
> 注意：如果遇到内存不足错误，项目已配置增加内存限制

### 构建打包
```bash
npm run build
```

## 技术实现

### Vuex 状态管理
- `todos`: 存储任务列表数组
- `currentTodo`: 当前编辑的任务对象
- `loading`: 加载状态布尔值

### API 设计（模拟接口）
- `getTodos()`: 获取所有任务列表
- `getTodoById(id)`: 根据ID获取单个任务
- `addTodo(todoData)`: 添加新任务
- `updateTodo(todoData)`: 更新任务信息
- `deleteTodo(id)`: 删除指定任务
- `toggleTodo(id)`: 切换任务完成状态

### 组件化设计
- **头部组件** (AppHeader): 应用标题和信息
- **任务表格组件** (TodoTable): 任务列表展示和操作
- **任务详情表单** (TodoDetailForm): 任务编辑和详情展示
- **添加任务对话框** (AddTodoDialog): 新增任务弹窗
- **文件上传组件** (FileUpload): 附件上传功能

### 数据模型
```javascript
{
  id: Number,           // 任务唯一标识
  title: String,        // 任务标题
  description: String,  // 任务描述
  completed: Boolean,   // 完成状态
  priority: String,     // 优先级 (high/medium/low)
  dueDate: String,      // 截止日期 (YYYY-MM-DD)
  createdAt: String,    // 创建时间
  attachments: Array    // 附件列表
}
```

## 主要功能截图

- **主页面**: 左侧任务列表 + 右侧详情编辑
- **任务状态**: 已完成/未完成状态切换  
- **优先级**: 高/中/低优先级标签显示
- **截止日期**: 过期/即将到期状态提醒
- **统计信息**: 总计/已完成/未完成数量统计

## 作业完成情况

✅ 使用 Vue CLI 创建 Vue2 项目  
✅ 配置 Element UI 2.15.14  
✅ 使用 Element UI 布局组件设计页面  
✅ el-table 展示 Todo 列表  
✅ el-dialog 添加任务表单  
✅ el-form 任务详情编辑  
✅ 模拟 API 接口调用  
✅ Vuex 状态管理完整实现  
✅ Vue Router 路由配置  
✅ el-upload 文件上传功能  
✅ el-date-picker 日期选择  
✅ CSS 样式编写（兼容 Node 12）  
✅ async/await 异步处理  
✅ ES6 语法使用  
✅ 组件化封装  
✅ 优先级管理功能  
✅ 任务统计功能  
✅ 无需登录直接使用

## 已知问题和解决方案

### Node 12 兼容性
- **问题**: 某些依赖包要求更高版本 Node.js
- **解决**: 降级 Sass 版本，使用 CSS 替代 SCSS

### 内存限制
- **问题**: Node 12 默认内存限制可能不足
- **解决**: 启动脚本已配置 `--max-old-space-size=4096`

## 浏览器支持

- Chrome ≥ 51
- Firefox ≥ 54  
- Safari ≥ 10
- Edge ≥ 14
- IE ≥ 11

## License

MIT
